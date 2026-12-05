import { useState } from "react";
import { Volume2, CheckCircle2, XCircle, Piano } from "lucide-react";
import { playSequence } from "../lib/web-audio.ts";
import type { TheoryModule } from "../data/types.ts";
import { StaffVisualizer, VirtualPiano } from "./VirtualPiano.tsx";

export function TheoryPlayer({
  example,
  exercise,
}: {
  example: TheoryModule["musicalExample"];
  exercise: TheoryModule["practiceExercise"];
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showPiano, setShowPiano] = useState(false);

  return (
    <div className="space-y-8">
      <div className="p-6 rounded-lg bg-obsidian text-ivory border border-gold/30 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-gold">Demonstração Acústica</span>
            <h3 className="font-serif text-2xl text-parchment mt-1">{example.label}</h3>
            <p className="text-xs text-ivory/75 mt-1">{example.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => playSequence(example.notes, example.tempoBpm)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-wider hover:bg-ivory transition-colors whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-4 h-4" />
              <span>Ouvir Exemplo</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPiano((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-gold/40 text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine/40 transition-colors whitespace-nowrap shrink-0"
            >
              <Piano className="w-4 h-4" />
              <span>{showPiano ? "Ocultar Piano" : "Testar no Piano Virtual"}</span>
            </button>
          </div>
        </div>

        <StaffVisualizer notes={example.notes} />

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gold/15 text-xs font-mono text-gold">
          <span className="text-ivory/60 font-sans">Alturas Notadas (Cifra Científica):</span>
          {example.notes.map((n, i) => (
            <span key={i} className="tabular-nums">
              {n}
              {i < example.notes.length - 1 ? " ·" : ""}
            </span>
          ))}
        </div>
      </div>

      {showPiano && <VirtualPiano initialNotes={example.notes} compact />}

      <div className="p-6 rounded-lg bg-ivory border border-wine/20">
        <span className="text-xs uppercase tracking-[0.18em] text-wine font-semibold">Verificação Prática</span>
        <p className="font-serif text-xl text-obsidian mt-1 mb-4">{exercise.prompt}</p>
        <div className="grid sm:grid-cols-2 gap-3">
          {exercise.options.map((opt, idx) => {
            const isCorrect = idx === exercise.answerIndex;
            const chosen = selected === idx;
            return (
              <button
                type="button"
                key={idx}
                onClick={() => setSelected(idx)}
                className={`p-3.5 text-left text-sm rounded border transition-colors flex items-center justify-between gap-3 ${
                  selected === null
                    ? "bg-parchment border-wine/20 hover:border-wine"
                    : isCorrect
                      ? "bg-emerald-50 border-emerald-700 text-emerald-950"
                      : chosen
                        ? "bg-rose-50 border-rose-700 text-rose-950"
                        : "bg-parchment/60 border-wine/10 opacity-70"
                }`}
              >
                <span>{opt}</span>
                {selected !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                {selected !== null && chosen && !isCorrect && <XCircle className="w-4 h-4 text-rose-700 shrink-0" />}
              </button>
            );
          })}
        </div>
        {selected !== null && (
          <div className="mt-4 text-xs text-obsidian/85 bg-parchment p-4 rounded border border-wine/15">
            <strong className="font-semibold text-wine">Explicação: </strong>
            {exercise.rationale}
          </div>
        )}
      </div>
    </div>
  );
}
