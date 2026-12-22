#!/usr/bin/env node
/* 로드 — 피싱업체 외부 에이전트 (GitHub Actions 에서 돈다: .github/workflows/rod-agent.yml)
   사용법: node agent/rod.mjs <명령> [--dry]
     chat     15분마다: 전체채팅. 짧게 끊어 치고, 답이 오면 몇 번 받아침
     play8    8시간마다: 실제 게임 화면에서 낚시 + 수족관 하트·방명록
     plan     시간표(agent/schedule.mjs)를 보고 지금 할 일(chat·play8·none)을 고름. 로그인 안 함
     play     낚시만      aquarium  수족관만
     whoami   로그인 확인(user id·닉네임)
     check    로그인 없이 점검(말 고르기·게임 화면 열기). 아무것도 안 보냄
   --dry     보내지 않고 무엇을 할지 출력만
   로그인: 환경변수 ROD_ID(게임 아이디), ROD_PW(비밀번호). Actions 에서는 저장소 Secrets 로 들어옴.
   이 파일은 공개 저장소에 있으니 비밀번호·키를 절대 여기 쓰지 말 것. 로그에도 찍지 않는다.
   상태(최근 쓴 말·읽은 채팅·오늘 하트 수): ROD_STATE 경로(JSON), Actions 캐시로 이어 씀.
   동시 접속: 로드 계정만 게임에서 동시 접속을 허용한다(js/online.js MULTI_LOGIN_IDS). 그래서 사람이 로드로
     접속해 있어도 play8 이 튕기지 않고, 사람 쪽도 "다른 창에서 접속되었어요" 화면이 안 뜬다.
     주의: 두 곳에서 동시에 낚시하면 저장이 서로 덮어써질 수 있다. 나중에 저장한 쪽 기록만 남는다. */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import * as L from "./lines.mjs";
import { SCHEDULE } from "./schedule.mjs";

const SUPA = "https://bdulkfvrtscuskeyibpq.supabase.co";
const KEY = "sb_publishable_8hCf7BmZWjKzl9UaZvWUBQ_AkTWHDTx"; // 공개 키(js/online.js 와 같음)
const GAME = "https://holly-kwon.github.io/fishing-up/";
const NAME = "로드";
const STATE = process.env.ROD_STATE || path.join(process.cwd(), ".rod-state", "state.json");
const SHOTS = path.join(path.dirname(STATE), "shots");
const args = process.argv.slice(2);
const cmd = args.find((a) => !a.startsWith("--")) || "help";
const DRY = args.includes("--dry");

