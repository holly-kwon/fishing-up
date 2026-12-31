/* 피싱업체 — 온라인 계정 (Supabase)
 *
 * 흐름: 로그인/회원가입 → (처음이면) 캐릭터 선택 + 닉네임 → 게임 시작.
 * 게임(js/app.js)은 window.FOnline.ready 가 끝난 뒤에 화면을 그린다.
 *
 *   FOnline.profile      { id, nickname, char, is_admin }
 *   FOnline.isAdmin      마스터(관리자) 계정이면 true — DB profiles.is_admin
 *   FOnline.loadSave()   저장 JSON 문자열 또는 null
 *   FOnline.putSave(str) 저장
 *   FOnline.getRanking(sort) 온라인 랭킹 (lv | catches | combo | dex)
 *   FOnline.getHallOfFame(kind) 랭킹 탭별 명예의 전당 (역대 1위 한 명, 없으면 null)
 *   FOnline.setChar(key) 캐릭터 외형 변경
 *   FOnline.setNickname(nick) 닉네임 변경 (2~10자, 겹치면 실패)
 *   FOnline.signOut()    로그아웃 후 첫 화면으로
 *
 * 키는 공개용(publishable)이라 코드에 넣어도 된다. 데이터 보호는 DB 보안 규칙(supabase/schema.sql)이 맡는다.
 */
