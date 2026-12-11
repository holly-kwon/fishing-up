/* 피싱업체 — 사운드 엔진 (효과음 + 배경음악)
 *
 * 파일 없이 Web Audio API로 소리를 직접 합성한다.
 * 게임 코드(js/app.js)에서는 window.FSound 만 사용한다.
 *
 *   FSound.play("cast")        효과음 재생 (이름은 아래 SFX 목록)
 *   FSound.bgm(1 | 2 | 3 | 4 | "boss" | null)
 *                               배경음악 전환 (낚시터 번호, 보스전, 끄기)
 *   FSound.startTick(5)        입질 카운트다운 째깍 (초)
 *   FSound.stopTick()
 *   FSound.settings()          { sfx: true/false, bgm: true/false }
 *   FSound.setSfx(bool) / FSound.setBgm(bool)
 *
 * 나중에 효과음을 파일로 바꾸고 싶으면 SFX[이름] 함수 안에서 파일을 재생하게 바꾸면 된다.
 * 브라우저 정책상 소리는 화면을 처음 터치한 뒤부터 난다.
 */
(function () {
  "use strict";

  var SETTINGS_KEY = "pisingeobce2-sound-v1";
  var SFX_VOLUME = 0.5;
  var BGM_VOLUME = 0.16;

  var settings = { sfx: true, bgm: true };
  try {
    var saved = JSON.parse(window.localStorage.getItem(SETTINGS_KEY) || "null");
    if (saved) settings = { sfx: saved.sfx !== false, bgm: saved.bgm !== false };
  } catch (e) {}

  function saveSettings() {
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {}
  }

  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null;
  var sfxOut = null;
  var bgmOut = null;
  var noiseBuffer = null;
  var unlocked = false;

  function ensureContext() {
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      var master = ctx.createDynamicsCompressor();
      master.threshold.value = -10;
      master.ratio.value = 4;
      master.connect(ctx.destination);
      sfxOut = ctx.createGain();
      sfxOut.gain.value = settings.sfx ? SFX_VOLUME : 0;
      sfxOut.connect(master);
      bgmOut = ctx.createGain();
      bgmOut.gain.value = settings.bgm ? BGM_VOLUME : 0;
      bgmOut.connect(master);
      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
      var data = noiseBuffer.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    return ctx;
  }

  function unlock() {
    if (!ensureContext()) return;
    if (ctx.state === "suspended") ctx.resume();
    if (!unlocked) {
      unlocked = true;
      if (pendingBgm !== undefined) startBgm(pendingBgm);
    }
  }
  ["pointerdown", "touchstart", "keydown"].forEach(function (type) {
    window.addEventListener(type, unlock, { capture: true, passive: true });
  });

  document.addEventListener("visibilitychange", function () {
    if (!ctx) return;
    if (document.hidden) ctx.suspend();
    else if (unlocked) ctx.resume();
  });

  /* ---------------- 소리 재료 ---------------- */

  function midi(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  // 음 하나: 주파수, 시작 시각, 길이, 파형, 크기, 끝 주파수(미끄러짐)
  function tone(out, freq, t, dur, type, vol, freqEnd, attack) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, t + dur);
    var a = attack || 0.005;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(out);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  // 오르골·벨 느낌: 기본음 + 배음
  function bell(out, freq, t, dur, vol) {
    tone(out, freq, t, dur, "sine", vol);
    tone(out, freq * 2, t, dur * 0.6, "sine", vol * 0.35);
    tone(out, freq * 3.01, t, dur * 0.3, "sine", vol * 0.12);
  }

  // 잡음(물·바람): 필터 종류, 주파수 시작→끝, 길이, 크기
  function noise(out, t, dur, filterType, f1, f2, vol, q) {
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    var f = ctx.createBiquadFilter();
    f.type = filterType;
    f.Q.value = q || 1;
    f.frequency.setValueAtTime(f1, t);
    if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.03, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(out);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  function arp(out, notes, t, step, dur, vol, type) {
    notes.forEach(function (n, i) {
      if (type === "bell") bell(out, midi(n), t + i * step, dur, vol);
      else tone(out, midi(n), t + i * step, dur, type || "triangle", vol);
    });
  }

  /* ---------------- 효과음 목록 ---------------- */

  var SFX = {
    // 버튼 탭
    tap: function (o, t) {
      tone(o, 1400, t, 0.04, "sine", 0.12, 900);
    },
    // 던지기: 휙
    cast: function (o, t) {
      noise(o, t, 0.38, "bandpass", 3200, 500, 0.5, 2);
      tone(o, 900, t, 0.3, "sine", 0.08, 300);
    },
    // 찌 착수: 퐁당
    splash: function (o, t) {
      tone(o, 700, t, 0.16, "sine", 0.45, 160);
      noise(o, t + 0.02, 0.3, "lowpass", 2500, 400, 0.35);
    },
    // 입질 알림: 띠링!
    bite: function (o, t) {
      arp(o, [84, 88, 91], t, 0.07, 0.18, 0.35, "square");
      noise(o, t, 0.15, "highpass", 3000, null, 0.12);
    },
    // 카운트다운 째깍
    tick: function (o, t) {
      tone(o, 1600, t, 0.035, "square", 0.12);
    },
    tickLast: function (o, t) {
      tone(o, 2100, t, 0.05, "square", 0.18);
    },
    // 당기기 시작
    reel: function (o, t) {
      tone(o, 300, t, 0.18, "sawtooth", 0.08, 700);
    },
    // 바 판정
    perfect: function (o, t) {
      arp(o, [84, 88, 91, 96], t, 0.05, 0.25, 0.3, "bell");
      noise(o, t + 0.15, 0.3, "highpass", 6000, null, 0.08);
    },
    good: function (o, t) {
      arp(o, [79, 84], t, 0.07, 0.2, 0.3, "bell");
    },
    miss: function (o, t) {
      tone(o, 330, t, 0.28, "triangle", 0.3, 140);
    },
    // 물고기가 도망감
    escape: function (o, t) {
      noise(o, t, 0.25, "lowpass", 1800, 300, 0.25);
      arp(o, [67, 63, 60], t + 0.1, 0.14, 0.28, 0.22, "triangle");
    },
    // 낚시 성공 (등급별)
    catch: function (o, t) {
      arp(o, [72, 76, 79, 84], t, 0.08, 0.3, 0.28, "bell");
    },
    catchRare: function (o, t) {
      arp(o, [72, 76, 79, 84, 88, 91], t, 0.07, 0.35, 0.28, "bell");
      noise(o, t + 0.3, 0.5, "highpass", 7000, null, 0.08);
    },
    catchLegend: function (o, t) {
      arp(o, [67, 72, 76, 79], t, 0.09, 0.3, 0.22, "triangle");
      [72, 76, 79, 84].forEach(function (n) {
        tone(o, midi(n), t + 0.42, 0.9, "triangle", 0.12);
        tone(o, midi(n) * 1.004, t + 0.42, 0.9, "sawtooth", 0.025);
      });
      noise(o, t + 0.42, 0.8, "highpass", 6000, null, 0.1);
    },
    // 잡동사니: 띠요옹
    junk: function (o, t) {
      tone(o, 220, t, 0.12, "sine", 0.35, 440);
      tone(o, 440, t + 0.12, 0.25, "sine", 0.3, 180);
    },
    // 보물상자
    chest: function (o, t) {
      arp(o, [79, 83, 86, 91, 95], t, 0.06, 0.4, 0.25, "bell");
      noise(o, t + 0.2, 0.5, "highpass", 7000, null, 0.1);
    },
    // 판매: 코인 짤랑
    coins: function (o, t) {
      for (var i = 0; i < 4; i++) {
        tone(o, 1975, t + i * 0.07, 0.12, "square", 0.08);
        tone(o, 2637, t + i * 0.07 + 0.03, 0.15, "square", 0.06);
      }
    },
    // 구매
    buy: function (o, t) {
      tone(o, 1318, t, 0.08, "square", 0.1);
      tone(o, 1760, t + 0.08, 0.25, "square", 0.1);
      noise(o, t + 0.08, 0.2, "highpass", 5000, null, 0.06);
    },
    // 퀘스트 보상 받기
    reward: function (o, t) {
      arp(o, [76, 79, 84], t, 0.09, 0.3, 0.28, "bell");
    },
    // 레벨업
    levelup: function (o, t) {
      arp(o, [60, 64, 67, 72, 76, 79], t, 0.06, 0.25, 0.2, "square");
      [72, 76, 79, 84].forEach(function (n) {
        bell(o, midi(n), t + 0.4, 0.8, 0.1);
      });
    },
    // 보스 등장: 쿠구궁 + 물 솟구침
    bossAppear: function (o, t) {
      noise(o, t, 1.2, "lowpass", 300, 80, 0.6);
      tone(o, 110, t, 1.1, "sawtooth", 0.15, 55);
      noise(o, t + 0.5, 0.6, "bandpass", 1500, 400, 0.35, 0.8);
      arp(o, [52, 55, 58], t + 0.6, 0.18, 0.4, 0.15, "square");
    },
    // 보스 명중
    bossHit: function (o, t) {
      tone(o, 180, t, 0.18, "sine", 0.6, 50);
      noise(o, t, 0.12, "lowpass", 2000, 300, 0.35);
    },
    bossCritical: function (o, t) {
      tone(o, 200, t, 0.25, "sine", 0.7, 45);
      noise(o, t, 0.2, "lowpass", 3000, 300, 0.45);
      arp(o, [84, 91], t + 0.05, 0.06, 0.2, 0.15, "square");
    },
    // 보스 처치
    bossDefeat: function (o, t) {
      tone(o, 150, t, 0.3, "sine", 0.6, 40);
      arp(o, [67, 67, 67, 72], t + 0.25, 0.12, 0.2, 0.2, "square");
      [72, 76, 79].forEach(function (n) {
        tone(o, midi(n), t + 0.75, 1.0, "square", 0.08);
        bell(o, midi(n + 12), t + 0.75, 1.0, 0.08);
      });
      noise(o, t + 0.75, 1.0, "highpass", 6000, null, 0.1);
    },
  };

  function play(name) {
    if (!settings.sfx || !unlocked) return;
    var fn = SFX[name];
    if (!fn || !ensureContext()) return;
    try {
      fn(sfxOut, ctx.currentTime + 0.01);
    } catch (e) {}
  }

  /* ---------------- 카운트다운 째깍 ---------------- */

  var tickTimers = [];
  function stopTick() {
    tickTimers.forEach(clearTimeout);
    tickTimers = [];
  }
  function startTick(seconds) {
    stopTick();
    for (var i = 1; i < seconds; i++) {
      (function (i) {
        tickTimers.push(
          setTimeout(function () {
            play(i === seconds - 1 ? "tickLast" : "tick");
          }, i * 1000),
        );
      })(i);
    }
  }

  /* ---------------- 배경음악 ----------------
   * 곡마다: 빠르기(bpm), 코드 진행(마디당 1개, MIDI 근음+코드 종류), 멜로디 음색, 씨앗값.
   * 멜로디는 코드 구성음을 바탕으로 씨앗값에 따라 매번 같게 만들어지고 8마디를 반복한다.
   */
  var CHORD = {
    maj: [0, 4, 7],
    min: [0, 3, 7],
    maj7: [0, 4, 7, 11],
    min7: [0, 3, 7, 10],
    sus: [0, 5, 7],
  };
  var SONGS = {
    // 초보마을: 햇살 가득한 모래사장 — 밝은 오르골
    1: {
      bpm: 104,
      chords: [[60, "maj"], [57, "min"], [65, "maj"], [67, "maj"], [60, "maj"], [64, "min"], [65, "maj"], [67, "sus"]],
      lead: "bell",
      leadOct: 12,
      bass: "triangle",
      seed: 11,
      density: 0.7,
    },
    // 재용이네: 계곡·강 — 경쾌한 기타 느낌
    2: {
      bpm: 112,
      chords: [[67, "maj"], [62, "maj"], [64, "min"], [60, "maj"], [67, "maj"], [62, "maj"], [60, "maj"], [62, "sus"]],
      lead: "pluck",
      leadOct: 12,
      bass: "triangle",
      seed: 23,
      density: 0.75,
    },
    // 하영이네: 신비로운 밤바다 — 느리고 몽환적
    3: {
      bpm: 76,
      chords: [[57, "min7"], [53, "maj7"], [55, "maj"], [52, "min7"], [57, "min7"], [53, "maj7"], [50, "min7"], [52, "sus"]],
      lead: "soft",
      leadOct: 12,
      bass: "sine",
      seed: 37,
      density: 0.45,
      pad: true,
    },
    // 예리마을: 심해 판타지 — 반짝이는 벨
    4: {
      bpm: 88,
      chords: [[62, "min"], [58, "maj"], [60, "maj"], [57, "min"], [62, "min"], [58, "maj7"], [55, "min7"], [57, "sus"]],
      lead: "bell",
      leadOct: 24,
      bass: "sine",
      seed: 53,
      density: 0.55,
      pad: true,
    },
    // 보스전: 빠르고 긴장감
    boss: {
      bpm: 148,
      chords: [[52, "min"], [52, "min"], [48, "maj"], [50, "maj"], [52, "min"], [52, "min"], [53, "maj"], [47, "maj"]],
      lead: "square",
      leadOct: 24,
      bass: "sawtooth",
      seed: 71,
      density: 0.85,
      drive: true,
    },
  };

  function rng(seed) {
    var s = seed;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  // 곡 데이터 → 8마디 × 8칸(8분음표) 악보
  function compose(song) {
    var r = rng(song.seed);
    var bars = [];
    var prev = null;
    song.chords.forEach(function (c, bi) {
      var tones = CHORD[c[1]].map(function (iv) {
        return c[0] + iv;
      });
      var steps = [];
      for (var s = 0; s < 8; s++) {
        var strong = s % 2 === 0;
        var hit = strong ? r() < song.density + 0.2 : r() < song.density - 0.3;
        if (bi % 4 === 3 && s >= 6) hit = false; // 4마디마다 숨 쉬기
        if (!hit) {
          steps.push(null);
          continue;
        }
        var n;
        if (strong || prev === null) {
          n = tones[Math.floor(r() * tones.length)];
        } else {
          n = prev + (r() < 0.5 ? 2 : -2);
        }
        if (prev !== null && Math.abs(n - prev) > 7) n = n > prev ? n - 12 : n + 12;
        prev = n;
        steps.push(n);
      }
      bars.push({ tones: tones, steps: steps });
    });
    return bars;
  }

  /* 파일 배경음악 — 여기 등록된 곡은 합성 대신 mp3 파일을 반복 재생한다.
   * 파일이 등록된 곡은 합성 곡을 쓰지 않는다(파일이 없으면 조용). 합성 곡은 보스전만. */
  var BGM_FILES = {
    title: "assets/bgm/title.mp3", // 시작 음악: 로그인·회원가입·캐릭터 만들기 (Suno: The Music Box Waltz)
    1: "assets/bgm/village-chobo.mp3", // 초보마을
    2: "assets/bgm/village-jaeyong.mp3", // 재용이네
    3: "assets/bgm/village-hayoung.mp3", // 하영이네
    4: "assets/bgm/village-yeri.mp3", // 예리마을
  };
  var BGM_FILE_VOLUME = 0.55;
  var fileAudio = null;
  var fileFailed = {};
  // 페이지가 열리자마자 모든 곡을 미리 받아 둔다 (재생 시작·마을 이동 때 기다리지 않게)
  var fileCache = {};
  function getFileAudio(src) {
    if (!fileCache[src]) {
      var a = new Audio();
      a.preload = "auto";
      a.loop = true;
      a.src = src;
      a.onerror = function () {
        fileFailed[src] = true;
        if (fileAudio === a) startBgm(bgmState.key);
      };
      // loop 가 서버 사정으로 안 먹을 때를 대비해 끝나면 처음부터 다시
      a.onended = function () {
        if (fileAudio === a) {
          a.currentTime = 0;
          a.play().catch(function () {});
        }
      };
      fileCache[src] = a;
    }
    return fileCache[src];
  }
  Object.keys(BGM_FILES).forEach(function (k) {
    getFileAudio(BGM_FILES[k]);
  });

  var bgmState = { key: null, timer: null, nextTime: 0, step: 0, bars: null, song: null };
  var pendingBgm;

  function leadNote(song, freq, t, len) {
    var o = bgmOut;
    if (song.lead === "bell") bell(o, freq, t, len * 2.2, 0.32);
    else if (song.lead === "pluck") {
      tone(o, freq, t, len * 1.6, "triangle", 0.38);
      tone(o, freq * 2, t, len * 0.5, "sine", 0.08);
    } else if (song.lead === "soft") {
      tone(o, freq, t, len * 2.5, "sine", 0.32, null, 0.04);
      tone(o, freq, t + len * 1.5, len * 2, "sine", 0.1, null, 0.04); // 메아리
    } else tone(o, freq, t, len * 0.8, "square", 0.16);
  }

  function scheduleStep(t) {
    var song = bgmState.song;
    var stepLen = 60 / song.bpm / 2;
    var barIdx = Math.floor(bgmState.step / 8) % bgmState.bars.length;
    var s = bgmState.step % 8;
    var bar = bgmState.bars[barIdx];
    var root = bar.tones[0];

    // 베이스
    if (song.drive) {
      if (s % 2 === 0) tone(bgmOut, midi(root - 12), t, stepLen * 0.9, song.bass, 0.18);
    } else if (s === 0 || s === 4) {
      tone(bgmOut, midi(root - 12), t, stepLen * 3.5, song.bass, 0.35);
    }
    // 화음 (마디 첫 박)
    if (s === 0) {
      bar.tones.forEach(function (n) {
        if (song.pad) tone(bgmOut, midi(n), t, stepLen * 8, "sine", 0.06, null, 0.4);
        else tone(bgmOut, midi(n), t, stepLen * 2, "triangle", 0.05);
      });
    }
    // 보스: 북 소리
    if (song.drive && ctx) {
      if (s % 4 === 0) tone(bgmOut, 120, t, 0.12, "sine", 0.5, 45);
      if (s % 4 === 2) noise(bgmOut, t, 0.08, "highpass", 4000, null, 0.15);
    }
    // 멜로디
    var n = bar.steps[s];
    if (n !== null) leadNote(song, midi(n + song.leadOct - 12), t, stepLen);
  }

  function scheduler() {
    if (!ctx || !bgmState.song) return;
    var stepLen = 60 / bgmState.song.bpm / 2;
    while (bgmState.nextTime < ctx.currentTime + 0.2) {
      scheduleStep(bgmState.nextTime);
      bgmState.nextTime += stepLen;
      bgmState.step++;
    }
  }

  function stopBgm() {
    if (bgmState.timer) clearInterval(bgmState.timer);
    bgmState.timer = null;
    bgmState.song = null;
    if (fileAudio) fileAudio.pause();
    fileAudio = null;
  }

  function startBgm(key) {
    stopBgm();
    bgmState.key = key;
    if (key === null || !settings.bgm) return;
    var src = BGM_FILES[key];
    if (src) {
      if (fileFailed[src]) return;
      var a = getFileAudio(src);
      a.volume = BGM_FILE_VOLUME;
      a.currentTime = 0;
      fileAudio = a;
      a.play().catch(function () {});
      return;
    }
    if (key !== "boss") return;
    if (!SONGS[key] || !ensureContext()) return;
    bgmState.song = SONGS[key];
    bgmState.bars = compose(bgmState.song);
    bgmState.step = 0;
    bgmState.nextTime = ctx.currentTime + 0.1;
    bgmState.timer = setInterval(scheduler, 50);
  }

  function bgm(key) {
    if (key === undefined) key = null;
    pendingBgm = key;
    if (!unlocked) return;
    if (key === bgmState.key && (bgmState.song || fileAudio)) return;
    startBgm(key);
  }

  window.FSound = {
    play: play,
    bgm: bgm,
    startTick: startTick,
    stopTick: stopTick,
    // 지금 재생 중인 배경음악 (낚시터 번호, "boss", 없으면 null) — 확인용
    playing: function () {
      return bgmState.song || fileAudio ? bgmState.key : null;
    },
    settings: function () {
      return { sfx: settings.sfx, bgm: settings.bgm };
    },
    setSfx: function (on) {
      settings.sfx = !!on;
      saveSettings();
      if (sfxOut) sfxOut.gain.value = on ? SFX_VOLUME : 0;
    },
    setBgm: function (on) {
      settings.bgm = !!on;
      saveSettings();
      if (on) {
        if (bgmOut) bgmOut.gain.value = BGM_VOLUME;
        if (unlocked) startBgm(pendingBgm === undefined ? null : pendingBgm);
      } else {
        if (bgmOut) bgmOut.gain.value = 0;
        stopBgm();
      }
    },
  };
})();
