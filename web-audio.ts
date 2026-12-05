const NOTE_INDEX: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
};

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => null);
  }
  return sharedAudioCtx;
}

export function noteToFrequency(note: string): number {
  const match = /^([A-G][#b]?)(\d)$/.exec(note.trim());
  if (!match) return 440;
  const [, pitch, octStr] = match;
  const midi = (Number(octStr) + 1) * 12 + (NOTE_INDEX[pitch] ?? 0);
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function triggerTone(ctx: AudioContext, freq: number, start: number, duration: number, peakGain = 0.18) {
  const oscFundamental = ctx.createOscillator();
  const oscOvertone = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  oscFundamental.type = "triangle";
  oscOvertone.type = "sine";
  oscFundamental.frequency.setValueAtTime(freq, start);
  oscOvertone.frequency.setValueAtTime(freq * 2, start);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(Math.min(4200, freq * 6), start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peakGain, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(peakGain * 0.55, start + Math.min(0.22, duration * 0.45));
  gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

  oscFundamental.connect(filter);
  oscOvertone.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  oscFundamental.start(start);
  oscOvertone.start(start);
  oscFundamental.stop(start + duration + 0.03);
  oscOvertone.stop(start + duration + 0.03);
}

export function playSingleNote(note: string, durationSec = 0.85) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + 0.01;
  triggerTone(ctx, noteToFrequency(note), now, durationSec, 0.22);
}

export function playSequence(notes: string[], tempoBpm = 100) {
  const ctx = getAudioContext();
  if (!ctx || notes.length === 0) return;
  const stepSec = 60 / Math.max(40, tempoBpm);
  const now = ctx.currentTime + 0.02;
  notes.forEach((n, idx) => {
    const start = now + idx * stepSec;
    triggerTone(ctx, noteToFrequency(n), start, stepSec * 0.92, 0.18);
  });
}

export function playChord(notes: string[], durationSec = 1.5) {
  const ctx = getAudioContext();
  if (!ctx || notes.length === 0) return;
  const now = ctx.currentTime + 0.02;
  const gainPerVoice = Math.min(0.14, 0.36 / Math.max(1, notes.length));
  notes.forEach((n) => {
    triggerTone(ctx, noteToFrequency(n), now, durationSec, gainPerVoice);
  });
}
