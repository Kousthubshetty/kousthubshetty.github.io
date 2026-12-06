// A short, quiet "light switch" click, generated with the Web Audio API (no audio file needed).
// Switching to light is a slightly higher, brighter click than switching to dark.

let ctx: AudioContext | null = null;

export function playSwitchSound(toLight: boolean) {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime;
    const volume = 0.05;

    // 1. Mechanical "tick": a very short burst of filtered noise.
    const length = Math.floor(ctx.sampleRate * 0.03);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = toLight ? 3200 : 2400;
    band.Q.value = 0.8;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = volume * 6;
    noise.connect(band).connect(noiseGain).connect(ctx.destination);
    noise.start(now);

    // 2. Body "thock": a quick falling tone underneath.
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(toLight ? 520 : 380, now);
    osc.frequency.exponentialRampToValueAtTime(toLight ? 180 : 120, now + 0.06);
    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(volume * 4, now);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(oscGain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  } catch {
    // Audio is a nice-to-have; ignore browsers that block or lack it.
  }
}
