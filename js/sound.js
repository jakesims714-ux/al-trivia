let _ctx = null;
let _tickInterval = null;

function _ac() {
  if (!_ctx) _ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (_ctx.state === 'suspended') _ctx.resume();
  return _ctx;
}

function _tone(freq, start, dur, type, vol) {
  const ac = _ac();
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.connect(g);
  g.connect(ac.destination);
  osc.type = type || 'sine';
  osc.frequency.value = freq;
  g.gain.setValueAtTime(vol || 0.3, start);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

function startThinking() {
  stopThinking();
  const ac = _ac();
  let beat = 0;
  _tickInterval = setInterval(() => {
    const t = ac.currentTime;
    _tone(beat % 2 === 0 ? 820 : 620, t, 0.04, 'square', 0.13);
    beat++;
  }, 500);
}

function stopThinking() {
  clearInterval(_tickInterval);
  _tickInterval = null;
}

function playDing() {
  stopThinking();
  const ac = _ac();
  const t = ac.currentTime;
  _tone(880,  t,       0.12, 'sine', 0.45);
  _tone(1108, t + 0.1, 0.12, 'sine', 0.45);
  _tone(1318, t + 0.2, 0.5,  'sine', 0.4);
}

function playBuzzer() {
  stopThinking();
  const ac = _ac();
  const t = ac.currentTime;
  _tone(220, t,       0.13, 'sawtooth', 0.35);
  _tone(175, t + 0.13, 0.13, 'sawtooth', 0.3);
  _tone(130, t + 0.26, 0.25, 'sawtooth', 0.25);
}
