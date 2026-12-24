// Generative late-night lo-fi / neo-soul track, synthesised live with Web Audio (no audio files).
// Electric-piano chords, soft bass, brushed swing drums, vinyl crackle and sparse melody.
export function soundtrack() {
  let C = null, master, bus, lp, rev, crackle, timer = 0, next = 0, step = 0, on = false, warmth = 0;
  const BPM = 76, S16 = 60 / BPM / 4, SWING = .18;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  // Dm9 · G13 · Cmaj9 · A7(b13): a warm ii–V–I with a turnaround
  const CH = [[50, 53, 57, 60, 64], [43, 53, 57, 59, 64], [48, 52, 55, 59, 62], [45, 55, 61, 65, 67]];
  const BASS = [[38, 0, 45, 0], [31, 0, 38, 43], [36, 0, 43, 0], [33, 0, 40, 37]];
  const MEL = [69, 72, 74, 76, 79, 81, 84];

  function impulse(sec, decay) { const n = C.sampleRate * sec, b = C.createBuffer(2, n, C.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay) } return b }
  function init() {
    C = new (window.AudioContext || window.webkitAudioContext)();
    master = C.createGain(); master.gain.value = 0;
    const comp = C.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 3.5; comp.attack.value = .01;
    master.connect(comp); comp.connect(C.destination);
    rev = C.createConvolver(); rev.buffer = impulse(3.2, 2.6); const rg = C.createGain(); rg.gain.value = .28; rev.connect(rg); rg.connect(master);
    lp = C.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; lp.Q.value = .5;
    bus = C.createGain(); bus.gain.value = .9; bus.connect(lp); lp.connect(master); lp.connect(rev);
    // vinyl crackle: sparse filtered clicks over a faint hiss
    const n = C.sampleRate * 3, nb = C.createBuffer(1, n, C.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * .004 + (Math.random() < .00025 ? (Math.random() * 2 - 1) * .35 : 0);
    crackle = C.createBufferSource(); crackle.buffer = nb; crackle.loop = true;
    const hp = C.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1200; const cg = C.createGain(); cg.gain.value = .09;
    crackle.connect(hp); hp.connect(cg); cg.connect(master); crackle.start();
  }
  const env = (g, t, a, peak, d, sus, rel, len) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(.0001, peak * sus), t + a + d); g.gain.setValueAtTime(Math.max(.0001, peak * sus), t + len); g.gain.exponentialRampToValueAtTime(.0001, t + len + rel) };
  // electric piano: 2-operator FM tine with a soft bell attack
  function ep(m, t, len, v) {
    const f = mtof(m), car = C.createOscillator(), mod = C.createOscillator(), mg = C.createGain(), g = C.createGain(), pan = C.createStereoPanner ? C.createStereoPanner() : null;
    car.frequency.value = f; mod.frequency.value = f * 14; mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * .05, t + .35);
    const body = C.createOscillator(), bg = C.createGain(); body.frequency.value = f; body.type = 'sine'; mod.connect(mg); mg.connect(car.frequency);
    env(g, t, .006, v, .9, .35, .6, len); bg.gain.value = .5; body.connect(bg); bg.connect(g); car.connect(g);
    if (pan) { pan.pan.value = (m % 7 - 3) / 8; g.connect(pan); pan.connect(bus) } else g.connect(bus);
    [car, mod, body].forEach(o => { o.start(t); o.stop(t + len + .7) });
  }
  function bass(m, t, len) { const o = C.createOscillator(), g = C.createGain(), f = C.createBiquadFilter(); o.type = 'triangle'; o.frequency.value = mtof(m); f.type = 'lowpass'; f.frequency.value = 420; env(g, t, .01, .2, .25, .55, .15, len); o.connect(f); f.connect(g); g.connect(lp); o.start(t); o.stop(t + len + .2) }
  function kick(t) { const o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); env(g, t, .002, .38, .18, .01, .05, .2); o.connect(g); g.connect(master); o.start(t); o.stop(t + .3) }
  function noise(t, len, freq, v, type = 'highpass') { const s = C.createBufferSource(), b = C.createBuffer(1, C.sampleRate * len, C.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; s.buffer = b; const f = C.createBiquadFilter(); f.type = type; f.frequency.value = freq; const g = C.createGain(); env(g, t, .002, v, len * .6, .01, .02, len * .7); s.connect(f); f.connect(g); g.connect(master); g.connect(rev); s.start(t) }
  function schedule(t) {
    const bar = Math.floor(step / 16) % 4, s = step % 16, swing = (s % 2) ? S16 * SWING : 0, tt = t + swing;
    if (s === 0) CH[bar].forEach((m, i) => ep(m + 12 * (i ? 0 : 0), tt + i * .012, S16 * 13, i ? .05 : .04));
    if (s === 10 && Math.random() < .55) CH[bar].slice(1).forEach((m, i) => ep(m, tt + i * .01, S16 * 4, .035));
    const bn = BASS[bar][s / 4]; if (s % 4 === 0 && bn) bass(bn, tt, S16 * 3.2);
    if (s === 0 || s === 7 || (s === 10 && Math.random() < .4)) kick(tt);
    if (s === 4 || s === 12) noise(tt, .22, 1800, .09, 'bandpass');
    if (s % 2 === 0) noise(tt, .05, 7000, s % 4 ? .014 : .024);
    if (Math.random() < .09 && s % 2 === 0) { const m = MEL[Math.floor(Math.random() * MEL.length)]; ep(m, tt, S16 * 3, .03) }
    step++;
  }
  function tick() { while (next < C.currentTime + .25) { schedule(next); next += S16 } }
  function start() {
    if (!C) init(); if (C.state === 'suspended') C.resume(); if (on) return; on = true;
    next = C.currentTime + .08; timer = setInterval(tick, 50);
    master.gain.cancelScheduledValues(C.currentTime); master.gain.setTargetAtTime(.55, C.currentTime, 1.2);
  }
  function stop() { if (!C || !on) return; on = false; master.gain.setTargetAtTime(0, C.currentTime, .35); setTimeout(() => { if (!on) clearInterval(timer) }, 1500) }
  // scroll depth opens the filter a little: the track gets brighter further down the page
  function depth(k) { warmth = k; if (C) lp.frequency.setTargetAtTime(1700 + k * 2600, C.currentTime, .4) }
  // true when the browser already lets this page play audio without a click
  function allowed() { try { if (!C) init(); return C.state === 'running' } catch (e) { return false } }
  return { start, stop, depth, allowed, get on() { return on } };
}
