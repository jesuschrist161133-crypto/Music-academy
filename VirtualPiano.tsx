import { useCallback, useEffect, useMemo, useState } from "react";
import { Play, Volume2, RotateCcw } from "lucide-react";
import { playChord, playSequence, playSingleNote } from "../lib/web-audio.ts";

const SOLFEGE_MAP: Record<string, string> = {
  C: "Dó",
  D: "Ré",
  E: "Mi",
  F: "Fá",
  G: "Sol",
  A: "Lá",
  B: "Si",
};

const DIATONIC_INDEX: Record<string, number> = {
  C: 0,
  D: 1,
  E: 2,
  F: 3,
  G: 4,
  A: 5,
  B: 6,
};

export function formatPortuguesePitch(note: string): string {
  const match = /^([A-G])([#b]?)(\d)$/.exec(note.trim());
  if (!match) return note;
  const [, letter, accidental, octave] = match;
  const accGlyph = accidental === "#" ? "#" : accidental === "b" ? "♭" : "";
  return `${SOLFEGE_MAP[letter] || letter}${accGlyph}${octave}`;
}

interface ParsedStaffNote {
  raw: string;
  diatonicFromC4: number;
  accidental: "#" | "b" | "";
  isBass: boolean;
}

function parseStaffNote(note: string): ParsedStaffNote | null {
  const match = /^([A-G])([#b]?)(\d)$/.exec(note.trim());
  if (!match) return null;
  const [, letter, acc, octStr] = match;
  const octave = Number(octStr);
  const diatonicFromC4 = (octave - 4) * 7 + (DIATONIC_INDEX[letter] ?? 0);
  return {
    raw: note,
    diatonicFromC4,
    accidental: (acc === "#" || acc === "b" ? acc : "") as "#" | "b" | "",
    isBass: diatonicFromC4 < 0,
  };
}

export function StaffVisualizer({
  notes,
  activeNote = null,
}: {
  notes: string[];
  activeNote?: string | null;
}) {
  const parsedNotes = useMemo(
    () =>
      notes
        .map((n) => parseStaffNote(n))
        .filter((item): item is ParsedStaffNote => item !== null)
        .slice(0, 12),
    [notes]
  );

  // Sistema duplo de piano (Grand Staff):
  // Clave de Sol: linhas nos degraus 2(E4), 4(G4), 6(B4), 8(D5), 10(F5)
  // Clave de Fá: linhas nos degraus -10(G2), -8(B2), -6(D3), -4(F3), -2(A3)
  const STEP_Y = 6; // metade de um espaço entre linhas (espaço completo = 12px)
  const TREBLE_TOP_Y = 34; // degrau 10 (F5)
  const BASS_TOP_Y = 128; // degrau -2 (A3)

  const trebleLineSteps = [10, 8, 6, 4, 2];
  const bassLineSteps = [-2, -4, -6, -8, -10];

  function getStepY(diatonicFromC4: number, isBass: boolean): number {
    if (!isBass) {
      return TREBLE_TOP_Y + (10 - diatonicFromC4) * STEP_Y;
    }
    return BASS_TOP_Y + (-2 - diatonicFromC4) * STEP_Y;
  }

  const width = Math.max(540, 130 + Math.max(1, parsedNotes.length) * 44);
  const height = 212;

  return (
    <div className="w-full overflow-x-auto rounded-lg bg-parchment border border-wine/20 p-3">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[480px] h-auto select-none"
        role="img"
        aria-label="Visualizador de pauta musical em Clave de Sol e Clave de Fá"
      >
        {/* Chave de conexão do sistema de piano */}
        <line x1="22" y1={TREBLE_TOP_Y} x2="22" y2={BASS_TOP_Y + 48} stroke="#17131A" strokeWidth="2.5" />
        <path
          d={`M 20 ${TREBLE_TOP_Y} C 10 ${TREBLE_TOP_Y + 28}, 18 ${TREBLE_TOP_Y + 62}, 8 ${TREBLE_TOP_Y + 71} C 18 ${TREBLE_TOP_Y + 80}, 10 ${BASS_TOP_Y + 20}, 20 ${BASS_TOP_Y + 48}`}
          fill="none"
          stroke="#541F32"
          strokeWidth="1.8"
        />

        {/* Linhas da Clave de Sol */}
        {trebleLineSteps.map((step) => {
          const y = getStepY(step, false);
          return (
            <line
              key={`tr-${step}`}
              x1="22"
              y1={y}
              x2={width - 18}
              y2={y}
              stroke="#17131A"
              strokeOpacity="0.45"
              strokeWidth="1.1"
            />
          );
        })}

        {/* Linhas da Clave de Fá */}
        {bassLineSteps.map((step) => {
          const y = getStepY(step, true);
          return (
            <line
              key={`bs-${step}`}
              x1="22"
              y1={y}
              x2={width - 18}
              y2={y}
              stroke="#17131A"
              strokeOpacity="0.45"
              strokeWidth="1.1"
            />
          );
        })}

        {/* Claves em glifo tipográfico */}
        <text x="32" y={TREBLE_TOP_Y + 42} fontSize="50" fontFamily="serif" fill="#541F32">
          𝄞
        </text>
        <text x="34" y={BASS_TOP_Y + 34} fontSize="42" fontFamily="serif" fill="#541F32">
          𝄢
        </text>

        {/* Barra final dupla */}
        <line x1={width - 24} y1={TREBLE_TOP_Y} x2={width - 24} y2={BASS_TOP_Y + 48} stroke="#17131A" strokeWidth="1" />
        <line x1={width - 18} y1={TREBLE_TOP_Y} x2={width - 18} y2={BASS_TOP_Y + 48} stroke="#17131A" strokeWidth="3" />

        {parsedNotes.length === 0 ? (
          <text x="120" y={TREBLE_TOP_Y + 28} fontSize="13" fill="#541F32" opacity="0.7" fontFamily="sans-serif">
            Toque nas teclas do piano ou escolha uma escala para visualizar as alturas na pauta.
          </text>
        ) : (
          parsedNotes.map((pn, idx) => {
            const x = 104 + idx * 44;
            const y = getStepY(pn.diatonicFromC4, pn.isBass);
            const isHighlighted = activeNote === pn.raw;
            const noteColor = isHighlighted ? "#541F32" : "#17131A";
            const stemUp = pn.isBass ? pn.diatonicFromC4 <= -6 : pn.diatonicFromC4 < 6;

            // Linhas suplementares
            const ledgers: number[] = [];
            if (!pn.isBass) {
              for (let s = 0; s >= pn.diatonicFromC4; s -= 2) {
                if (s <= 0) ledgers.push(s);
              }
              for (let s = 12; s <= pn.diatonicFromC4; s += 2) {
                ledgers.push(s);
              }
            } else {
              for (let s = 0; s <= pn.diatonicFromC4; s += 2) {
                if (s >= 0) ledgers.push(s);
              }
              for (let s = -12; s >= pn.diatonicFromC4; s -= 2) {
                ledgers.push(s);
              }
            }

            return (
              <g key={`${pn.raw}-${idx}`}>
                {ledgers.map((ls) => {
                  const ly = getStepY(ls, pn.isBass);
                  return (
                    <line
                      key={`led-${ls}`}
                      x1={x - 13}
                      y1={ly}
                      x2={x + 13}
                      y2={ly}
                      stroke="#17131A"
                      strokeOpacity="0.65"
                      strokeWidth="1.2"
                    />
                  );
                })}
                {pn.accidental && (
                  <text
                    x={x - 18}
                    y={y + 4}
                    fontSize="15"
                    fontWeight="700"
                    fill="#541F32"
                    fontFamily="serif"
                  >
                    {pn.accidental === "#" ? "♯" : "♭"}
                  </text>
                )}
                <ellipse
                  cx={x}
                  cy={y}
                  rx="7.5"
                  ry="5.4"
                  transform={`rotate(-18 ${x} ${y})`}
                  fill={noteColor}
                  stroke={isHighlighted ? "#E4C78B" : "none"}
                  strokeWidth={isHighlighted ? "2" : "0"}
                />
                <line
                  x1={stemUp ? x + 6.8 : x - 6.8}
                  y1={y}
                  x2={stemUp ? x + 6.8 : x - 6.8}
                  y2={stemUp ? y - 28 : y + 28}
                  stroke={noteColor}
                  strokeWidth="1.5"
                />
                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fill={isHighlighted ? "#541F32" : "#17131A"}
                  fontWeight={isHighlighted ? "700" : "500"}
                >
                  {formatPortuguesePitch(pn.raw)}
                </text>
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
}

interface PianoKeySpec {
  note: string;
  whiteIndex: number; // 0..14 para teclas brancas; para pretas, índice da branca à esquerda
  isBlack: boolean;
  shortcut?: string;
}

const WHITE_KEY_NOTES = [
  "C3", "D3", "E3", "F3", "G3", "A3", "B3",
  "C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5",
];

const BLACK_KEY_SPECS: { note: string; afterWhiteIndex: number; shortcut: string }[] = [
  { note: "C#3", afterWhiteIndex: 0, shortcut: "2" },
  { note: "D#3", afterWhiteIndex: 1, shortcut: "3" },
  { note: "F#3", afterWhiteIndex: 3, shortcut: "5" },
  { note: "G#3", afterWhiteIndex: 4, shortcut: "6" },
  { note: "A#3", afterWhiteIndex: 5, shortcut: "7" },
  { note: "C#4", afterWhiteIndex: 7, shortcut: "S" },
  { note: "D#4", afterWhiteIndex: 8, shortcut: "D" },
  { note: "F#4", afterWhiteIndex: 10, shortcut: "G" },
  { note: "G#4", afterWhiteIndex: 11, shortcut: "H" },
  { note: "A#4", afterWhiteIndex: 12, shortcut: "J" },
];

const WHITE_SHORTCUTS = ["Q", "W", "E", "R", "T", "Y", "U", "Z", "X", "C", "V", "B", "N", "M", "K"];

const KEYBOARD_BINDINGS: Record<string, string> = {
  q: "C3", w: "D3", e: "E3", r: "F3", t: "G3", y: "A3", u: "B3",
  "2": "C#3", "3": "D#3", "5": "F#3", "6": "G#3", "7": "A#3",
  z: "C4", x: "D4", c: "E4", v: "F4", b: "G4", n: "A4", m: "B4", k: "C5",
  s: "C#4", d: "D#4", g: "F#4", h: "G#4", j: "A#4",
};

const PRESET_PATTERNS: { label: string; notes: string[]; kind: "scale" | "chord" }[] = [
  { label: "Dó Maior", notes: ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], kind: "scale" },
  { label: "Lá Menor Harmônica", notes: ["A3", "B3", "C4", "D4", "E4", "F4", "G#4", "A4"], kind: "scale" },
  { label: "Tríade Maior (C)", notes: ["C4", "E4", "G4"], kind: "chord" },
  { label: "Tríade Menor (Am)", notes: ["A3", "C4", "E4"], kind: "chord" },
  { label: "Tríade Diminuta (B°)", notes: ["B3", "D4", "F4"], kind: "chord" },
  { label: "Dominante (G7)", notes: ["G3", "B3", "D4", "F4"], kind: "chord" },
];

export function VirtualPiano({
  initialNotes = ["C4", "E4", "G4"],
  compact = false,
}: {
  initialNotes?: string[];
  compact?: boolean;
}) {
  const [staffNotes, setStaffNotes] = useState<string[]>(initialNotes);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [lastPlayed, setLastPlayed] = useState<string | null>(null);

  useEffect(() => {
    if (initialNotes.length > 0) {
      setStaffNotes(initialNotes);
    }
  }, [initialNotes]);

  const handlePress = useCallback((note: string, appendToStaff = true) => {
    playSingleNote(note, 0.9);
    setActiveNote(note);
    setLastPlayed(note);
    if (appendToStaff) {
      setStaffNotes((prev) => {
        const next = [...prev, note];
        return next.length > 10 ? next.slice(next.length - 10) : next;
      });
    }
    window.setTimeout(() => {
      setActiveNote((curr) => (curr === note ? null : curr));
    }, 260);
  }, []);

  useEffect(() => {
    if (compact) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) {
        return;
      }
      if (e.repeat) return;
      const mapped = KEYBOARD_BINDINGS[e.key.toLowerCase()];
      if (mapped) {
        handlePress(mapped, true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [compact, handlePress]);

  const whiteKeys: PianoKeySpec[] = WHITE_KEY_NOTES.map((note, idx) => ({
    note,
    whiteIndex: idx,
    isBlack: false,
    shortcut: WHITE_SHORTCUTS[idx],
  }));

  const normalizedNotesSet = useMemo(() => new Set(staffNotes), [staffNotes]);

  return (
    <div className="space-y-5">
      <div className="p-5 sm:p-6 rounded-xl bg-ivory border border-wine/20 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-wine font-semibold">
              Instrumento Interativo & Notação em Tempo Real
            </span>
            <h3 className="font-serif text-2xl text-obsidian mt-1">Piano Virtual de Duas Oitavas (Dó3 – Dó5)</h3>
            <p className="text-xs text-obsidian/70 mt-1">
              Clique nas teclas abaixo{compact ? "" : " ou use o teclado do computador"} para ouvir o timbre e
              observar cada altura na pauta musical.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => playSequence(staffNotes, 104)}
              disabled={staffNotes.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider hover:bg-obsidian transition-colors disabled:opacity-40"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Tocar Sequência</span>
            </button>
            <button
              type="button"
              onClick={() => playChord(staffNotes.slice(0, 6))}
              disabled={staffNotes.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors disabled:opacity-40"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Tocar Acorde</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStaffNotes([]);
                setLastPlayed(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-wine/25 text-wine text-xs font-semibold hover:bg-parchment transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Limpar</span>
            </button>
          </div>
        </div>

        {/* Presets Didáticos */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-obsidian/60 mr-1">Modelos Harmônicos:</span>
          {PRESET_PATTERNS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setStaffNotes(preset.notes);
                if (preset.kind === "chord") {
                  playChord(preset.notes);
                } else {
                  playSequence(preset.notes, 118);
                }
              }}
              className="px-3 py-1.5 rounded border border-wine/25 bg-parchment text-xs text-obsidian hover:border-wine hover:text-wine transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Teclado de Piano 2 Oitavas */}
        <div className="overflow-x-auto pb-2">
          <div className="relative min-w-[660px] h-44 bg-obsidian p-2.5 rounded-lg border border-gold/30 select-none">
            {/* Teclas Brancas */}
            <div className="grid grid-cols-15 h-full gap-1">
              {whiteKeys.map((wk) => {
                const active = activeNote === wk.note;
                const inStaff = normalizedNotesSet.has(wk.note);
                return (
                  <button
                    key={wk.note}
                    type="button"
                    onPointerDown={() => handlePress(wk.note, true)}
                    className={`relative h-full rounded-b-md border transition-colors flex flex-col justify-end items-center pb-2 ${
                      active
                        ? "bg-gold border-wine text-obsidian"
                        : inStaff
                          ? "bg-ivory border-wine/50 text-obsidian"
                          : "bg-parchment border-obsidian/20 text-obsidian/80 hover:bg-ivory"
                    }`}
                  >
                    {inStaff && (
                      <span className="w-2 h-2 rounded-full bg-wine mb-1" aria-hidden="true" />
                    )}
                    <span className="text-[10px] font-semibold leading-tight">{formatPortuguesePitch(wk.note)}</span>
                    {!compact && wk.shortcut && (
                      <span className="text-[9px] font-mono text-obsidian/45">{wk.shortcut}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Teclas Pretas */}
            <div className="pointer-events-none absolute inset-x-2.5 top-2.5 h-26">
              {BLACK_KEY_SPECS.map((bk) => {
                const active = activeNote === bk.note;
                const inStaff = normalizedNotesSet.has(bk.note);
                const leftPercent = ((bk.afterWhiteIndex + 0.67) / 15) * 100;
                const widthPercent = (0.64 / 15) * 100;
                return (
                  <button
                    key={bk.note}
                    type="button"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      handlePress(bk.note, true);
                    }}
                    style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                    className={`pointer-events-auto absolute top-0 h-full rounded-b-md border flex flex-col justify-end items-center pb-2 transition-colors ${
                      active
                        ? "bg-wine border-gold text-gold"
                        : inStaff
                          ? "bg-obsidian border-gold text-gold"
                          : "bg-obsidian border-obsidian text-ivory/75 hover:bg-wine/90"
                    }`}
                  >
                    <span className="text-[9px] font-mono leading-tight">{bk.note.replace("3", "").replace("4", "")}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Visualizador de Pauta Musical */}
        <StaffVisualizer notes={staffNotes} activeNote={activeNote} />

        {/* Rodapé de Nota Ativa */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-obsidian/75">
          <p>
            Notas na pauta:{" "}
            <strong className="text-wine">
              {staffNotes.length > 0 ? staffNotes.map(formatPortuguesePitch).join(" · ") : "Nenhuma nota selecionada"}
            </strong>
          </p>
          {lastPlayed && (
            <p className="font-mono text-wine">
              Última altura executada: <strong>{formatPortuguesePitch(lastPlayed)}</strong> ({lastPlayed})
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