(function () {
  "use strict";

  var SUPABASE_URL = "https://bdulkfvrtscuskeyibpq.supabase.co";
  var SUPABASE_KEY = "sb_publishable_8hCf7BmZWjKzl9UaZvWUBQ_AkTWHDTx";

  var CHARS = [
    { key: "jaeyong", name: "풍덩", face: "assets/jaeyong-face.webp" },
    { key: "hayoung", name: "퐁당", face: "assets/hayoung-face.webp" },
    { key: "yeri", name: "방울", face: "assets/yeri-face.webp" },
  ];

  var sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true },
  });

  var api = {
    client: sb,
    user: null,
    profile: null,
    isAdmin: false,
    isGuest: false,
    chars: CHARS,
  };
  window.FOnline = api;

  /* ---------------- 저장 ---------------- */

  var tabSid = Math.random().toString(36).slice(2) + Date.now().toString(36);
  var sessionKicked = false;
  // 로드(자동 낚시 보조 계정)만 동시 접속 허용: 에이전트와 사람이 같이 켜 둘 수 있게
  var MULTI_LOGIN_IDS = ["e86440a3-ee59-4106-9983-3c3dd08f9c87"];
  function kickDuplicate() {
    if (api.user && MULTI_LOGIN_IDS.indexOf(api.user.id) >= 0) return;
    if (sessionKicked) return;
    sessionKicked = true;
    if (document.getElementById("fup-dup-kick")) return;
    var wrap = document.createElement("div");
    wrap.id = "fup-dup-kick";
    wrap.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(10,25,55,.88);display:flex;align-items:center;justify-content:center;padding:24px;font-family:sans-serif;";
    wrap.innerHTML = '<div style="width:100%;max-width:340px;background:#f8f0df;border:2px solid #e8c88a;border-radius:22px;padding:22px 18px;text-align:center;box-shadow:0 12px 32px rgba(0,0,0,.4);">'
      + '<div style="font-size:18px;font-weight:700;color:#1e293b;margin-bottom:8px;">다른 창에서 접속되었어요</div>'
      + '<div style="font-size:13px;font-weight:600;color:#475569;line-height:1.5;margin-bottom:16px;">같은 계정이 다른 기기나 새 창에서 열려<br>데이터 보호를 위해 이 창을 중단했어요.</div>'
      + '<button type="button" onclick="location.reload()" style="width:100%;padding:11px;border-radius:14px;border:0;background:#1f7fc4;color:#fff;font-size:14px;font-weight:700;cursor:pointer;">다시 접속하기 (새로고침)</button>'
      + '</div>';
    document.body.appendChild(wrap);
  }

  /* 저장 불러오기 (2026-12-30 고침)
     - 켤 때 한 번만 서버에서 읽는다. 다시 불리면 처음 읽은 것을 그대로 준다 (화면에 돌아올 때 예전 기록을 도로 올리던 문제)
     - 못 읽으면 새 기록으로 시작하지 않고 '다시 불러오기' 창에서 기다린다 (원래 기록을 덮어쓰지 않게)
     - 읽은 뒤 이 창의 번호(_sid)를 저장에 적어 두면 그때부터 이 창만 저장할 수 있다 → 나중에 켠 기기가 남는다 */
  var GUEST_KEY = "pisingeobce2-save-v1",
    GUEST_MOVE = "fup_guest_move"; /* 체험 기록을 옮길 계정 id. 서버에 저장된 것을 확인한 뒤에만 체험 기록을 지운다 */
  var hasRow = false,
    claimed = false,
    loading = null;
  function wait(ms) {
    return new Promise(function (res) { window.setTimeout(res, ms); });
  }
  function inTime(p, ms) {
    return Promise.race([p, wait(ms).then(function () { throw new Error("응답이 늦어요"); })]);
  }
  function multiLogin() {
    return MULTI_LOGIN_IDS.indexOf(api.user.id) >= 0;
  }
  function readGuestMove() {
    try {
      if (window.localStorage.getItem(GUEST_MOVE) !== api.user.id) return null;
      return JSON.parse(window.localStorage.getItem(GUEST_KEY) || "null");
    } catch (e) {
      return null;
    }
  }
  function clearGuestMove() {
    try {
      if (window.localStorage.getItem(GUEST_MOVE) !== api.user.id) return;
      window.localStorage.removeItem(GUEST_KEY);
      window.localStorage.removeItem(GUEST_MOVE);
    } catch (e) {}
  }
  async function loadOnce() {
    var uid = api.user.id;
    for (var i = 0; i < 4; i++) {
      var res = await sb.from("saves").select("data, updated_at").eq("user_id", uid).maybeSingle();
      if (res.error) throw res.error;
      var guest = res.data ? null : readGuestMove();
      var data = res.data ? res.data.data : guest || {};
      // 캐릭터는 프로필이 기준
      data.char = api.profile.char;
      data.onboarded = true;
      data._sid = tabSid;
      var now = new Date().toISOString();
      if (res.data) {
        // 읽은 뒤에 다른 기기가 저장했으면(시각이 달라짐) 0줄이 바뀐다 → 새로 읽어서 다시
        var up = await sb.from("saves").update({ data: data, updated_at: now }).eq("user_id", uid).eq("updated_at", res.data.updated_at).select("user_id");
        if (up.error) throw up.error;
        if (!up.data || !up.data.length) continue;
        hasRow = true;
      } else if (guest) {
        var ins = await sb.from("saves").insert({ user_id: uid, data: data, updated_at: now }).select("user_id");
        if (ins.error) throw ins.error;
        hasRow = true;
      }
      if (hasRow) clearGuestMove();
      claimed = true;
      try { window.localStorage.setItem("fup_sid_" + uid, tabSid); } catch (e) {}
      return JSON.stringify(data);
    }
    throw new Error("다른 기기에서 저장하는 중이에요");
  }
  function loadFailed() {
    return new Promise(function (res) {
      var w = document.createElement("div");
      w.id = "fup-load-fail";
      w.style.cssText = "position:fixed;inset:0;z-index:99998;display:flex;align-items:center;justify-content:center;padding:20px;background:#0a2a52;font-family:ui-sans-serif,system-ui,-apple-system,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;";
      w.innerHTML =
        '<div style="width:100%;max-width:310px;border-radius:24px;background:#eef6fc;padding:24px 20px;text-align:center;border:2px solid #fff;box-shadow:0 12px 32px rgba(0,0,0,.45);">' +
        '<div style="font-size:18px;font-weight:700;color:#0d2a50">기록을 못 불러왔어요</div>' +
        '<div style="margin-top:6px;font-size:13px;font-weight:700;color:#475569;line-height:1.45;word-break:keep-all">인터넷 연결을 확인하고 다시 불러와 주세요.<br>저장된 기록은 그대로 있어요.</div>' +
        '<button type="button" style="margin-top:14px;width:100%;padding:11px 16px;border:0;border-radius:999px;background:#2f8fd0;color:#fff;font:700 14px/1 inherit;cursor:pointer">다시 불러오기</button></div>';
      w.querySelector("button").onclick = function () { w.remove(); res(); };
      document.body.appendChild(w);
    });
  }
  api.loadSave = function () {
    if (!loading)
      loading = (async function () {
        for (;;) {
          for (var i = 0; i < 3; i++) {
            try {
              return await inTime(loadOnce(), 12000);
            } catch (e) {
              console.warn("불러오기 실패", (e && e.message) || e);
              if (i < 2) await wait(1000);
            }
          }
          await loadFailed();
        }
      })();
    return loading;
  };

  /* 저장 (2026-12-30 고침): 이 창 번호가 적혀 있을 때만 바뀐다. 다른 기기가 나중에 켜졌으면 0줄 → 이 창을 멈춘다.
     실패하면 마지막 기록을 들고 있다가 다시 저장하고, 두 번 이어서 실패하면 위에 안내를 띄운다 */
  var saving = Promise.resolve(true),
    pending = null,
    failN = 0,
    retryTm = 0;
  async function writeSave(data) {
    var uid = api.user.id,
      row = { user_id: uid, data: data, updated_at: new Date().toISOString() };
    if (multiLogin()) {
      var m = await sb.from("saves").upsert(row);
      if (m.error) throw m.error;
      return;
    }
    if (!hasRow) {
      var ins = await sb.from("saves").insert(row).select("user_id");
      if (ins.error && ins.error.code !== "23505") throw ins.error;
      hasRow = true;
      if (!ins.error) return;
    }
    var up = await sb.from("saves").update({ data: data, updated_at: row.updated_at }).eq("user_id", uid).eq("data->>_sid", tabSid).select("user_id");
    if (up.error) throw up.error;
    if (!up.data || !up.data.length) kickDuplicate();
  }
  function saveBar(on, text) {
    var b = document.getElementById("fup-save-fail");
    if (!on) return b && b.remove();
    if (!b) {
      b = document.createElement("div");
      b.id = "fup-save-fail";
      b.setAttribute("role", "alert");
      b.style.cssText = "position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);transform:translateX(-50%);z-index:99990;box-sizing:border-box;width:calc(100% - 24px);max-width:366px;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:#fff4e5;border:2px solid #f59e0b;box-shadow:0 6px 18px rgba(0,0,0,.35);font-family:ui-sans-serif,system-ui,-apple-system,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;";
      b.innerHTML =
        '<div style="flex:1;text-align:left;font-size:13px;line-height:1.35;color:#7c2d12;word-break:keep-all">저장이 안 됐어요.<br>인터넷 연결을 확인해 주세요.</div>' +
        '<button type="button" style="flex:none;padding:10px 14px;border:0;border-radius:999px;background:#2f8fd0;color:#fff;font:700 13px/1 inherit;cursor:pointer"></button>';
      b.querySelector("button").onclick = function () { saveBar(true, "저장 중…"); flushSave(); };
      document.body.appendChild(b);
    }
    var btn = b.querySelector("button");
    btn.textContent = text;
    btn.disabled = text !== "다시 저장";
  }
  function flushSave() {
    window.clearTimeout(retryTm);
    saving = saving.then(async function () {
      if (!pending || sessionKicked) return !pending;
      var data = pending;
      try {
        await inTime(writeSave(data), 12000);
        if (pending === data) pending = null;
        failN = 0;
        saveBar(false);
        return true;
      } catch (e) {
        console.warn("저장 실패", (e && e.message) || e);
        failN++;
        if (failN >= 2) saveBar(true, "다시 저장");
        window.clearTimeout(retryTm);
        retryTm = window.setTimeout(flushSave, failN < 2 ? 2000 : 15000);
        return false;
      }
    });
    return saving;
  }
  api.putSave = function (str) {
    if (sessionKicked) return saving;
    var data = JSON.parse(str);
    data._sid = tabSid;
    pending = data;
    return flushSave();
  };
  window.addEventListener("online", function () { if (pending) flushSave(); });

  // 온라인 랭킹 — DB 함수 get_ranking (supabase/ranking.sql). sort: lv | catches | combo | dex
  api.getRanking = async function (sort) {
    var res = await sb.rpc("get_ranking", { sort_by: sort || "lv" });
    if (res.error) throw res.error;
    return res.data || [];
  };

  // 명예의 전당 — DB 함수 get_hall_of_fame (supabase/hall_of_fame.sql). 탭(boss_score | combo | big)별 역대 1위 한 명.
  // 함수가 아직 없거나 실패하면 null (랭킹 화면은 그대로)
  api.getHallOfFame = async function (kind) {
    try {
      var res = await sb.rpc("get_hall_of_fame", { kind_in: kind });
      if (res.error) return null;
      return (res.data && res.data[0]) || null;
    } catch (e) {
      return null;
    }
  };

  api.setChar = async function (key) {
    if (api.isGuest) {
      if (api.profile) api.profile.char = key;
      return;
    }
    var res = await sb.from("profiles").update({ char: key }).eq("id", api.user.id);
    if (res.error) throw res.error;
    api.profile.char = key;
  };

  /* 닉네임 변경: profiles.nickname 만 바꾼다(본인 행만 — DB 규칙). 겹치는 이름은 DB 고유 인덱스가 막는다 */
  api.setNickname = async function (nick) {
    nick = String(nick || "").trim();
    if (nick.length < 2 || nick.length > 10) throw new Error("닉네임은 2~10자로 정해 주세요.");
    if (api.isGuest) {
      if (api.profile) api.profile.nickname = nick;
      return;
    }
    if (nick === api.profile.nickname) return;
    var res = await sb.from("profiles").update({ nickname: nick }).eq("id", api.user.id);
    if (res.error) throw new Error(res.error.code === "23505" ? "이미 쓰는 닉네임이에요." : "바꾸지 못했어요. 잠시 후 다시 해주세요");
    api.profile.nickname = nick;
  };

  api.signOut = async function () {
    if (pending) await flushSave();
    if (pending && !sessionKicked && !window.confirm("아직 저장 안 된 기록이 있어요. 지금 로그아웃하면 사라져요. 로그아웃할까요?")) return;
    await sb.auth.signOut();
    window.location.reload();
  };

  /* ---------------- 화면 ---------------- */

  var css =
    ".fo-gate{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:20px;" +
    "background:#0a2a52 url(assets/bg-chobo.webp?v=5) center/cover no-repeat;font-family:ui-sans-serif,system-ui,-apple-system,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif}" +
    ".fo-card{width:100%;max-width:360px;border-radius:28px;background:#eef6fc;padding:22px 20px;text-align:center;" +
    "box-shadow:0 8px 28px rgba(10,30,60,.35)}" +
    ".fo-title{font-family:esamanru,system-ui,sans-serif;font-size:28px;color:#0d2a50;margin:0}" +
    ".fo-logo{display:block;width:243px;max-width:79%;height:auto;margin:0 auto 4px}" +
    ".fo-sub{margin:4px 0 16px;font-size:14px;color:#64748b}" +
    ".fo-input{display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:12px 14px;border-radius:14px;" +
    "border:1.5px solid #c9d8e6;background:#fff;font:400 16px/1.5 ui-sans-serif,system-ui,-apple-system,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;color:#0d2a50;outline:none}" +
    ".fo-input:focus{border-color:#2f8fd0}" +
    ".fo-btn{display:block;width:100%;margin-top:14px;padding:13px;border:0;border-radius:999px;background:#2f8fd0;" +
    "color:#fff;font:inherit;font-weight:700;font-size:17px;cursor:pointer}" +
    ".fo-btn:disabled{background:#c9d2dc;color:#64748b;cursor:default}" +
    ".fo-btn-guest{display:block;width:100%;margin-top:10px;padding:12px;border:1.5px solid #f59e0b;border-radius:999px;" +
    "background:linear-gradient(180deg,#fffbeb 0%,#fef3c7 100%);color:#b45309;font:inherit;font-weight:700;font-size:15px;cursor:pointer}" +
    ".fo-link{margin-top:12px;border:0;background:none;color:#2f8fd0;font:inherit;font-weight:700;font-size:14px;cursor:pointer}" +
    ".fo-err{min-height:18px;margin-top:8px;font-size:13px;color:#dc2626}" +
    ".fo-chars{display:flex;justify-content:center;gap:8px}" +
    ".fo-char{flex:1;max-width:96px;padding:10px 4px 8px;border-radius:18px;background:#fff;border:2.5px solid transparent;" +
    "font:inherit;font-weight:700;font-size:16px;color:#0d2a50;cursor:pointer}" +
    ".fo-char[aria-pressed=true]{border-color:#f7c948}" +
    ".fo-char img{display:block;width:56px;height:56px;margin:0 auto 6px;border-radius:50%;background:#e0f2fe;object-fit:cover;object-position:50% 12%}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var gate = null;
  function show(html) {
    if (!gate) {
      gate = document.createElement("div");
      gate.className = "fo-gate";
      // 게임 화면 틀 안에 띄운다 (PC에서도 휴대폰 크기 틀 안)
      (document.querySelector("[data-generated-space-root]") || document.body).appendChild(gate);
    }
    gate.innerHTML = '<div class="fo-card">' + html + "</div>";
    // 로그인 화면부터 시작 음악 (브라우저 정책상 첫 터치 후 재생)
    if (window.FSound) window.FSound.bgm("title");
    return gate;
  }
  function hide() {
    if (gate) gate.remove();
    gate = null;
  }
  function $(sel) {
    return gate.querySelector(sel);
  }

  function authMessage(err) {
    var m = (err && err.message) || "";
    if (/Invalid login credentials/i.test(m)) return "아이디 또는 비밀번호가 맞지 않아요.";
    if (/already registered|already exists/i.test(m)) return "이미 사용 중인 아이디예요. 다른 아이디를 입력해 주세요.";
    if (/Password should be at least/i.test(m)) return "비밀번호는 6자 이상이어야 해요.";
    if (/valid email|invalid format|Unable to validate email/i.test(m)) return "아이디 형식을 확인해 주세요. (영문·숫자 3~20자)";
    if (/Email not confirmed/i.test(m)) return "이메일 인증이 필요해요. 메일함을 확인해 주세요.";
    if (/rate limit/i.test(m)) return "잠시 후 다시 시도해 주세요.";
    return "문제가 생겼어요: " + m;
  }

  function toAuthEmail(raw) {
    var id = String(raw || "").trim();
    if (id.indexOf("@") !== -1) return id.toLowerCase();
    return id.toLowerCase() + "@pising.app";
  }

  function authScreen(mode, done, opts) {
    var signup = mode === "signup";
    var allowClose = !!(opts && opts.allowClose);
    show(
      '<img class="fo-logo" src="assets/logo.webp?v=4" alt="피싱업체">' +
        '<p class="fo-sub">' +
        (allowClose
          ? "회원가입하면 지금까지 잡은 기록이 저장돼요"
          : signup
            ? "새 계정을 만들어요"
            : "로그인하고 낚시를 시작해요") +
        "</p>" +
        '<form novalidate>' +
        '<input class="fo-input" name="email" type="text" inputmode="email" autocapitalize="none" autocorrect="off" autocomplete="username" placeholder="' +
        (signup ? "아이디 (영문·숫자 3~20자)" : "아이디 (기존 이메일도 가능)") +
        '" aria-label="아이디">' +
        '<input class="fo-input" name="pw" type="password" autocomplete="' + (signup ? "new-password" : "current-password") +
        '" placeholder="비밀번호' + (signup ? " (6자 이상)" : "") + '" aria-label="비밀번호">' +
        (signup ? '<input class="fo-input" name="pw2" type="password" autocomplete="new-password" placeholder="비밀번호 확인" aria-label="비밀번호 확인">' : "") +
        '<div class="fo-err" role="alert"></div>' +
        '<button class="fo-btn" type="submit">' + (signup ? "회원가입" : "로그인") + "</button>" +
        "</form>" +
        '<button class="fo-btn-guest" type="button">' + (allowClose ? "나중에 하기 (계속 체험)" : "🎣 로그인 없이 바로 체험하기") + "</button>" +
        '<button class="fo-link" type="button">' + (signup ? "이미 계정이 있어요 · 로그인" : "처음이에요 · 회원가입") + "</button>"
    );
    $(".fo-link").onclick = function () {
      authScreen(signup ? "login" : "signup", done, opts);
    };
    $(".fo-btn-guest").onclick = function () {
      done(null);
    };
    $("form").onsubmit = async function (ev) {
      ev.preventDefault();
      var rawId = $("[name=email]").value.trim();
      var pw = $("[name=pw]").value;
      var err = $(".fo-err");
      if (!rawId || !pw) return (err.textContent = "아이디와 비밀번호를 입력해 주세요.");
      if (rawId.indexOf("@") === -1 && !/^[a-zA-Z0-9._-]{3,20}$/.test(rawId)) {
        return (err.textContent = "아이디는 영문·숫자·밑줄(_) 3~20자로 입력해 주세요.");
      }
      if (signup && pw.length < 6) return (err.textContent = "비밀번호는 6자 이상이어야 해요.");
      if (signup && pw !== $("[name=pw2]").value) return (err.textContent = "비밀번호가 서로 달라요.");
      var email = toAuthEmail(rawId);
      var btn = $(".fo-btn");
      btn.disabled = true;
      err.textContent = "";
      var res = signup
        ? await sb.auth.signUp({ email: email, password: pw })
        : await sb.auth.signInWithPassword({ email: email, password: pw });
      btn.disabled = false;
      if (res.error) return (err.textContent = authMessage(res.error));
      if (!res.data.session) return (err.textContent = "가입 확인이 필요해요. 잠시 후 다시 시도해 주세요.");
      done(res.data.session.user);
    };
  }

  function profileScreen(done) {
    var picked = null;
    show(
      '<h1 class="fo-title">캐릭터 만들기</h1>' +
        '<p class="fo-sub">내 캐릭터와 닉네임을 정해요</p>' +
        '<div class="fo-chars">' +
        CHARS.map(function (c) {
          return '<button type="button" class="fo-char" aria-pressed="false" data-key="' + c.key + '" aria-label="' +
            c.name + ' 선택"><img src="' + c.face + '" alt="">' + c.name + "</button>";
        }).join("") +
        "</div>" +
        '<form novalidate><input class="fo-input" name="nick" maxlength="10" autocomplete="off" placeholder="닉네임 (2~10자)" aria-label="닉네임">' +
        '<div class="fo-err" role="alert"></div>' +
        '<button class="fo-btn" type="submit">시작하기</button></form>'
    );
    gate.querySelectorAll(".fo-char").forEach(function (b) {
      b.onclick = function () {
        picked = b.dataset.key;
        gate.querySelectorAll(".fo-char").forEach(function (x) {
          x.setAttribute("aria-pressed", String(x === b));
        });
      };
    });
    $("form").onsubmit = async function (ev) {
      ev.preventDefault();
      var nick = $("[name=nick]").value.trim();
      var err = $(".fo-err");
      if (!picked) return (err.textContent = "캐릭터를 골라 주세요.");
      if (nick.length < 2 || nick.length > 10) return (err.textContent = "닉네임은 2~10자로 정해 주세요.");
      var btn = $(".fo-btn");
      btn.disabled = true;
      err.textContent = "";
      var row = { id: api.user.id, nickname: nick, char: picked };
      var res = await sb.from("profiles").insert(row);
      btn.disabled = false;
      if (res.error) {
        err.textContent = res.error.code === "23505" ? "이미 쓰는 닉네임이에요." : "문제가 생겼어요: " + res.error.message;
        return;
      }
      done({ id: row.id, nickname: nick, char: picked, is_admin: false });
    };
  }

  async function fetchProfile() {
    var res = await sb.from("profiles").select("id,nickname,char,is_admin").eq("id", api.user.id).maybeSingle();
    if (res.error) throw res.error;
    return res.data;
  }

  api.promptAuth = async function (mode) {
    var user = await new Promise(function (res) {
      authScreen(mode || "signup", res, { allowClose: true });
    });
    if (!user) {
      hide();
      return false;
    }
    api.user = user;
    var profile = await fetchProfile();
    var isNewProfile = !profile;
    if (!profile) profile = await new Promise(profileScreen);
    api.profile = profile;
    api.isAdmin = !!profile.is_admin;
    api.isGuest = false;
    if (isNewProfile) {
      try {
        var guestRaw = window.localStorage.getItem("pisingeobce2-save-v1");
        if (guestRaw) {
          /* 새로고침 뒤 loadSave 가 옮긴다. 서버에 저장된 것을 확인한 다음에만 체험 기록을 지움 */
          window.localStorage.setItem(GUEST_MOVE, user.id);
        }
      } catch (e) {}
    }
    hide();
    window.location.reload();
    return true;
  };

  api.getAquariumSocial = async function (ownerId) {
    if (!ownerId || api.isGuest) return null;
    try {
      var res = await sb.rpc("get_aquarium_social", { target_id: ownerId });
      if (!res.error && res.data) return res.data;
    } catch (e) {}
    return null;
  };
  // 랭킹 50위 밖 사람 정보 — DB 함수 get_player_card (supabase/aquarium_visit.sql). 없으면 null
  api.getPlayerCard = async function (id) {
    if (!id || api.isGuest) return null;
    try {
      var res = await sb.rpc("get_player_card", { target_id: id });
      return res.error ? null : res.data || null;
    } catch (e) {
      return null;
    }
  };
  // 수족관 마실 — { picks: 추천 5곳, favs: 이웃 }. favIds: 내 저장의 이웃 id 목록
  api.getAquariumVisits = async function (favIds) {
    var res = await sb.rpc("get_aquarium_visits", { fav_ids: favIds || [] });
    if (res.error) throw new Error(res.error.message || "목록을 불러오지 못했어요");
    return { picks: (res.data && res.data.picks) || [], favs: (res.data && res.data.favs) || [] };
  };
  api.likeAquarium = async function (ownerId) {
    var res = await sb.rpc("like_aquarium", { target_id: ownerId });
    if (res.error) throw new Error(res.error.message || "하트 전송 실패");
    return res.data;
  };
  api.commentAquarium = async function (ownerId, body) {
    var res = await sb.rpc("comment_aquarium", { target_id: ownerId, comment_body: body });
    if (res.error) throw new Error(res.error.message || "댓글 등록 실패");
    return res.data;
  };
  api.editAquariumComment = async function (commentId, body) {
    var res = await sb.rpc("edit_aquarium_comment", { comment_id: commentId, comment_body: body });
    if (res.error) throw new Error(res.error.message || "댓글 수정 실패");
    return res.data;
  };
  api.deleteAquariumComment = async function (commentId) {
    var res = await sb.rpc("delete_aquarium_comment", { comment_id: commentId });
    if (res.error) throw new Error(res.error.message || "댓글 삭제 실패");
    return res.data;
  };
  // 내 수족관 한 줄 인사말 저장, 빈 글이면 지움 (supabase/aquarium_greeting.sql)
  api.setAquariumGreeting = async function (body) {
    var res = await sb.rpc("set_aquarium_greeting", { greeting_body: body });
    if (res.error) throw new Error(res.error.message || "인사말 저장 실패");
    return res.data;
  };
  api.getGlobalChat = async function () {
    try {
      var res = await sb.rpc("get_global_chat");
      if (!res.error && Array.isArray(res.data)) return res.data;
    } catch (e) {}
    return null;
  };
  api.sendGlobalChat = async function (body) {
    var res = await sb.rpc("send_global_chat", { chat_body: body });
    if (res.error) throw new Error(res.error.message || "채팅 전송 실패");
    return res.data;
  };
  api.deleteGlobalChat = async function (chatId) {
    var res = await sb.rpc("delete_global_chat", { chat_id: chatId });
    if (res.error) throw new Error(res.error.message || "채팅 삭제 실패");
    return res.data;
  };

  /* 서로 이웃 1:1 대화 (supabase/direct_chat.sql). 목록은 실패하면 null = 버튼을 숨김 */
  api.getDmList = async function () {
    try {
      var res = await sb.rpc("get_dm_list");
      return !res.error && Array.isArray(res.data) ? res.data : null;
    } catch (e) {
      return null;
    }
  };
  api.getDm = async function (userId) {
    var res = await sb.rpc("get_dm", { target_id: userId });
    if (res.error) throw new Error(res.error.message || "대화를 불러오지 못했어요");
    return Array.isArray(res.data) ? res.data : [];
  };
  api.sendDm = async function (userId, body) {
    var res = await sb.rpc("send_dm", { target_id: userId, chat_body: body });
    if (res.error) throw new Error(res.error.message || "보내지 못했어요");
    return Array.isArray(res.data) ? res.data : [];
  };
  api.deleteDm = async function (messageId) {
    var res = await sb.rpc("delete_dm", { message_id: messageId });
    if (res.error) throw new Error(res.error.message || "삭제 실패");
    return res.data;
  };

  /* 신고 · 차단 · 채금 (supabase/chat_safety.sql) */
  api.reportChat = async function (kind, refId, reason) {
    var res = await sb.rpc("report_chat", { kind: kind, ref_id: refId, reason: reason || "" });
    if (res.error) throw new Error(res.error.message || "신고 실패");
    return res.data;
  };
  api.blockChatUser = async function (userId) {
    var res = await sb.rpc("block_chat_user", { target_id: userId });
    if (res.error) throw new Error(res.error.message || "차단 실패");
    return res.data;
  };
  api.unblockChatUser = async function (userId) {
    var res = await sb.rpc("unblock_chat_user", { target_id: userId });
    if (res.error) throw new Error(res.error.message || "차단 해제 실패");
    return res.data;
  };
  api.getChatBlocks = async function () {
    if (api.isGuest) return [];
    var res = await sb.rpc("get_chat_blocks");
    if (res.error) throw new Error(res.error.message || "차단 목록을 못 불러왔어요");
    return Array.isArray(res.data) ? res.data : [];
  };
  /* 관리자: 처리 안 한 신고 목록 / 처리 완료(del 이면 원글 삭제) */
  api.getChatReports = async function () {
    if (!api.isAdmin) return [];
    var res = await sb.rpc("get_chat_reports");
    if (res.error) throw new Error(res.error.message || "신고 목록을 못 불러왔어요");
    return Array.isArray(res.data) ? res.data : [];
  };
  api.handleChatReport = async function (reportId, del) {
    var res = await sb.rpc("handle_chat_report", { report_id: reportId, del: !!del });
    if (res.error) throw new Error(res.error.message || "신고 처리 실패");
    return Array.isArray(res.data) ? res.data : [];
  };
  /* hours: 1 · 24, -1 = 영구, 0 = 해제 (관리자만) */
  api.adminMuteChat = async function (userId, hours) {
    var res = await sb.rpc("admin_mute_chat", { target_id: userId, mute_hours: hours });
    if (res.error) throw new Error(res.error.message || "채금 실패");
    return res.data;
  };

  api.ready = (async function () {
    var s = await sb.auth.getSession();
    var user = s.data.session ? s.data.session.user : null;
    // 체험하다가 새 버전 때문에 새로고침된 경우: 로그인 화면 없이 바로 이어서 체험
    var guestBack = false;
    try {
      guestBack = window.sessionStorage.getItem("fu-guest") === "1";
      window.sessionStorage.removeItem("fu-guest");
    } catch (e) {}
    if (!user && !guestBack) user = await new Promise(function (res) { authScreen("login", res); });
    if (!user) {
      var guestChar = "hayoung";
      try {
        var saved = JSON.parse(window.localStorage.getItem("pisingeobce2-save-v1") || "null");
        if (saved && saved.char) guestChar = saved.char;
      } catch (e) {}
      api.isGuest = true;
      api.user = null;
      api.profile = { id: "guest", nickname: "체험 낚시꾼", char: guestChar, is_admin: false };
      api.isAdmin = false;
      hide();
      return;
    }
    api.isGuest = false;
    api.user = user;
    var profile = await fetchProfile();
    if (!profile) profile = await new Promise(profileScreen);
    api.profile = profile;
    api.isAdmin = !!profile.is_admin;
    hide();
    // 다른 기기에서 로그아웃 등으로 세션이 끝나면 첫 화면으로
    sb.auth.onAuthStateChange(function (ev) {
      if (ev === "SIGNED_OUT") window.location.reload();
    });
    // 동시 접속 제한: 같은 브라우저 다른 탭은 즉시, 다른 기기는 15초마다/복귀 시 확인
    window.addEventListener("storage", function (ev) {
      if (api.user && ev.key === "fup_sid_" + api.user.id && ev.newValue && ev.newValue !== tabSid) {
        kickDuplicate();
      }
    });
    function checkRemoteSid() {
      if (!api.user || sessionKicked || !claimed) return; /* 이 창 번호를 적기 전에는 비교하지 않음 */
      sb.from("saves").select("sid:data->>_sid").eq("user_id", api.user.id).maybeSingle().then(function (res) {
        var rsid = res && res.data && res.data.sid;
        if (rsid && rsid !== tabSid) kickDuplicate();
      });
    }
    window.setInterval(checkRemoteSid, 15000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) checkRemoteSid();
    });
  })();
})();
