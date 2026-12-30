/* ===== 片段一 · 温柔微涩的傍晚钢琴/八音盒音乐与微信音效 ===== */
const Ep2Audio = (() => {
  let ctx = null;
  let master, musicGain, lowpass, dryGain, wetGain, reverb, sfxGain;
  let playing = false, timer = null, stopTimer = null;
  let nextTime = 0, step = 0;
  let muted = false;

  const BPM = 72;
  const EIGHTH = 60 / BPM / 2;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

  // 略带克制与淡淡忧郁的傍晚慢板和弦：Fmaj7 - G6 - Em7 - Am9
  const CHORDS = [
    [53, 57, 60, 64], // Fmaj7
    [55, 59, 62, 64], // G6
    [52, 55, 59, 62], // Em7
    [57, 60, 64, 71], // Am9
    [50, 57, 60, 65], // Dm7
    [55, 59, 62, 67], // G
    [48, 55, 59, 64], // Cmaj7
    [48, 55, 60, 64], // C
  ];
  // 轻柔的电钢琴/八音盒式稀疏旋律
  const MEL = {
    0: [76, 3], 3: [74, 1], 4: [72, 4],
    8: [71, 3], 11: [72, 1], 12: [74, 4],
    16: [76, 2], 18: [79, 2], 20: [74, 4],
    24: [72, 6],
    32: [74, 3], 35: [72, 1], 36: [69, 4],
    40: [71, 2], 42: [74, 2], 44: [76, 4],
    48: [74, 3], 51: [72, 1], 52: [71, 4],
    56: [72, 6],
  };
  const LOOP = 64;

  function makeImpulse(seconds, decay) {
    const rate = ctx.sampleRate, len = rate * seconds;
    const buf = ctx.createBuffer(2, len, rate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 1; master.connect(ctx.destination);

    musicGain = ctx.createGain(); musicGain.gain.value = 0;
    lowpass = ctx.createBiquadFilter(); lowpass.type = 'lowpass'; lowpass.frequency.value = 2800; lowpass.Q.value = 0.6;
    dryGain = ctx.createGain(); dryGain.gain.value = 0.78;
    wetGain = ctx.createGain(); wetGain.gain.value = 0.36;
    reverb = ctx.createConvolver(); reverb.buffer = makeImpulse(2.8, 2.5);

    musicGain.connect(lowpass);
    lowpass.connect(dryGain); dryGain.connect(master);
    lowpass.connect(reverb); reverb.connect(wetGain); wetGain.connect(master);

    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.9; sfxGain.connect(master);
  }

  // 柔和电钢琴音色（基频正弦 + 轻柔二倍泛音）
  function pianoNote(dest, freq, start, dur, vol, pan = 0) {
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
    const g = ctx.createGain(), g2 = ctx.createGain();
    o1.type = 'sine'; o2.type = 'triangle';
    o1.frequency.setValueAtTime(freq, start);
    o2.frequency.setValueAtTime(freq * 2, start);
    g2.gain.value = 0.14;

    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(vol, start + 0.012);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.32), start + dur * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.25);

    o1.connect(g); o2.connect(g2); g2.connect(g);
    let out = g;
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); out = p; }
    out.connect(dest);
    o1.start(start); o2.start(start);
    o1.stop(start + dur + 0.3); o2.stop(start + dur + 0.3);
  }

  function scheduleStep(s, t) {
    const bar = Math.floor(s / 8) % 8, beat = s % 8;
    const chord = CHORDS[bar];
    // 轻柔分解和弦
    if (beat === 0 || beat === 2 || beat === 4 || beat === 6) {
      const idx = (beat / 2) % chord.length;
      pianoNote(musicGain, mtof(chord[idx]), t, EIGHTH * 2.2, 0.085, idx % 2 ? 0.2 : -0.2);
    }
    if (beat === 0) {
      pianoNote(musicGain, mtof(chord[0] - 12), t, EIGHTH * 5.5, 0.11, 0);
    }
    // 稀疏高音旋律
    const ev = MEL[s];
    if (ev) {
      pianoNote(musicGain, mtof(ev[0]), t, ev[1] * EIGHTH * 1.05, 0.115, 0.1);
    }
  }

  function scheduler() {
    while (nextTime < ctx.currentTime + 0.15) {
      scheduleStep(step, nextTime);
      nextTime += EIGHTH;
      step = (step + 1) % LOOP;
    }
  }

  function setMode(mode, ramp = 1.4) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const P = {
      warm:      { vol: 0.72, cut: 4400, wet: 0.42 },
      emotional: { vol: 0.84, cut: 5800, wet: 0.52 },
      letter:    { vol: 0.54, cut: 3000, wet: 0.50 },
      calm:      { vol: 0.62, cut: 3200, wet: 0.38 },
      hush:      { vol: 0.18, cut: 900,  wet: 0.45 },
      hollow:    { vol: 0.10, cut: 580,  wet: 0.55 },
      soft:      { vol: 0.28, cut: 2000, wet: 0.45 },
      off:       { vol: 0.0,  cut: 900,  wet: 0.2  },
    }[mode];
    if (!P) return;
    musicGain._target = P.vol;
    musicGain.gain.cancelScheduledValues(t); musicGain.gain.setValueAtTime(musicGain.gain.value, t);
    musicGain.gain.linearRampToValueAtTime(muted ? 0 : P.vol, t + ramp);
    lowpass.frequency.cancelScheduledValues(t); lowpass.frequency.setValueAtTime(Math.max(40, lowpass.frequency.value), t);
    lowpass.frequency.exponentialRampToValueAtTime(P.cut, t + ramp);
    wetGain.gain.cancelScheduledValues(t); wetGain.gain.setValueAtTime(wetGain.gain.value, t);
    wetGain.gain.linearRampToValueAtTime(P.wet, t + ramp);
  }

  function startMusic(mode = 'calm') {
    init();
    if (stopTimer) { clearTimeout(stopTimer); stopTimer = null; }
    if (!playing) {
      playing = true;
      step = 0;
      nextTime = ctx.currentTime + 0.1;
      timer = setInterval(scheduler, 25);
    }
    setMode(mode);
  }

  function stopMusic(fade = 1.5) {
    if (!ctx || !playing) return;
    setMode('off', fade);
    if (stopTimer) clearTimeout(stopTimer);
    stopTimer = setTimeout(() => { clearInterval(timer); playing = false; stopTimer = null; }, fade * 1000 + 100);
  }

  // ---- 音效 ----
  function blip(who) {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const f = who === 'dd' ? 310 : 440;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(f * (1 + Math.random() * 0.05), t);
    g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.04);
  }

  function click() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(760, t); o.frequency.exponentialRampToValueAtTime(1040, t + 0.04);
    g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.055);
  }

  // 轻柔脚步声
  function footsteps(count = 4) {
    if (!ctx || muted) return;
    for (let k = 0; k < count; k++) {
      const t = ctx.currentTime + k * 0.48;
      const len = Math.floor(ctx.sampleRate * 0.06);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
      const s = ctx.createBufferSource(); s.buffer = buf;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420 + (k % 2) * 60; bp.Q.value = 1.4;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.14, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      s.connect(bp); bp.connect(g); g.connect(sfxGain);
      s.start(t);
    }
  }

  // 手机震动 + 微信提示音
  function wxNotify() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    // 轻微震动嗡鸣
    const v = ctx.createOscillator(), vg = ctx.createGain();
    v.type = 'sine'; v.frequency.setValueAtTime(125, t);
    vg.gain.setValueAtTime(0.0001, t);
    vg.gain.linearRampToValueAtTime(0.14, t + 0.02);
    vg.gain.setValueAtTime(0.14, t + 0.14);
    vg.gain.linearRampToValueAtTime(0.0001, t + 0.22);
    v.connect(vg); vg.connect(sfxGain);
    v.start(t); v.stop(t + 0.24);
    // 清脆双音提示
    [988, 1318].forEach((f, idx) => {
      const st = t + 0.16 + idx * 0.095;
      pianoNote(sfxGain, f, st, 0.28, 0.16);
    });
  }

  // 愣住时的低沉心沉一下
  function heartDrop() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(88, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.32);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.38, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.4);
  }

  // 手机打字按键轻响
  function keyTap() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(1400 + Math.random() * 200, t);
    o.frequency.exponentialRampToValueAtTime(520, t + 0.028);
    g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.035);
  }

  // 微信发送轻脆嗖音
  function wxSend() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(580, t); o.frequency.exponentialRampToValueAtTime(1180, t + 0.09);
    g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    o.connect(g); g.connect(sfxGain);
    o.start(t); o.stop(t + 0.13);
  }

  // 轻轻舒一口气（柔和低通气声）
  function sigh() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const dur = 1.05;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(950, t); bp.frequency.exponentialRampToValueAtTime(520, t + dur); bp.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.11, t + 0.18);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); g.connect(sfxGain);
    s.start(t);
  }

  // 拍照快门清脆声
  function shutter() {
    if (!ctx || muted) return;
    [0, 0.055].forEach((offset, idx) => {
      const t = ctx.currentTime + offset;
      const len = Math.floor(ctx.sampleRate * 0.04);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      const s = ctx.createBufferSource(); s.buffer = buf;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = idx ? 2400 : 3800; bp.Q.value = 1.5;
      const g = ctx.createGain(); g.gain.setValueAtTime(idx ? 0.22 : 0.28, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      s.connect(bp); bp.connect(g); g.connect(sfxGain);
      s.start(t);
    });
  }

  // 偏沉静的收到新消息轻响（片段二三条消息用）
  function msgPop() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    pianoNote(sfxGain, 660, t, 0.16, 0.11);
    pianoNote(sfxGain, 523, t + 0.06, 0.22, 0.08);
  }

  // 眼泪涌上眼眶时的温柔高音琴键微光
  function tearShimmer() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    [76, 79, 84, 88].forEach((m, i) => {
      pianoNote(musicGain, mtof(m), t + i * 0.16, 1.8, 0.075, i % 2 ? 0.35 : -0.35);
    });
  }

  // 电脑键盘轻脆敲击声（比手机打字音更偏清脆机械键感）
  function kbTap() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.032);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800 + Math.random() * 650; bp.Q.value = 1.6;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
    s.connect(bp); bp.connect(g); g.connect(sfxGain);
    s.start(t);
  }

  // 展开信纸时的柔和纸张摩擦轻响
  function paperOpen() {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const dur = 0.46;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(1400, t); bp.frequency.exponentialRampToValueAtTime(2600, t + dur); bp.Q.value = 0.85;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.11);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); g.connect(sfxGain);
    s.start(t);
  }

  // 复用的纸纤维颗粒噪声缓冲（模拟棉纸表面细腻纹理）
  let paperNoiseBuf = null;
  function getPaperNoise() {
    if (paperNoiseBuf) return paperNoiseBuf;
    const dur = 1.6;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      // 混合白噪与轻微粉噪，并叠加微弱纸纤维粗糙起伏
      b0 = 0.72 * b0 + 0.28 * w;
      b1 = 0.45 * b1 + 0.55 * w;
      const grain = 0.72 + 0.28 * Math.sin(i * 0.045 + Math.sin(i * 0.009) * 3.0);
      d[i] = (w * 0.45 + b1 * 0.35 + b0 * 0.20) * grain;
    }
    paperNoiseBuf = buf;
    return buf;
  }

  function penStroke(startTime, dur, fStart, fEnd, nibFreq, vol) {
    const buf = getPaperNoise();
    const offset = Math.random() * Math.max(0.1, buf.duration - dur - 0.05);

    // 1. 纸面温润摩擦主体（“沙——”）
    const s1 = ctx.createBufferSource();
    s1.buffer = buf;
    const bp1 = ctx.createBiquadFilter();
    bp1.type = 'bandpass';
    bp1.Q.value = 0.95;
    bp1.frequency.setValueAtTime(fStart, startTime);
    bp1.frequency.exponentialRampToValueAtTime(fEnd, startTime + dur);
    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(vol, startTime + 0.009);
    g1.gain.setValueAtTime(vol * 0.85, startTime + dur * 0.55);
    g1.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    s1.connect(bp1); bp1.connect(g1); g1.connect(sfxGain);
    s1.start(startTime, offset, dur + 0.01);

    // 2. 金属钢笔尖刮过纸纹的清脆高频（“丝沙”）
    const s2 = ctx.createBufferSource();
    s2.buffer = buf;
    const bp2 = ctx.createBiquadFilter();
    bp2.type = 'bandpass';
    bp2.Q.value = 1.65;
    bp2.frequency.setValueAtTime(nibFreq, startTime);
    bp2.frequency.exponentialRampToValueAtTime(nibFreq * 0.82, startTime + dur);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(vol * 0.36, startTime + 0.007);
    g2.gain.exponentialRampToValueAtTime(0.0001, startTime + dur * 0.92);
    s2.connect(bp2); bp2.connect(g2); g2.connect(sfxGain);
    s2.start(startTime, (offset + 0.37) % (buf.duration - dur - 0.05), dur + 0.01);
  }

  // 钢笔在信纸上书写的清晰沙沙声（汉字双笔触连贯沙沙，英文单笔触轻划）
  function penWrite(twoStrokes = true) {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const r = Math.random();
    // 第一笔：落笔运笔（轻柔微小的沙沙声）
    penStroke(t, 0.068, 1450 + r * 350, 2350 + r * 400, 4200 + r * 800, 0.13);
    if (twoStrokes) {
      // 第二笔：收笔折转，与下一字轻柔衔接
      const r2 = Math.random();
      penStroke(t + 0.052, 0.062, 2250 + r2 * 350, 1550 + r2 * 300, 4800 + r2 * 700, 0.10);
    }
  }

  function toggleMute() {
    muted = !muted;
    if (ctx) {
      const t = ctx.currentTime;
      musicGain.gain.cancelScheduledValues(t);
      musicGain.gain.setValueAtTime(musicGain.gain.value, t);
      musicGain.gain.linearRampToValueAtTime(muted ? 0 : (musicGain._target || 0), t + 0.3);
    }
    return muted;
  }

  return { init, startMusic, stopMusic, setMode, blip, click, footsteps, wxNotify, heartDrop, keyTap, kbTap, wxSend, sigh, shutter, msgPop, tearShimmer, paperOpen, penWrite, toggleMute };
})();
