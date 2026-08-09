let ctx;
let master;

function getCtx() {
  if (!ctx) {
    const AudioContextClass = window.AudioContext || window['webkitAudioContext'];
    ctx = new AudioContextClass();
    master = ctx.createGain();
    master.gain.value = 0.55;
    const softener = ctx.createBiquadFilter();
    softener.type = 'lowpass';
    softener.frequency.value = 3200;
    master.connect(softener);
    softener.connect(ctx.destination);
  }
  return ctx;
}

function getMasterInput() {
  getCtx();
  return master;
}

export function unlockAudio() {
  const c = getCtx();
  if (c.state === 'suspended') c.resume();
}

export function playChime() {
  const c = getCtx();
  if (c.state !== 'running') return;
  const now = c.currentTime;
  const base = 640 + Math.random() * 320;

  const gain = c.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.02, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 2);
  gain.connect(getMasterInput());

  [1, 2.01, 3.98].forEach((mult, i) => {
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base * mult, now);
    const oscGain = c.createGain();
    oscGain.gain.value = i === 0 ? 1 : 0.18;
    osc.connect(oscGain);
    oscGain.connect(gain);
    osc.start(now);
    osc.stop(now + 2.1);
  });
}

export function playWhoosh(intensity = 0.5) {
  const c = getCtx();
  if (c.state !== 'running') return;
  const now = c.currentTime;
  const duration = 1.1;
  const bufferSize = Math.floor(c.sampleRate * duration);
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

  const noise = c.createBufferSource();
  noise.buffer = buffer;

  const filter = c.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 0.5;
  filter.frequency.setValueAtTime(350, now);
  filter.frequency.linearRampToValueAtTime(1200, now + duration * 0.45);
  filter.frequency.linearRampToValueAtTime(220, now + duration);

  const gain = c.createGain();
  const peak = Math.min(0.06, 0.02 + intensity * 0.04);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(peak, now + duration * 0.3);
  gain.gain.linearRampToValueAtTime(0, now + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(getMasterInput());
  noise.start(now);
  noise.stop(now + duration);
}
