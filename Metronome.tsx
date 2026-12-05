import { useCallback, useEffect, useRef, useState } from "react";
import { Play, Square, Minus, Plus, Hand } from "lucide-react";

type MeterSignature = "2/4" | "3/4" | "4/4" | "6/8";

const METER_BEATS: Record<MeterSignature, number> = {
  "2/4": 2,
  "3/4": 3,
  "4/4": 4,
  "6/8": 6,
};

const TEMPO_PRESETS: { label: string; bpm: number; character: string }[] = [
  { label: "Largo", bpm: 48, character: "Amplo e solene" },
  { label: "Adagio", bpm: 66, character: "Lento e expressivo" },
  { label: "Andante", bpm: 84, character: "Passo natural" },
  { label: "Moderato", bpm: 104, character: "Equilibrado" },
  { label: "Allegro", bpm: 128, character: "Vivo e brilhante" },
  { label: "Vivace", bpm: 152, character: "Enérgico" },
  { label: "Presto", bpm: 180, character: "Muito rápido" },
];

function getTempoMarking(bpm: number): string {
  if (bpm < 56) return "Largo / Grave";
  if (bpm < 72) return "Adagio";
  if (bpm < 96) return "Andante";
  if (bpm < 116) return "Moderato";
  if (bpm < 144) return "Allegro";
  if (bpm < 168) return "Vivace";
  return "Presto";
}