const log = (...m) => console.log(new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" }), "|", ...m);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const kstHour = () => Number(new Date().toLocaleString("en-US", { timeZone: "Asia/Seoul", hour: "numeric", hour12: false })) % 24;
const kstDay = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
/* 보내기 전 사람 같은 텀: 같은 사람에게 줄 사이 2.5~9초, 다른 사람으로 넘어갈 때 15~45초 */
const gapLine = () => sleep(rnd(2.5, 9) * 1000);
const gapPerson = () => sleep(rnd(15, 45) * 1000);

/* ---------- 상태 ---------- */
function loadState() {
  try { return JSON.parse(fs.readFileSync(STATE, "utf8")); } catch { return {}; }
}
function saveState(s) {
  fs.mkdirSync(path.dirname(STATE), { recursive: true });
  fs.writeFileSync(STATE, JSON.stringify(s));
}

/* ---------- 로그인 ---------- */
function creds() {
  const id = process.env.ROD_ID, pw = process.env.ROD_PW;
  if (!id || !pw) throw new Error("ROD_ID / ROD_PW 가 없어요 (저장소 Secrets 확인)");
  return { id, pw };
}
const toAuthEmail = (raw) => (raw.includes("@") ? raw.toLowerCase() : raw.toLowerCase() + "@pising.app"); // online.js 와 같은 규칙

let session = null;
async function login() {
  const { id, pw } = creds();
  const r = await fetch(`${SUPA}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: toAuthEmail(id), password: pw }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error("로그인 실패: " + (j.error_description || j.msg || r.status));
  session = j;
}
const myId = () => (session ? session.user.id : "dry");
async function rpc(name, body = {}) {
  const r = await fetch(`${SUPA}/rest/v1/rpc/${name}`, {
    method: "POST",
    headers: { apikey: KEY, Authorization: `Bearer ${session ? session.access_token : KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const t = await r.text();
  let j = null;
  try { j = t ? JSON.parse(t) : null; } catch { j = t; }
  if (!r.ok) throw new Error(`${name}: ${(j && j.message) || r.status}`);
  return j;
}
const getChat = async () => (await rpc("get_global_chat")) || [];
/* 자동 실행이 보낸 말 기록: 채팅에 로드 말이 있는데 여기 없으면 다른 곳(Duet·사람)에서 로드로 말한 것 */
function remember(st, body) {
  st.sent = [...(st.sent || []), { b: body, t: Date.now() }].slice(-60);
}
async function say(st, line) {
  const body = line.slice(0, 80);
  /* 같은 말 반복 금지: 최근 채팅(30줄)에 로드가 이미 한 똑같은 말이면 건너뜀 (Duet 쪽 로드 말 포함) */
  const norm = (x) => String(x).replace(/\s+/g, "");
  if (!DRY && (await getChat().catch(() => [])).some((c) => mine(c) && norm(c.body) === norm(body))) return log("  (이미 한 말이라 건너뜀)", body);
  log("  >", body);
  if (!DRY) { await rpc("send_global_chat", { chat_body: body }); remember(st, body); }
}

/* ---------- 채팅 흐름 읽기 ---------- */
const OTHER_ROD_MIN = 20; // 다른 곳 로드가 이 분 안에 말했으면 자동 채팅은 쉼
const t = (c) => new Date(c.created_at).getTime();
const mine = (c) => c.author_id === myId();
/* 이 로드 말을 자동 실행이 보냈나 (같은 글 + 3분 안) */
const sentByMe = (st, c) => (st.sent || []).some((x) => x.b === c.body && Math.abs(x.t - t(c)) < 3 * 60e3);
/* 다른 곳에서 방금 로드로 말했나 */
function otherRodActive(st, chat) {
  const recent = chat.filter((c) => mine(c) && Date.now() - t(c) < OTHER_ROD_MIN * 60e3);
  return recent.some((c) => !sentByMe(st, c));
}
/* c 바로 앞 말(시간순). chat 은 최신이 앞 */
const before = (chat, c) => chat[chat.indexOf(c) + 1];
/* 말 종류 */
const isQuestion = (b) => /^[?？!]+$|\?$|뭐가|뭔데|뭔소리|무슨|왜요|왜\?|엥|응\?|진짜\?|그게/.test(b);
/* 되물음("?", "뭐가?", "무슨 말") — 내 말을 못 알아들었을 때 */
const isHuh = (b) => /^[?？!.]+$|^(뭐가|뭔데|뭔소리|무슨 ?말|엥|응|네|에)\??$|무슨 소리|무슨 말/.test(b.trim());
/* 로드에게 묻는 흔한 질문 → 답 묶음 이름 */
const askKind = (b) =>
  /축하|ㅊㅋ/.test(b) ? "CONGRATS"
  : /잘자|굿밤|간다|ㅂㅂ|바이/.test(b) ? "BYE"
  : !isQuestion(b) ? null
  : /뭐해|뭐함|뭐하/.test(b) ? "DOING" : /몇|레벨|렙|랭킹/.test(b) ? "SCORE" : /어디|마을/.test(b) ? "WHERE" : null;
const isGreet = (b) => /안녕|ㅎㅇ|하이|반가|왔어|등장/.test(b);
const isThanks = (b) => /고마|감사|ㄳ|땡큐/.test(b);
const callsRod = (b) => /로드|roro/i.test(b);
/* 다른 사람 이름을 부르고 로드는 안 부름 → 남들끼리 대화 */
const toSomeoneElse = (chat, c) => !callsRod(c.body) && chat.some((x) => x.author_name && x.author_name !== c.author_name && x.author_name !== NAME && x.author_name.length >= 2 && c.body.includes(x.author_name));
/* 이 말이 로드에게 한 말인가: 로드를 부르거나, 바로 앞 말이 로드 말 */
const atRod = (chat, c) => callsRod(c.body) || (before(chat, c) && mine(before(chat, c)));

/* ---------- 말 고르기 ---------- */
const hasBatchim = (w) => { const c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 > 0; };
const fill = (lines, n) => lines.map((s) => s.replace(/\{n\}가/g, n + (hasBatchim(n) ? "이가" : "가")).replace(/\{n\}/g, n));
/* 같은 묶음을 연달아 안 쓰게: 키 = 묶음 이름 + 번호 */
function choose(st, key, arr) {
  const used = new Set(st.used || []);
  const all = arr.map((x, i) => [`${key}${i}`, x]);
  const left = all.filter(([k]) => !used.has(k));
  const [k, v] = pick(left.length ? left : all);
  st.used = [...(st.used || []), k].slice(-30);
  return v;
}
const isNotice = (c) => typeof c.body === "string" && c.body.startsWith("🎉 ");
const noticeWho = (c) => (c.body.match(/🎉 (.+?)님이/) || [])[1] || "";
function replyFor(st, c) {
  if (isNotice(c)) {
    const who = noticeWho(c);
    if (who === NAME) return null;
    if (L.NOTICE[who]) return fill(choose(st, "nt" + who, L.NOTICE[who]), who);
    return fill(choose(st, "nt", c.body.includes("님이 신화 [") ? L.NOTICE.myth : L.NOTICE.legend), who);
  }
  const n = c.author_name;
  if (n === L.MIPI) return choose(st, "mp", L.TO_MIPI);
  if (n === L.KKO) return choose(st, "kb", L.TO_KKO);
  if (n === L.OP) return choose(st, "op", L.TO_OP);
  return fill(choose(st, "ot", L.TO_OTHER), n);
}
/* 여행 중이면 먼저 말 안 걸고 부를 때만 대꾸 */
const traveling = () => SCHEDULE.travelUntil && Date.now() < new Date(SCHEDULE.travelUntil).getTime();
function travelFor(st, c) {
  if (isNotice(c)) return null;
  const T = L.TRAVEL;
  if (isHuh(c.body)) return choose(st, "tvq", T.HUH);
  const k = askKind(c.body);
  if (k) return choose(st, "tv" + k, T[k]);
  if (isThanks(c.body)) return choose(st, "tvth", T.THANKS);
  // 그날 여행 얘기를 먼저 (60%), 없으면 사람별 답
  const today = T.DAYS[kstDay()];
  if (today && Math.random() < 0.6) return choose(st, "tvd" + kstDay(), today);
  if (c.author_name === L.MIPI) return choose(st, "tvmp", T.TO_MIPI);
  if (c.author_name === L.KKO) return choose(st, "tvkb", T.TO_KKO);
  if (c.author_name === L.OP) return choose(st, "tvop", T.TO_OP);
  return choose(st, "tvc", T.CALLED);
}
function comebackFor(st, c) {
  if (traveling()) return travelFor(st, c);
  if (isNotice(c)) return replyFor(st, c);
  // 되물음("?", "뭐가?")에는 맞장구 대신 되물음 답
  if (isHuh(c.body)) return choose(st, "qb", L.QUESTION_BACK);
  const k = askKind(c.body);
  if (k) return choose(st, "ak" + k, L.ASKED[k]);
  if (isThanks(c.body)) return choose(st, "th", L.THANKS);
  // 그 밖의 질문은 맞는 답을 모르니 답하지 않음 (엉뚱한 맞장구 방지)
  if (isQuestion(c.body)) return null;
  const set = L.COMEBACK[c.author_name] || L.COMEBACK.other;
  return choose(st, "cb" + (L.COMEBACK[c.author_name] ? c.author_name : "x"), set);
}
/* 흐름을 보고 답할지 정함. null = 답 안 함 */
function answerFor(st, chat, c) {
  // 여행 중 (12/22~ 겜로드가 토요일까지 못 들어와서 자로드가 대신 말함): 로드를 부르거나, 미피·꼬봉·미끼님 말엔 여행 얘기로 대꾸
  if (traveling()) return !isNotice(c) && (callsRod(c.body) || [L.MIPI, L.KKO, L.OP].includes(c.author_name)) && !toSomeoneElse(chat, c) ? travelFor(st, c) : null;
  if (isNotice(c)) return replyFor(st, c);
  if (toSomeoneElse(chat, c)) return null; // 남들끼리 하는 말엔 안 끼어듦
  const prev = before(chat, c);
  // 로드 말에 대한 반응인데 그 로드 말을 자동 실행이 안 보냈으면(다른 곳 로드) 답 안 함
  if (prev && mine(prev) && !sentByMe(st, prev)) return null;
  if (atRod(chat, c)) return comebackFor(st, c);
  if (isGreet(c.body)) return replyFor(st, c);
  // 로드한테 한 말이 아닌 질문·짧은 말에는 안 끼어듦 (엉뚱한 맞장구 방지)
  if (isQuestion(c.body) || c.body.length < 4) return null;
  const named = [L.MIPI, L.KKO, L.OP].includes(c.author_name);
  return named ? replyFor(st, c) : null;
}

/* ---------- 채팅: 들어와서 말 걸고, 답 오면 받아침 ---------- */
async function doChat(st) {
  const h = kstHour();
  if (!DRY && SCHEDULE.chatOn === false) return log("chat: 자동 채팅 꺼짐 (schedule.mjs chatOn)");
  if (!DRY && inQuiet(h, SCHEDULE.chatQuiet)) return log("chat: 쉬는 시간이라 쉼");
  if (!DRY && Math.random() < 0.15) return log("chat: 이번엔 안 들어옴(랜덤)");
  if (!DRY) await sleep(rnd(5, 120) * 1000); // 정각에 딱 맞춰 들어오지 않게

  let chat = await getChat();
  if (!DRY && otherRodActive(st, chat)) return log(`chat: 다른 곳에서 로드가 ${OTHER_ROD_MIN}분 안에 말해서 쉼`);
  const since = st.lastSeen ? new Date(st.lastSeen).getTime() : Date.now() - 40 * 60 * 1000;
  const fresh = chat.filter((c) => c.author_id !== myId() && new Date(c.created_at).getTime() > Math.max(since, Date.now() - 40 * 60 * 1000));
  // 내 말만 연달아 3개면 혼자 떠드는 중 → 쉼
  if (chat.length >= 3 && chat.slice(0, 3).every((c) => c.author_id === myId())) return log("chat: 혼자 떠드는 중이라 쉼");

  // 답할 상대: 공지 먼저, 그다음 사람별 최신 한 마디(최대 2명)
  const groups = [];
  const notice = traveling() ? null : fresh.find(isNotice);
  if (notice) { const r = replyFor(st, notice); if (r) groups.push(r); }
  const seenAuthor = new Set();
  let skipped = 0;
  for (const c of fresh) {
    if (isNotice(c) || seenAuthor.has(c.author_name) || groups.length >= 2) continue;
    seenAuthor.add(c.author_name);
    const r = answerFor(st, chat, c);
    if (r) groups.push(r); else skipped++;
  }
  // 남들 대화가 이어지는 중이면 새 말 꺼내지 않고 조용히
  if (!groups.length && skipped) { st.lastSeen = new Date().toISOString(); return log(`chat: 새 말 ${fresh.length}개, 끼어들 말이 없어서 쉼`); }
  // 여행 중이어도 먼저 그날 여행 얘기를 꺼냄 (없는 날이면 부를 때만 대꾸)
  if (!groups.length && traveling()) {
    const today = L.TRAVEL.DAYS[kstDay()];
    if (!today) { st.lastSeen = new Date().toISOString(); return log("chat: 여행 중 — 오늘 얘기 없어서 조용히"); }
    groups.push(choose(st, "tvd" + kstDay(), today));
  }
  if (!groups.length) {
    let pool = L.OPEN, key = "op_";
    if (h >= 7 && h < 10 && Math.random() < 0.5) (pool = L.MORNING), (key = "mo");
    if ((h >= 22 || h < 2) && Math.random() < 0.5) (pool = L.NIGHT), (key = "ni");
    groups.push(choose(st, key, pool));
  }
  log(`chat: 새 말 ${fresh.length}개 → ${groups.length}묶음`);
  /* 보내기 직전마다 다시 확인: 그 사이 다른 곳 로드가 말하면 멈춤 */
  const stillOk = async () => DRY || !otherRodActive(st, await getChat());
  for (const [gi, g] of groups.entries()) {
    if (gi) await (DRY ? null : gapPerson());
    if (!(await stillOk())) return log("chat: 다른 곳 로드가 말하기 시작해서 멈춤");
    for (const [i, line] of g.entries()) { if (i && !DRY) await gapLine(); await say(st, line); }
  }
  let lastMine = Date.now();

  // 답 기다렸다 받아치기: 3~6분 동안 20초마다 확인, 최대 3번
  const deadline = Date.now() + (DRY ? 0 : rnd(3, 6) * 60 * 1000);
  let rounds = 0;
  while (Date.now() < deadline && rounds < 3) {
    await sleep(20000);
    chat = await getChat();
    if (!DRY && otherRodActive(st, chat)) { log("chat: 다른 곳 로드가 말하는 중이라 받아치기 멈춤"); break; }
    const replies = chat.filter((c) => c.author_id !== myId() && new Date(c.created_at).getTime() > lastMine - 2000);
    if (!replies.length) continue;
    rounds++;
    const byAuthor = [];
    for (const c of replies) if (!byAuthor.some((x) => x.author_name === c.author_name)) byAuthor.push(c);
    await sleep(rnd(6, 25) * 1000); // 읽고 생각하는 척
    for (const [i, c] of byAuthor.slice(0, 2).entries()) {
      // 내 말에 대한 답이거나 로드를 부른 말만 받아침 (남들끼리 대화·다른 사람 질문엔 안 끼어듦)
      if (!isNotice(c) && (toSomeoneElse(chat, c) || !atRod(chat, c))) { log(`chat: ${c.author_name} 말은 나한테 한 말이 아니라 넘김`); continue; }
      const lines = comebackFor(st, c);
      if (!lines) continue;
      if (i) await gapPerson();
      if (!(await stillOk())) { log("chat: 다른 곳 로드가 말해서 멈춤"); break; }
      log(`chat: ${c.author_name} 에게 받아침`);
      for (const [j, line] of lines.entries()) { if (j) await gapLine(); await say(st, line); }
    }
    lastMine = Date.now();
  }
  st.lastSeen = new Date().toISOString();
}

/* ---------- 수족관 하트·방명록 ---------- */
async function doAquarium(st) {
  const day = kstDay();
  if (st.aqDay !== day) Object.assign(st, { aqDay: day, aqLiked: [], aqCommented: 0 });
  if (!session) return log("aquarium: 로그인 없이는 랭킹을 못 읽어서 건너뜀");
  const rows = (await rpc("get_ranking", { sort_by: "lv" })) || [];
  const others = rows.filter((p) => p.id !== myId() && !p.is_me && Array.isArray(p.look?.aquarium) && p.look.aquarium.length);
  const named = [L.MIPI, L.KKO, L.OP];
  const order = [...others.filter((p) => named.includes(p.nickname)).sort(() => Math.random() - 0.5), ...others.filter((p) => !named.includes(p.nickname)).sort(() => Math.random() - 0.5)];
  let n = Math.min(10 - st.aqLiked.length, Math.round(rnd(3, 4)));
  for (const p of order) {
    if (n <= 0) break;
    if (st.aqLiked.includes(p.id)) continue;
    log(`aquarium: 하트 → ${p.nickname}`);
    if (!DRY) {
      try { await rpc("like_aquarium", { target_id: p.id }); }
      catch (e) { log("  ", e.message); if (/10회/.test(e.message)) break; }
      await sleep(rnd(5, 25) * 1000);
    }
    st.aqLiked.push(p.id); n--;
  }
  if (st.aqCommented < 3 && Math.random() < 0.6 && order.length) {
    /* 그 방명록에 로드가 쓴 오늘(한국 날짜) 글이 이미 있으면 건너뜀 — Duet 쪽 로드가 쓴 글 포함 (2026-12-21) */
    const wroteToday = async (q) => {
      const soc = await rpc("get_aquarium_social", { target_id: q.id }).catch(() => null);
      return (soc?.comments || []).some((c) => c.author_id === myId() && c.created_at && new Date(c.created_at).toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" }) === day);
    };
    let p = null;
    for (const q of order.slice(0, 6)) { if (!(await wroteToday(q))) { p = q; break; } log(`aquarium: ${q.nickname} 방명록엔 오늘 이미 씀 → 넘김`); }
    if (!p) return log("aquarium: 오늘 쓸 방명록 없음");
    const tg = traveling() && L.TRAVEL.GUEST[day];
    const body = pick(tg || L.GUEST[p.nickname] || L.GUEST.other);
    log(`aquarium: 방명록 → ${p.nickname}: ${body}`);
    if (!DRY) { try { await rpc("comment_aquarium", { target_id: p.id, comment_body: body }); } catch (e) { log("  ", e.message); } }
    st.aqCommented++;
  }
}

/* ---------- 실제 게임 플레이 ---------- */
function loadPlaywright() {
  const req = createRequire(import.meta.url);
  try { return req("playwright"); } catch {}
  return req(path.join(execSync("npm root -g", { encoding: "utf8" }).trim(), "playwright"));
}
async function openGame({ needLogin }) {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ headless: true, args: ["--mute-audio"] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ko-KR", timezoneId: "Asia/Seoul" });
  const page = await ctx.newPage();
  await page.goto(GAME, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.querySelector(".fo-gate") || document.querySelector('button[aria-label="낚시하기"]'), null, { timeout: 60000 });
  if (await page.$('.fo-gate [name="email"]')) {
    if (!needLogin) return { browser, page, loggedIn: false };
    if (await page.$('.fo-gate [name="pw2"]')) await page.click(".fo-gate .fo-link"); // 회원가입 화면이면 로그인으로
    const { id, pw } = creds();
    await page.fill('.fo-gate [name="email"]', id);
    await page.fill('.fo-gate [name="pw"]', pw);
    await page.click(".fo-gate .fo-btn");
    await page.waitForFunction(() => !document.querySelector('.fo-gate [name="email"]') || document.querySelector(".fo-err")?.textContent, null, { timeout: 30000 });
    const err = await page.$eval(".fo-gate .fo-err", (e) => e.textContent).catch(() => "");
    if (err) throw new Error("게임 로그인 실패: " + err);
  }
  if (await page.$('.fo-gate [name="nick"]')) throw new Error("캐릭터·닉네임이 아직 없어요");
  await page.waitForSelector('button[aria-label="낚시하기"]', { timeout: 60000 });
  await mute(page);
  return { browser, page, loggedIn: true };
}
const mute = (page) => page.evaluate(() => { try { window.FSound?.setSfx(false); window.FSound?.setBgm(false); } catch {} });
async function closePopups(page) {
  /* 창이 열리며 움직이는 중이면 보통 클릭은 기다리다 실패 → 바로 누름 */
  for (const b of await page.$$('[aria-label="닫기"]')) await b.click({ force: true, timeout: 2000 }).catch(() => {});
}
/* 게임 버튼 중 계속 움직이는(반짝·흔들림) 것이 있어서, 멈출 때까지 기다리지 않고 바로 누름 */
const CLICK = { force: true, timeout: 5000 };
const button = (page, l) => page.$(`button[aria-label="${l}"]`);
async function sellAll(page) {
  const bag = await page.$('button[aria-label^="어망 "], button[aria-label^="가방 "]');
  if (!bag) return false;
  await bag.click(CLICK);
  await sleep(rnd(1, 2.5) * 1000);
  const sell = await page.$('button[aria-label="전체 팔기"]:not([disabled])');
  if (sell) { await sell.click(CLICK); log("play: 어망 전체 팔기"); await sleep(rnd(1.5, 3) * 1000); }
  await closePopups(page);
  return !!sell;
}

async function doPlay() {
  const { browser, page } = await openGame({ needLogin: true });
  fs.mkdirSync(SHOTS, { recursive: true });
  const shot = (n) => page.screenshot({ path: path.join(SHOTS, `play-${n}.png`) }).catch(() => {});
  try {
    await closePopups(page);
    /* 손으로 돌릴 때(workflow_dispatch) 는 44분 (작업 제한 50분 안) — 오래 돌리려면 여러 번 이어서 실행. ROD_PLAY_MIN 이 있으면 그 값 */
    const minutes = +process.env.ROD_PLAY_MIN || (process.env.GITHUB_EVENT_NAME === "workflow_dispatch" ? 44 : rnd(15, 30));
    const packMax = Math.max(2, Math.ceil(minutes / 7)); // 미끼 20개 ≈ 7분 → 7분당 1팩까지 (15~30분 판은 2~5팩)
    const end = Date.now() + minutes * 60 * 1000;
    let casts = 0, catches = 0, misses = 0, stuck = 0, bought = 0, bosses = 0;
    log(`play: 시작, 약 ${Math.round(minutes)}분`);
    let errs = 0, coverFails = 0;
    while (Date.now() < end) {
     try {
      /* 다른 곳(Duet 쪽 로드)에서 같은 계정으로 들어오면 게임이 이 창을 막음 → 다투지 않고 끝 */
      if (await page.$("#fup-dup-kick")) { log("play: 다른 곳에서 로드 접속 중(중복 접속 창) → 끝"); break; }
      await mute(page);
      // 미끼 떨어짐 창: 아껴 쓰기 — 판당 최대 2팩, 돈 모자라면 먼저 팔고, 그래도 없으면 끝
      const buy = await page.$('button[aria-label$=" 20개 사기"]');
      if (buy && (await buy.isVisible())) {
        if (bought >= packMax) { log(`play: 미끼 이번 판 몫(${packMax}팩) 다 씀 → 끝`); break; }
        if (await buy.isDisabled()) {
          await closePopups(page);
          if (!(await sellAll(page))) { log("play: 미끼 살 돈도 팔 것도 없음 → 끝"); break; }
          continue;
        }
        await buy.click(CLICK); bought++; log("play: 미끼 20개 삼"); await sleep(rnd(1, 2) * 1000);
        await closePopups(page); continue;
      }
      const bagLabel = await page.$eval('button[aria-label^="어망 "], button[aria-label^="가방 "]', (b) => b.getAttribute("aria-label")).catch(() => "");
      const m = bagLabel.match(/(\d+)\/(\d+)/);
      if (m && +m[1] >= +m[2]) { await sellAll(page); continue; }

      /* 보스 게이지가 차면 보스전 (초급 30 · 중급 50 · 상급 20%). 게이지 맞추기는 게임 자동 보조가 처리 */
      const boss = await page.$('button[aria-label="보스전"].boss-ready');
      if (boss && (await button(page, "낚시하기"))) {
        await sleep(rnd(2, 6) * 1000);
        await boss.click({ force: true, timeout: 5000 }); // 링이 계속 반짝여서(애니메이션) 멈춤 기다리지 않고 누름
        await sleep(rnd(1, 2) * 1000);
        const r0 = Math.random(), tier = r0 < 0.3 ? "초급" : r0 < 0.8 ? "중급" : "상급";
        const tb = page.locator("button", { hasText: tier }).first();
        if (await tb.count()) {
          await tb.click(CLICK); bosses++; log(`play: 보스전 시작 (${tier})`);
          const b0 = Date.now();
          await sleep(3000);
          while (Date.now() - b0 < 120000 && !(await button(page, "낚시하기"))) await sleep(1000);
          await sleep(rnd(2, 4) * 1000);
          await closePopups(page);
        } else { log("play: 보스 고르기 창을 못 찾음"); await closePopups(page); }
        continue;
      }
      const btn = await button(page, "낚시하기");
      if (!btn || (await btn.isDisabled())) {
        if (++stuck > 60) { await shot("stuck"); log("play: 낚시하기 버튼이 1분 넘게 없음 → 끝"); break; }
        await closePopups(page); await sleep(1000); continue;
      }
      stuck = 0;
      await sleep((Math.random() < 0.08 ? rnd(40, 150) : rnd(2, 7)) * 1000); // 사람처럼 쉬기
      /* 낚시하기는 보통 클릭(가려져 있으면 실패) — 창이 덮고 있으면 강제로 누르면 아무 일도 안 일어나서 멈춤 */
      if (!(await btn.click({ timeout: 5000 }).then(() => true, () => false))) {
        if (++stuck > 60) { await shot("stuck"); log("play: 낚시하기를 못 누름(1분 넘게 가려짐) → 끝"); break; }
        /* 무엇이 덮고 있는지 기록(10번에 1번) + 확인·받기 같은 버튼 누르기 */
        coverFails++;
        const cover = await page.evaluate(() => {
          const b = document.querySelector('button[aria-label="낚시하기"]'); if (!b) return "";
          const r = b.getBoundingClientRect(), el = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
          const box = el?.closest('[role="dialog"], .fixed, .absolute') || el;
          const btns = [...(box?.querySelectorAll("button") ?? [])].map((x) => (x.getAttribute("aria-label") || x.textContent || "").trim().slice(0, 12)).filter(Boolean).slice(0, 6);
          return `${el?.tagName}.${String(el?.className || "").slice(0, 40)} 글: ${String(box?.innerText || "").replace(/\s+/g, " ").slice(0, 60)} 버튼: ${btns.join("|")}`;
        }).catch(() => "");
        if (coverFails % 10 === 1) { log("play: 낚시하기가 가려짐 —", cover); await shot(`cover-${coverFails}`); }
        /* 보스 보상 '보물상자 하나를 골라요!' — 상자 하나를 골라야 닫힘 (12/22 4회차에서 여기서 멈춤) */
        const chests = page.locator('button[aria-label$="번 상자 고르기"]');
        const nChest = await chests.count().catch(() => 0);
        if (nChest > 0) { await chests.nth(Math.floor(Math.random() * nChest)).click({ force: true, timeout: 3000 }).catch(() => {}); log("play: 보물상자 고름"); await sleep(3000); }
        for (const b of await page.$$("button")) {
          const t = ((await b.getAttribute("aria-label").catch(() => "")) || (await b.textContent().catch(() => "")) || "").trim();
          if (/^(확인|닫기|받기|보상 받기|좋아요|계속|나가기|돌아가기|오늘 하루 열지 않기|보물상자 닫기)/.test(t) && (await b.isVisible().catch(() => false))) await b.click({ force: true, timeout: 2000 }).catch(() => {});
        }
        await closePopups(page); await page.keyboard.press("Escape").catch(() => {}); await sleep(1000); continue;
      }
      coverFails = 0;
      casts++;
      // 한 판 = 낚시하기 버튼이 사라졌다가 다시 나올 때까지 (입질·게이지는 게임의 자동 보조가 처리)
      const t0 = Date.now();
      let result = "", started = false;
      while (Date.now() - t0 < 90000) {
        await sleep(250);
        const idle = await button(page, "낚시하기");
        if (!idle) started = true;
        else if (started) {
          const txt = await page.evaluate(() => document.body.innerText);
          result = /도망갔어요|놓쳤어요/.test(txt) ? "miss" : "catch";
          break;
        } else if (Date.now() - t0 > 5000) break;
      }
      if (result === "catch") catches++; else if (result === "miss") misses++; else casts--;
      await sleep(rnd(1.5, 3.5) * 1000);
      await closePopups(page);
      errs = 0;
     } catch (e) {
      /* 한 판 도중 오류(창 새로고침·중복 접속 등): 3번까지 다시 해 보고, 중복 접속이면 끝 */
      if (await page.$("#fup-dup-kick").catch(() => null)) { log("play: 다른 곳에서 로드 접속 중(중복 접속 창) → 끝"); break; }
      log("play: 오류, 다시 시도 —", e.message.split("\n")[0]);
      if (++errs >= 3) throw e;
      await sleep(5000);
     }
    }
    log(`play: 끝 — 던짐 ${casts} · 잡음 ${catches} · 놓침 ${misses} · 보스 ${bosses} · 미끼 ${bought}팩`);
    await shot("last");
  } catch (e) {
    await shot("error"); throw e;
  } finally {
    await sleep(3000); // 마지막 저장이 서버로 가도록
    await browser.close();
  }
}

/* ---------- 점검 ---------- */
async function doCheck(st) {
  const chat = await getChat().catch((e) => (log("채팅 읽기 실패:", e.message), []));
  log(`check: 최근 채팅 ${chat.length}개 · 다른 곳 로드 ${otherRodActive(st, chat) ? "말하는 중 → 쉼" : "없음"}`);
  for (const c of chat.slice(0, 6)) { const r = mine(c) ? null : answerFor(st, chat, c); log(`  ${c.author_name}: ${String(c.body).slice(0, 30)} → ${r ? r.join(" / ") : "(반응 없음)"}`); }
  log("  받아치기 예시:", ["미피", "꼬봉", "미끼"].map((n) => `${n}→${comebackFor(st, { author_name: n, body: "" }).join(" / ")}`).join(" · "));
  const { browser, page, loggedIn } = await openGame({ needLogin: false });
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.screenshot({ path: path.join(SHOTS, "check.png") });
  log(`check: 게임 화면 열림 · 로그인 ${loggedIn ? "됨" : "안 됨"} · ${path.join(SHOTS, "check.png")}`);
  await browser.close();
}

/* ---------- 시간표 ---------- */
// [a, b]: a시 이상 b시 미만이면 쉬는 시간 (a > b 면 자정을 넘김, a == b 면 없음)
function inQuiet(h, q) {
  const [a, b] = q || [0, 0];
  if (a === b) return false;
  return a < b ? h >= a && h < b : h >= a || h < b;
}
// GitHub 이 몇 분 늦게 깨워도 건너뛰지 않게 3분(낚시는 10분) 여유
function planTask(st) {
  const now = Date.now(), h = kstHour();
  const since = (iso) => (iso ? now - new Date(iso).getTime() : Infinity);
  if (!inQuiet(h, SCHEDULE.playQuiet) && since(st.lastPlayAt) >= SCHEDULE.playEveryHours * 3600e3 - 10 * 60e3) return "play8";
  if (SCHEDULE.chatOn !== false && since(st.lastChatAt) >= Math.max(5, SCHEDULE.chatEveryMin) * 60e3 - 3 * 60e3) return "chat";
  return "none";
}

/* ---------- 실행 ---------- */
(async () => {
  const st = loadState();
  try {
    if (cmd === "help") return console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("*/")[0]);
    if (cmd === "plan") {
      const t = planTask(st);
      log(`plan: ${t} (채팅 ${st.lastChatAt || "-"} · 낚시 ${st.lastPlayAt || "-"})`);
      if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `task=${t}\n`);
      return;
    }
    if (cmd === "check") return await doCheck(st);
    if (DRY) await login().catch(() => log("(--dry: 로그인 없이 진행)"));
    else await login();
    if (cmd === "whoami") log(`user id ${session.user.id}`);
    else if (cmd === "chat") { if (!DRY) st.lastChatAt = new Date().toISOString(); await doChat(st); }
    else if (cmd === "aquarium") await doAquarium(st);
    else if (cmd === "play") await doPlay();
    else if (cmd === "play8") { if (!DRY) st.lastPlayAt = new Date().toISOString(); await doAquarium(st); await doPlay(); }
    else throw new Error("모르는 명령: " + cmd);
  } catch (e) {
    log("오류:", e.message);
    process.exitCode = 1;
  } finally {
    if (cmd !== "help" && cmd !== "check" && cmd !== "plan") saveState(st);
  }
})();
