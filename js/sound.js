/* 피싱업체 — 사운드 엔진 (효과음 + 배경음악)
 *
 * 파일 없이 Web Audio API로 소리를 직접 합성한다.
 * 게임 코드(js/app.js)에서는 window.FSound 만 사용한다.
 *
 *   FSound.play("cast")        효과음 재생 (이름은 아래 SFX 목록)
 *   FSound.bgm(1 | 2 | 3 | 4 | 5 | 9 | "boss" | null)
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
      // 효과음에 살짝 울림(작은 방). 저음은 빼고 보내서 쿵 소리가 뭉개지지 않게
      var verbHp = ctx.createBiquadFilter();
      verbHp.type = "highpass";
      verbHp.frequency.value = 500;
      var verb = ctx.createConvolver();
      var len = Math.floor(ctx.sampleRate * 0.9);
      var ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var ch = 0; ch < 2; ch++) {
        var d = ir.getChannelData(ch);
        for (var k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3);
      }
      verb.buffer = ir;
      var verbWet = ctx.createGain();
      verbWet.gain.value = 0.22;
      sfxOut.connect(verbHp);
      verbHp.connect(verb);
      verb.connect(verbWet);
      verbWet.connect(master);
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
    if (ctx.state !== "running") {
      try {
        var sb = ctx.createBuffer(1, 1, 22050);
        var ss = ctx.createBufferSource();
        ss.buffer = sb;
        ss.connect(ctx.destination);
        ss.start(0);
      } catch (e) {}
      ctx.resume().then(function () {
        if (unlocked && settings.bgm && pendingBgm !== undefined && pendingBgm !== null && !fileAudio && !bgmState.song) {
          startBgm(pendingBgm);
        }
      }).catch(function () {});
    }
    if (!unlocked) {
      unlocked = true;
      preloadSfx();
      if (pendingBgm !== undefined) startBgm(pendingBgm);
    } else if (settings.bgm && pendingBgm !== undefined && pendingBgm !== null && !fileAudio && !bgmState.song) {
      startBgm(pendingBgm);
    }
  }
  ["pointerdown", "touchstart", "touchend", "click", "keydown"].forEach(function (type) {
    window.addEventListener(type, unlock, { capture: true, passive: true });
  });

  function resumeAudio() {
    if (!unlocked || !ctx) return;
    if (ctx.state !== "running") {
      ctx.resume().then(function () {
        if (settings.bgm && pendingBgm !== undefined && pendingBgm !== null && !fileAudio && !bgmState.song) {
          startBgm(pendingBgm);
        }
      }).catch(function () {});
    } else if (settings.bgm && pendingBgm !== undefined && pendingBgm !== null && !fileAudio && !bgmState.song) {
      startBgm(pendingBgm);
    }
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (ctx && ctx.state === "running") ctx.suspend().catch(function () {});
    } else {
      resumeAudio();
    }
  });
  window.addEventListener("pageshow", resumeAudio);
  window.addEventListener("focus", resumeAudio);
  window.addEventListener("pagehide", function () {
    if (ctx && ctx.state === "running") ctx.suspend().catch(function () {});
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
      else if (type === "chime") chime(out, midi(n), t + i * step, dur, vol);
      else if (type === "pluck") pluck(out, midi(n), t + i * step, dur, vol);
      else tone(out, midi(n), t + i * step, dur, type || "triangle", vol);
    });
  }

  // 부드러운 사각파: 거친 고음을 깎은 레트로 음 (8비트 느낌은 남김)
  function soft(out, freq, t, dur, vol, freqEnd) {
    var f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = Math.min(freq * 3, 9000);
    f.Q.value = 0.5;
    f.connect(out);
    tone(f, freq, t, dur, "square", vol, freqEnd);
  }

  // 유리 풍경·반짝 소리: 비정수 배음이라 맑게 울림
  function chime(out, freq, t, dur, vol) {
    tone(out, freq, t, dur, "sine", vol, null, 0.002);
    tone(out, freq * 2.76, t, dur * 0.45, "sine", vol * 0.3, null, 0.002);
    tone(out, freq * 5.4, t, dur * 0.2, "sine", vol * 0.12, null, 0.002);
  }

  // 퉁기는 소리(마림바): 짧고 동글동글
  function pluck(out, freq, t, dur, vol) {
    tone(out, freq, t, dur, "sine", vol, null, 0.003);
    tone(out, freq * 4, t, dur * 0.15, "sine", vol * 0.25, null, 0.002);
    tone(out, freq * 0.5, t, dur * 0.6, "triangle", vol * 0.25, null, 0.004);
  }

  // 물방울 "똑/퐁": 위로 빠르게 미끄러지는 사인
  function drop(out, freq, t, vol) {
    tone(out, freq, t, 0.09, "sine", vol, freq * 2.3, 0.003);
  }

  // 물거품: 작은 물방울 여러 개를 흩뿌림
  function bubbles(out, t, n, span, lo, hi, vol) {
    for (var i = 0; i < n; i++) {
      var f = lo + Math.random() * (hi - lo);
      drop(out, f, t + Math.random() * span, vol * (0.5 + Math.random() * 0.5));
    }
  }

  // 동전 "찰랑": 높고 금속적인 두 음
  function coin(out, t, vol) {
    chime(out, 1975, t, 0.12, vol);
    chime(out, 2637, t + 0.06, 0.35, vol * 1.1);
  }

  /* ---------------- 효과음 목록 ---------------- */

  var SFX = {
    // 버튼 탭: 귀에 부담 없는 부드러운 우드 톡
    tap: function (o, t) {
      tone(o, 760, t, 0.04, "triangle", 0.14, 480, 0.002);
      noise(o, t, 0.016, "bandpass", 1900, null, 0.045, 2.5);
    },
    // 던지기: 낚싯대 휘익 스윙 + 릴 풀리는 촘촘한 지르르
    cast: function (o, t) {
      tone(o, 220, t, 0.16, "triangle", 0.12, 620, 0.01);
      noise(o, t, 0.32, "bandpass", 750, 3800, 0.36, 2.4);
      noise(o, t + 0.06, 0.28, "bandpass", 3600, 1200, 0.22, 2.5);
      for (var i = 0; i < 8; i++) noise(o, t + 0.11 + i * 0.026, 0.012, "highpass", 3600, null, 0.065 - i * 0.006);
    },
    // 찌 착수: 묵직한 풍덩 바디 + 물방울 흩어짐
    splash: function (o, t) {
      tone(o, 260, t, 0.13, "sine", 0.42, 95, 0.003);
      tone(o, 440, t + 0.015, 0.1, "sine", 0.34, 1080, 0.003);
      noise(o, t, 0.3, "lowpass", 2800, 420, 0.32);
      bubbles(o, t + 0.05, 6, 0.26, 850, 1850, 0.09);
    },
    // 가짜 입질: 찌가 톡
    nibble: function (o, t) {
      drop(o, 560, t, 0.18);
      noise(o, t, 0.055, "lowpass", 1400, 380, 0.075);
    },
    // 입질: 첨벙! + 또렷한 알림 차임
    bite: function (o, t) {
      tone(o, 280, t, 0.15, "sine", 0.48, 920, 0.003);
      noise(o, t, 0.24, "lowpass", 2800, 550, 0.32);
      arp(o, [84, 91], t + 0.05, 0.075, 0.32, 0.24, "chime");
    },
    // 카운트다운: 덜 날카로운 나무 블록 똑딱
    tick: function (o, t) {
      tone(o, 920, t, 0.045, "triangle", 0.13, 760, 0.001);
      noise(o, t, 0.014, "bandpass", 2400, null, 0.04, 3.5);
    },
    // 시간마을 시곗바늘: 째 · 깍 · 다 돌면 댕댕댕
    eraTick: function (o, t) {
      tone(o, 2300, t, 0.035, "sine", 0.16, null, 0.001);
      noise(o, t, 0.012, "bandpass", 3800, null, 0.08, 3);
    },
    eraTock: function (o, t) {
      tone(o, 1750, t, 0.04, "sine", 0.16, null, 0.001);
      noise(o, t, 0.012, "bandpass", 3000, null, 0.08, 3);
    },
    eraDong: function (o, t) {
      /* 시계탑 종: 댕, 댕, 댕 (0.6초 간격, 마지막은 길게 울림). 살짝 어긋난 배음 짝이 웅웅 울림을 만듦.
         폰 스피커는 300Hz 아래가 거의 안 나서 523~2100Hz 배음을 크게 (2027-01-02) */
      [1.5, 1.5, 2.8].forEach(function (d, i) {
        var s = t + i * 0.6;
        [[0.5, 0.14, 1], [1, 0.2, 0.9], [1.2, 0.1, 0.7], [2, 0.34, 0.8], [2.008, 0.16, 0.8], [2.4, 0.16, 0.6], [3, 0.16, 0.5], [4, 0.24, 0.45], [4.016, 0.1, 0.45], [5.4, 0.1, 0.25], [8.1, 0.06, 0.12]].forEach(function (p) {
          tone(o, 261.6 * p[0], s, d * p[2], "sine", p[1] * 0.95, null, 0.004);
        });
        noise(o, s, 0.03, "bandpass", 2600, null, 0.22, 1.5);
      });
    },
    tickLast: function (o, t) {
      tone(o, 1240, t, 0.065, "triangle", 0.18, 1060, 0.001);
      noise(o, t, 0.018, "bandpass", 2900, null, 0.06, 3.5);
    },
    // 당기기 시작: 릴 감는 탄력적인 다르륵
    reel: function (o, t) {
      for (var i = 0; i < 10; i++) {
        noise(o, t + i * 0.025, 0.016, "bandpass", 2100 + i * 140, null, 0.28, 3.2);
      }
      tone(o, 240, t, 0.26, "triangle", 0.12, 540);
    },
    // 판정: PERFECT는 타격감 있는 어택 + 상행 차임
    perfect: function (o, t) {
      pluck(o, midi(84), t, 0.16, 0.22);
      arp(o, [79, 84, 88, 91, 96], t, 0.04, 0.48, 0.21, "chime");
      noise(o, t + 0.16, 0.34, "highpass", 6800, null, 0.055);
    },
    good: function (o, t) {
      arp(o, [79, 84], t, 0.065, 0.28, 0.22, "pluck");
    },
    miss: function (o, t) {
      arp(o, [64, 59], t, 0.095, 0.22, 0.22, "pluck");
      tone(o, 190, t + 0.09, 0.24, "triangle", 0.11, 110);
    },
    // 물고기가 도망감: 첨벙 + 내려가는 음
    escape: function (o, t) {
      noise(o, t, 0.3, "lowpass", 2200, 400, 0.28);
      bubbles(o, t + 0.05, 4, 0.2, 700, 1400, 0.07);
      arp(o, [67, 63, 60], t + 0.12, 0.13, 0.3, 0.18, "pluck");
    },
    // 낚시 성공 (등급별)
    catch: function (o, t) {
      tone(o, 380, t, 0.1, "sine", 0.3, 950, 0.003);
      noise(o, t, 0.2, "lowpass", 2500, 500, 0.18);
      arp(o, [72, 76, 79, 84], t + 0.08, 0.065, 0.35, 0.2, "pluck");
    },
    catchRare: function (o, t) {
      tone(o, 380, t, 0.1, "sine", 0.32, 960, 0.003);
      noise(o, t, 0.22, "lowpass", 2600, 500, 0.2);
      arp(o, [72, 76, 79, 84, 88, 91], t + 0.07, 0.055, 0.52, 0.2, "chime");
      noise(o, t + 0.38, 0.5, "highpass", 7200, null, 0.055);
    },
    catchLegend: function (o, t) {
      tone(o, 140, t, 0.18, "sine", 0.36, 75, 0.003);
      tone(o, 380, t, 0.12, "sine", 0.32, 980, 0.003);
      noise(o, t, 0.28, "lowpass", 2800, 480, 0.22);
      arp(o, [67, 72, 76, 79], t + 0.07, 0.07, 0.32, 0.18, "pluck");
      [60, 72, 76, 79, 84].forEach(function (n) {
        tone(o, midi(n), t + 0.4, 1.15, "triangle", 0.085, null, 0.03);
        tone(o, midi(n) * 1.004, t + 0.4, 1.15, "sine", 0.055, null, 0.03);
      });
      arp(o, [88, 91, 96, 100, 103, 108], t + 0.45, 0.05, 0.65, 0.085, "chime");
      noise(o, t + 0.48, 0.65, "highpass", 7500, null, 0.05);
    },
    // 잡동사니: 띠요옹
    junk: function (o, t) {
      tone(o, 240, t, 0.14, "triangle", 0.3, 420);
      tone(o, 420, t + 0.13, 0.32, "triangle", 0.26, 170);
    },
    // 보물상자: 덜컥 + 반짝
    chest: function (o, t) {
      tone(o, 160, t, 0.1, "sine", 0.35, 90);
      noise(o, t, 0.06, "bandpass", 1200, null, 0.15, 2);
      arp(o, [79, 83, 86, 91, 95], t + 0.1, 0.06, 0.5, 0.16, "chime");
    },
    // 판매: 동전 찰랑찰랑
    coins: function (o, t) {
      for (var i = 0; i < 4; i++) coin(o, t + i * 0.075, 0.13 - i * 0.016);
    },
    // 구매: 띵동
    buy: function (o, t) {
      coin(o, t, 0.1);
      arp(o, [84, 91], t + 0.1, 0.1, 0.35, 0.16, "pluck");
    },
    // 퀘스트 보상
    reward: function (o, t) {
      arp(o, [76, 79, 84], t, 0.08, 0.4, 0.2, "pluck");
      coin(o, t + 0.25, 0.08);
    },
    // 레벨업: 올라가는 마림바 + 화음 반짝
    levelup: function (o, t) {
      arp(o, [60, 64, 67, 72, 76, 79], t, 0.06, 0.3, 0.18, "pluck");
      [72, 76, 79, 84].forEach(function (n) {
        bell(o, midi(n), t + 0.4, 0.9, 0.08);
      });
      arp(o, [96, 100, 103], t + 0.45, 0.07, 0.5, 0.06, "chime");
    },
    // 보스 등장: 물속 우르릉 + 첨벙 솟구침 + 물보라
    bossAppear: function (o, t) {
      noise(o, t, 0.9, "lowpass", 250, 90, 0.55);
      tone(o, 70, t, 0.9, "sine", 0.35, 45);
      tone(o, 180, t + 0.55, 0.22, "sine", 0.45, 600, 0.004);
      noise(o, t + 0.55, 0.6, "lowpass", 4000, 500, 0.4);
      bubbles(o, t + 0.65, 8, 0.45, 700, 1700, 0.08);
      soft(o, midi(52), t + 0.75, 0.35, 0.08);
      soft(o, midi(51), t + 0.95, 0.5, 0.08);
    },
    // 보스 명중: 묵직한 타격 펀치 + 물 튐
    bossHit: function (o, t) {
      tone(o, 180, t, 0.17, "sine", 0.62, 50);
      tone(o, 95, t, 0.12, "triangle", 0.32, 42);
      noise(o, t, 0.12, "bandpass", 1500, 480, 0.34, 1.4);
      bubbles(o, t + 0.04, 4, 0.14, 800, 1600, 0.07);
    },
    bossCritical: function (o, t) {
      tone(o, 210, t, 0.24, "sine", 0.7, 42);
      tone(o, 110, t, 0.16, "triangle", 0.38, 40);
      noise(o, t, 0.18, "bandpass", 1900, 480, 0.42, 1.2);
      arp(o, [88, 95, 100], t + 0.04, 0.05, 0.38, 0.16, "chime");
    },
    // 보스 처치: 쿵 + 팡파레
    bossDefeat: function (o, t) {
      tone(o, 140, t, 0.3, "sine", 0.55, 40);
      noise(o, t, 0.5, "lowpass", 3500, 400, 0.3);
      arp(o, [67, 67, 67, 72], t + 0.25, 0.12, 0.22, 0.14, "pluck");
      [72, 76, 79].forEach(function (n) {
        soft(o, midi(n), t + 0.75, 1.0, 0.05);
        bell(o, midi(n + 12), t + 0.75, 1.1, 0.07);
      });
      arp(o, [96, 100, 103, 108], t + 0.8, 0.07, 0.6, 0.06, "chime");
    },
  };

  var SFX_FILES = {
    tap: "assets/sfx/tap.mp3",
    cast: "assets/sfx/cast.mp3",
    splash: "assets/sfx/splash.mp3?v=2",
    bite: "assets/sfx/bite.mp3",
    reel: "assets/sfx/reel.mp3",
    perfect: "assets/sfx/perfect.mp3",
    good: "assets/sfx/good.mp3",
    miss: "assets/sfx/miss.mp3",
    catch: "assets/sfx/catch.mp3",
    catchRare: "assets/sfx/catchRare.mp3",
    catchLegend: "assets/sfx/catchLegend.mp3",
    coins: "assets/sfx/coins.mp3",
    bossHit: "assets/sfx/bossHit.mp3?v=2",
    bossCritical: "assets/sfx/bossCritical.mp3?v=2",
    bossDefeat: "assets/sfx/bossDefeat.mp3",
  };
  var sfxBuffers = {};
  var sfxPreloaded = false;
  function preloadSfx() {
    if (sfxPreloaded || !ensureContext()) return;
    sfxPreloaded = true;
    Object.keys(SFX_FILES).forEach(function (k) {
      fetch(SFX_FILES[k])
        .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
        .then(function (ab) { return ab ? ctx.decodeAudioData(ab) : null; })
        .then(function (buf) { if (buf) sfxBuffers[k] = buf; })
        .catch(function () {});
    });
  }

  function play(name) {
    if (!settings.sfx || !unlocked) return;
    if (!ensureContext()) return;
    preloadSfx();
    var buf = sfxBuffers[name];
    if (buf) {
      try {
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(sfxOut);
        src.start(0);
        return;
      } catch (e) {}
    }
    var fn = SFX[name];
    if (!fn) return;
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
    // 재용마을: 계곡·강 — 경쾌한 기타 느낌
    2: {
      bpm: 112,
      chords: [[67, "maj"], [62, "maj"], [64, "min"], [60, "maj"], [67, "maj"], [62, "maj"], [60, "maj"], [62, "sus"]],
      lead: "pluck",
      leadOct: 12,
      bass: "triangle",
      seed: 23,
      density: 0.75,
    },
    // 하영마을: 신비로운 밤바다 — 느리고 몽환적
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
    // 파일 이름 = 마을 번호 (village-N). 2026-12-19 Suno 새 버전으로 교체. 이름이 그대로인 곡은 ?v= 를 올려 예전 캐시를 피한다
    title: "assets/bgm/title.mp3?v=4", // 시작 음악: 로그인·회원가입·캐릭터 만들기 (Suno: The Music Box Waltz)
    1: "assets/bgm/village-1.mp3?v=4", // 초보마을 (Sunlit Harbor Morning)
    2: "assets/bgm/village-2.mp3?v=2", // 재용마을 (Sunlit Valley Stream)
    3: "assets/bgm/village-3.mp3?v=2", // 하영마을
    4: "assets/bgm/village-4.mp3?v=2", // 예리마을 (Sunlit Lagoon)
    5: "assets/bgm/village-5.mp3?v=2", // 우주마을 (Sleek Minor Motion)
    6: "assets/bgm/village-6.mp3?v=2", // 유령마을 (Spooky Town Loop)
    7: "assets/bgm/village-7.mp3?v=2", // 토이마을 (Neon Toy Factory)
    8: "assets/bgm/village-8.mp3?v=2", // 요리마을 (Hyper-Bright Groove)
    9: "assets/bgm/village-9.mp3?v=4", // 보석마을 (Suno: Treasure Cave Sparkle, 2026-12-21)
    10: "assets/bgm/village-10.mp3?v=2", // 지옥마을 (Suno: Haunted Arcade, 2026-12-21)
    11: "assets/bgm/village-11.mp3?v=2", // 천국마을 (Suno: Stardust Sky-Village, 2026-12-24, 마스터 미리보기)
    12: "assets/bgm/village-12.mp3?v=2", // 시간마을 (Suno: Clockwork Town, 2026-12-26, 마스터 미리보기)
    // 이벤트 마을 (2026-12-21 번호 분리): 91 산타마을 (Sleigh Bells and Bouncy Toys) · 92 새해마을
    91: "assets/bgm/santa.mp3?v=2",
    92: "assets/bgm/newyear.mp3?v=2",
    aquarium: "assets/bgm/aquarium.mp3?v=5", // 수족관 하우스 (Whispers of Twilight 재연주 Cover, 2분 20초)
    boss: "assets/bgm/boss.mp3?v=4", // 보스전 (Suno "Golden Snail Showdown" 하이라이트 25초)
  };
  var BGM_FILE_VOLUME = 0.55;
  var fileAudio = null; // 지금 트는 곡 (Web Audio. iOS 잠금화면 미디어 위젯 미표시)
  var fileFailed = {};
  var bgmBuffers = {};
  var bgmLoadToken = 0;
  var bgmLoading = {};
  var bgmFileGain = null;
  /* 곡을 통째로 풀지 않고 약 10초씩 풀어 이어 붙인다 (2026-12-26).
     3분짜리 곡을 한 번에 풀면 60MB 넘게 쓰고, 보스전이 끝날 때마다 다시 풀어서 아이폰에서 버벅일 수 있음.
     mp3 를 프레임 단위로 잘라 앞뒤를 조금 겹쳐 풀고, 겹친 곳에서 12ms 동안 부드럽게 넘긴다. */
  var SEG_SEC = 10, SEG_XF = 0.012;
  function mp3Track(ab) {
    var b = new Uint8Array(ab), p = 0, off = [], sr = 0, spf = 0, skip = 0, trim = 0;
    if (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) p = 10 + ((b[6] << 21) | (b[7] << 14) | (b[8] << 7) | b[9]);
    while (p + 4 <= b.length) {
      if (b[p] !== 0xff || (b[p + 1] & 0xe6) !== 0xe2) { if (off.length && b.length - p < 4096) break; p++; continue; }
      var v1 = ((b[p + 1] >> 3) & 3) === 3, bi = b[p + 2] >> 4, si = (b[p + 2] >> 2) & 3;
      if (!bi || bi === 15 || si === 3) { p++; continue; }
      var br = (v1 ? [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320] : [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160])[bi] * 1000,
        rate = [44100, 48000, 32000][si] / (v1 ? 1 : ((b[p + 1] >> 3) & 3) === 2 ? 2 : 4),
        n = v1 ? 1152 : 576, size = Math.floor((n / 8) * br / rate) + ((b[p + 2] >> 1) & 1);
      if (p + size > b.length) break;
      if (!off.length && !sr) {
        sr = rate;
        spf = n;
        var x = p + 4 + (v1 ? (b[p + 3] >> 6 === 3 ? 17 : 32) : b[p + 3] >> 6 === 3 ? 9 : 17), tag = String.fromCharCode(b[x], b[x + 1], b[x + 2], b[x + 3]);
        if (tag === "Info" || tag === "Xing") {
          // 곡 앞뒤에 붙은 빈 부분 길이(LAME). 빼고 이어야 반복할 때 틈이 없다
          var d = (b[x + 141] << 4) | (b[x + 142] >> 4), e = ((b[x + 142] & 15) << 8) | b[x + 143];
          if (b[x + 120] === 0x4c) ((skip = (d + 529) / sr), (trim = (d + e) / sr));
          p += size;
          continue;
        }
      }
      off.push(p);
      p += size;
    }
    if (off.length < 20) return null;
    off.push(p);
    var len = ((off.length - 1) * spf) / sr - trim;
    return { ab: ab, off: off, fs: spf / sr, skip: skip, len: len, segs: Math.max(1, Math.round(len / SEG_SEC)) };
  }
  function mp3Seg(c, T, i) {
    var d = T.len / T.segs, t0 = T.skip + i * d, last = T.off.length - 1,
      f0 = Math.floor(Math.max(0, Math.floor(t0 / T.fs) - 8) / 49) * 49 /* 49프레임마다 44.1kHz 와 48kHz 샘플 자리가 딱 맞음 */, f1 = Math.min(last, Math.ceil((t0 + d + SEG_XF) / T.fs) + 4);
    return c.decodeAudioData(T.ab.slice(T.off[f0], T.off[f1])).then(function (buf) {
      // 풀 때 앞을 조금 잘라 내는 브라우저가 있어, 모자란 길이만큼 당겨 맞춘다
      // 샘플 자리에 맞춰야 고음이 안 깎인다 (자리가 어긋나면 브라우저가 두 샘플을 섞음)
      var r = c.sampleRate, a = Math.round(t0 * r) / r, z = Math.round((t0 + d) * r) / r;
      return { buf: buf, at: Math.max(0, Math.round((a - f0 * T.fs + Math.min(0, buf.duration - (f1 - f0) * T.fs)) * r) / r), dur: z - a };
    });
  }
  function putSeg(c, out, s, when, fadeIn) {
    var n = c.createBufferSource(), g = c.createGain();
    n.buffer = s.buf;
    n.connect(g);
    g.connect(out);
    if (fadeIn) (g.gain.setValueAtTime(0, when), g.gain.linearRampToValueAtTime(1, when + SEG_XF));
    g.gain.setValueAtTime(1, when + s.dur);
    g.gain.linearRampToValueAtTime(0, when + s.dur + SEG_XF);
    n.start(when, s.at, s.dur + SEG_XF);
    n.onended = function () { try { n.disconnect(); g.disconnect(); n.buffer = null; } catch (e) {} };
    return n;
  }
  function playTrack(T) {
    var on = true, nodes = [], i = 0, next = 0, busy = false, timer = null;
    function more() {
      if (!on || busy || (next && next - ctx.currentTime > 5)) return;
      busy = true;
      var k = i;
      mp3Seg(ctx, T, k).then(function (s) {
        busy = false;
        if (!on) return;
        var late = !next || next < ctx.currentTime + 0.02;
        if (late) next = Math.round((ctx.currentTime + 0.05) * ctx.sampleRate) / ctx.sampleRate;
        nodes = nodes.slice(-1).concat(putSeg(ctx, bgmFileGain, s, next, k > 0 || late));
        next += s.dur;
        i = (k + 1) % T.segs;
      }).catch(function () { busy = false; });
    }
    more();
    timer = setInterval(more, 500);
    return {
      stop: function () { on = false; clearInterval(timer); nodes.forEach(function (n) { try { n.stop(); } catch (e) {} }); },
      disconnect: function () { nodes.forEach(function (n) { n.disconnect(); }); nodes = []; },
    };
  }
  function playBgmBuffer(buf) {
    if (!ensureContext() || !settings.bgm) return;
    if (!bgmFileGain) {
      bgmFileGain = ctx.createGain();
      bgmFileGain.gain.value = BGM_FILE_VOLUME;
      bgmFileGain.connect(ctx.destination);
    }
    if (buf.off) {
      fileAudio = playTrack(buf);
      return;
    }
    var srcNode = ctx.createBufferSource();
    srcNode.buffer = buf;
    srcNode.loop = true;
    srcNode.connect(bgmFileGain);
    srcNode.start(0);
    fileAudio = srcNode;
  }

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
    bgmLoadToken++;
    if (bgmState.timer) clearInterval(bgmState.timer);
    bgmState.timer = null;
    bgmState.song = null;
    if (fileAudio) {
      try { fileAudio.stop(); } catch (e) {}
      try { fileAudio.disconnect(); } catch (e) {}
    }
    fileAudio = null;
  }

  // 음악은 화면 그림이 다 뜬 뒤에 받는다: 처음 켤 때 음악과 그림을 같이 받아 버벅이던 것 (2026-12-26).
  // 화면 그림이 0.4초 동안 모두 떠 있으면 시작, 늦어도 4초 뒤에는 시작. 보스전 곡은 바로 받는다
  function afterScreen(key) {
    if (key === "boss") return Promise.resolve();
    return new Promise(function (ok) {
      var t0 = Date.now(), calm = 0;
      (function look() {
        var busy = document.readyState !== "complete" || [].some.call(document.images, function (im) {
          return !im.complete && im.loading !== "lazy" && im.offsetWidth > 0;
        });
        calm = busy ? 0 : calm + 1;
        if (calm > 2 || Date.now() - t0 > 4000) ok();
        else setTimeout(look, 200);
      })();
    });
  }

  function startBgm(key) {
    stopBgm();
    bgmState.key = key;
    if (key === null || !settings.bgm) return;
    var src = BGM_FILES[key];
    if (src) {
      // 받기 실패한 곡은 15초 뒤 다시 시도(잠깐 끊긴 것 때문에 계속 무음이 되지 않게)
      if ((fileFailed[src] && Date.now() - fileFailed[src] < 15000) || !ensureContext()) return;
      if (bgmBuffers[src]) {
        playBgmBuffer(bgmBuffers[src]);
        return;
      }
      // 이미 받는 중이면 다시 받지 않고 그 결과를 기다린다(받는 동안 화면을 눌러도 중복 다운로드 없음)
      if (!bgmLoading[src]) {
        bgmLoading[src] = afterScreen(key)
          .then(function () {
            // 기다리는 사이 다른 곡으로 바뀌었으면 받지 않는다
            if (bgmState.key !== key || !settings.bgm) { var e = new Error("skip"); e.skip = true; throw e; }
            return fetch(src);
          })
          .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
          .then(function (ab) { return ab ? mp3Track(ab) || ctx.decodeAudioData(ab) : null; })
          .then(function (buf) {
            delete bgmLoading[src];
            if (!buf) { fileFailed[src] = Date.now(); return null; }
            delete fileFailed[src];
            // 풀지 않은 파일(곡당 1~4MB)만 들고 있는다. 보스전이 끝나면 다시 받지 않게 직전 곡 하나와 보스곡도 남김
            var keep = Object.keys(bgmBuffers).filter(function (k) { return k !== BGM_FILES.boss; });
            keep.slice(0, -1).forEach(function (k) { delete bgmBuffers[k]; });
            bgmBuffers[src] = buf;
            return buf;
          })
          .catch(function (e) {
            delete bgmLoading[src];
            if (!(e && e.skip)) fileFailed[src] = Date.now();
            // 건너뛴 사이 다시 이 곡으로 돌아왔으면 새로 받는다
            else if (bgmState.key === key && !fileAudio && settings.bgm) startBgm(key);
            return null;
          });
      }
      bgmLoading[src].then(function (buf) {
        if (buf && bgmState.key === key && !fileAudio && settings.bgm) playBgmBuffer(buf);
      });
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