export function Metronome() {
  const [bpm, setBpm] = useState(84);
  const [meter, setMeter] = useState<MeterSignature>("4/4");
  const [accentDownbeat, setAccentDownbeat] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentBeat, setCurrentBeat] = useState<number>(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const beatIndexRef = useRef<number>(0);
  const tapTimesRef = useRef<number[]>([]);

  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;
  const meterRef = useRef(meter);
  meterRef.current = meter;
  const accentRef = useRef(accentDownbeat);
  accentRef.current = accentDownbeat;

  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === "suspended") {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const scheduleClick = useCallback((ctx: AudioContext, time: number, beatIdx: number, beatsPerBar: number) => {
    const isDownbeat = beatIdx === 0 && accentRef.current;
    const isSecondaryAccent = beatsPerBar === 6 && beatIdx === 3 && accentRef.current;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = isDownbeat ? "triangle" : "sine";
    osc.frequency.setValueAtTime(isDownbeat ? 1046.5 : isSecondaryAccent ? 830.6 : 698.46, time);

    const peakGain = isDownbeat ? 0.38 : isSecondaryAccent ? 0.25 : 0.18;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peakGain, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.065);

    const delayMs = Math.max(0, (time - ctx.currentTime) * 1000);
    window.setTimeout(() => {
      setCurrentBeat(beatIdx + 1);
    }, delayMs);
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCurrentBeat(0);
      return;
    }

    const ctx = ensureAudioContext();
    if (!ctx) {
      setIsPlaying(false);
      return;
    }

    beatIndexRef.current = 0;
    nextNoteTimeRef.current = ctx.currentTime + 0.04;

    const lookaheadMs = 25;
    const scheduleAheadSec = 0.12;

    timerRef.current = window.setInterval(() => {
      const activeCtx = audioCtxRef.current;
      if (!activeCtx) return;

      while (nextNoteTimeRef.current < activeCtx.currentTime + scheduleAheadSec) {
        const beatsPerBar = METER_BEATS[meterRef.current];
        const beatIdx = beatIndexRef.current % beatsPerBar;
        scheduleClick(activeCtx, nextNoteTimeRef.current, beatIdx, beatsPerBar);

        const secondsPerBeat = 60.0 / bpmRef.current;
        nextNoteTimeRef.current += secondsPerBeat;
        beatIndexRef.current = (beatIdx + 1) % beatsPerBar;
      }
    }, lookaheadMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, ensureAudioContext, scheduleClick]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => undefined);
        audioCtxRef.current = null;
      }
    };
  }, []);

  function updateBpm(next: number) {
    setBpm(Math.max(40, Math.min(220, Math.round(next))));
  }

  function handleTapTempo() {
    const now = performance.now();
    const history = tapTimesRef.current.filter((t) => now - t < 2500);
    history.push(now);
    tapTimesRef.current = history.slice(-6);
    if (history.length >= 2) {
      let sum = 0;
      for (let i = 1; i < history.length; i += 1) {
        sum += history[i] - history[i - 1];
      }
      const avgMs = sum / (history.length - 1);
      if (avgMs > 0) {
        updateBpm(60000 / avgMs);
      }
    }
  }

  const beatsCount = METER_BEATS[meter];

  return (
    <div className="p-6 sm:p-8 rounded-xl bg-ivory border border-wine/20 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-wine/15 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Disciplina Rítmica de Conservatório</p>
          <h3 className="font-serif text-3xl text-obsidian">Metrônomo Acústico de Estudo</h3>
          <p className="text-xs text-obsidian/75 max-w-xl">
            Sintetizado diretamente pelo relógio de áudio de alta precisão da Web Audio API, com acentuação métrica de
            compassos clássicos e marcação italiana de andamento.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
            isPlaying ? "bg-obsidian text-gold hover:bg-wine" : "bg-wine text-gold hover:bg-obsidian"
          }`}
        >
          {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{isPlaying ? "Parar Metrônomo" : "Iniciar Metrônomo"}</span>
        </button>
      </div>

      {/* Visor Principal de Pulso e Compassos */}
      <div className="grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 p-6 rounded-lg bg-obsidian text-ivory border border-gold/30 text-center space-y-2">
          <span className="text-[11px] uppercase tracking-[0.22em] text-gold font-semibold">
            {getTempoMarking(bpm)} · Compasso {meter}
          </span>
          <div className="font-serif text-6xl text-ivory tabular-nums leading-none py-1">
            {bpm} <span className="text-lg font-sans uppercase tracking-widest text-gold/80">BPM</span>
          </div>
          <div className="flex items-center justify-center gap-2 pt-3">
            <button
              type="button"
              onClick={() => updateBpm(bpm - 5)}
              className="px-2.5 py-1 rounded border border-gold/30 text-xs text-gold hover:bg-wine transition-colors"
            >
              -5
            </button>
            <button
              type="button"
              onClick={() => updateBpm(bpm - 1)}
              aria-label="Diminuir 1 BPM"
              className="p-1.5 rounded border border-gold/30 text-gold hover:bg-wine transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleTapTempo}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-gold text-obsidian text-xs font-semibold hover:bg-ivory transition-colors"
            >
              <Hand className="w-3.5 h-3.5" />
              <span>Marcar Pulso</span>
            </button>
            <button
              type="button"
              onClick={() => updateBpm(bpm + 1)}
              aria-label="Aumentar 1 BPM"
              className="p-1.5 rounded border border-gold/30 text-gold hover:bg-wine transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => updateBpm(bpm + 5)}
              className="px-2.5 py-1 rounded border border-gold/30 text-xs text-gold hover:bg-wine transition-colors"
            >
              +5
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          {/* Slider de Andamento */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-obsidian/75">
              <label htmlFor="metronome-bpm-slider" className="font-semibold uppercase tracking-wider">
                Ajuste Contínuo de Pulso (40 – 220 BPM)
              </label>
              <span className="font-mono text-wine tabular-nums">{Math.round((60 / bpm) * 1000)} ms / tempo</span>
            </div>
            <input
              id="metronome-bpm-slider"
              type="range"
              min={40}
              max={220}
              value={bpm}
              onChange={(e) => updateBpm(Number(e.target.value))}
              className="w-full accent-wine cursor-pointer"
            />
          </div>

          {/* Fórmulas de Compasso e Acento */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-wider text-obsidian/65 mr-1 font-semibold">Compasso:</span>
              {(["2/4", "3/4", "4/4", "6/8"] as MeterSignature[]).map((sig) => (
                <button
                  key={sig}
                  type="button"
                  onClick={() => {
                    setMeter(sig);
                    beatIndexRef.current = 0;
                  }}
                  className={`px-3.5 py-1.5 rounded text-xs font-mono font-semibold border transition-colors ${
                    meter === sig
                      ? "bg-wine text-gold border-wine"
                      : "bg-parchment text-obsidian border-wine/20 hover:border-wine"
                  }`}
                >
                  {sig}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-obsidian cursor-pointer">
              <input
                type="checkbox"
                checked={accentDownbeat}
                onChange={(e) => setAccentDownbeat(e.target.checked)}
                className="accent-wine"
              />
              <span>Acentuar 1º tempo do compasso</span>
            </label>
          </div>

          {/* Indicadores Visuais de Tempo */}
          <div className="space-y-1.5">
            <span className="text-[11px] uppercase tracking-wider text-obsidian/65 font-semibold">
              Tempos do Compasso
            </span>
            <div className="grid grid-cols-6 gap-2.5">
              {Array.from({ length: beatsCount }).map((_, idx) => {
                const beatNum = idx + 1;
                const active = currentBeat === beatNum;
                const isFirst = beatNum === 1;
                return (
                  <div
                    key={beatNum}
                    className={`py-3 rounded border text-center font-mono text-sm font-bold transition-colors ${
                      active
                        ? isFirst && accentDownbeat
                          ? "bg-wine text-gold border-obsidian"
                          : "bg-gold text-obsidian border-wine"
                        : "bg-parchment text-obsidian/60 border-wine/20"
                    }`}
                  >
                    {beatNum}
                    {isFirst && accentDownbeat ? " · Forte" : ""}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Presets Clássicos */}
      <div className="pt-4 border-t border-wine/15 space-y-2.5">
        <p className="text-xs uppercase tracking-wider text-obsidian/70 font-semibold">
          Andamentos Italianos de Referência
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {TEMPO_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => updateBpm(preset.bpm)}
              className={`p-3 rounded border text-left transition-colors ${
                Math.abs(bpm - preset.bpm) <= 4
                  ? "bg-wine text-ivory border-wine"
                  : "bg-parchment text-obsidian border-wine/20 hover:border-wine"
              }`}
            >
              <p className={`font-serif text-base ${Math.abs(bpm - preset.bpm) <= 4 ? "text-gold" : "text-obsidian"}`}>
                {preset.label}
              </p>
              <p className="font-mono text-xs tabular-nums opacity-85">{preset.bpm} BPM</p>
              <p className="text-[11px] opacity-75 truncate">{preset.character}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
