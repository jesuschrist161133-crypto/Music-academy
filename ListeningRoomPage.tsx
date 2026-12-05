import { useState } from "react";
import { Volume2 } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { ACADEMY_IMAGES } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import { playSequence } from "../lib/web-audio.ts";
import { ResilientImage } from "../components/ConservatoryArt.tsx";
import { StaffVisualizer } from "../components/VirtualPiano.tsx";

export function ListeningRoomPage() {
  const { catalog } = useAcademy();
  const [periodFilter, setPeriodFilter] = useState("Todos");
  const [formFilter, setFormFilter] = useState("Todas");

  usePageMeta({
    title: "Sala de Audição e Apreciação",
    description:
      "Sala de apreciação musical guiada organizada por compositor, época, instrumento, estilo e forma, com contexto histórico e síntese sonora em Web Audio de domínio público.",
  });

  if (!catalog) return null;

  const periods = ["Todos", ...Array.from(new Set(catalog.listening.map((l) => l.periodName)))];
  const forms = ["Todas", ...Array.from(new Set(catalog.listening.map((l) => l.form)))];

  const filtered = catalog.listening.filter(
    (entry) =>
      (periodFilter === "Todos" || entry.periodName === periodFilter) &&
      (formFilter === "Todas" || entry.form === formFilter)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="grid lg:grid-cols-12 gap-8 items-center border-b border-wine/15 pb-8">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Apreciação Guiada</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Sala de Audição e Apreciação</h1>
          <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
            Descubra obras-primas organizadas por compositor, período, instrumento e forma composicional. Cada entrada
            reúne procedência histórica, guia de audição estruturada, leitura na pauta e síntese sonora em domínio público.
          </p>
        </div>
        <div className="lg:col-span-5 h-56 rounded-lg overflow-hidden border border-wine/20">
          <ResilientImage
            src={ACADEMY_IMAGES.orchestraStage}
            alt="Orquestra sinfônica em apresentação numa casa de ópera europeia histórica"
            fallbackTitle="Sala de Audição"
            fallbackSubtitle="Apreciação Clássica Estruturada"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <select
          value={periodFilter}
          onChange={(e) => setPeriodFilter(e.target.value)}
          aria-label="Filtrar sala de audição por período musical"
          className="px-4 py-2 rounded bg-ivory border border-wine/20 text-xs font-medium"
        >
          {periods.map((p) => (
            <option key={p} value={p}>
              Período: {p}
            </option>
          ))}
        </select>
        <select
          value={formFilter}
          onChange={(e) => setFormFilter(e.target.value)}
          aria-label="Filtrar sala de audição por forma composicional"
          className="px-4 py-2 rounded bg-ivory border border-wine/20 text-xs font-medium"
        >
          {forms.map((f) => (
            <option key={f} value={f}>
              Forma: {f}
            </option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((entry) => (
          <div key={entry.slug} className="p-6 rounded-lg bg-ivory border border-wine/15 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs text-obsidian/65">
                {entry.composerName} · {entry.periodName} · {entry.instrument} · {entry.style} · {entry.form}
              </p>
              <h2 className="font-serif text-2xl text-obsidian">{entry.title}</h2>
              <p className="text-xs text-wine font-medium">{entry.characteristics}</p>
              <div className="p-4 rounded bg-parchment border border-wine/15 space-y-1.5">
                <p className="text-xs uppercase tracking-wider font-semibold text-obsidian/70">Guia de Audição Ativa</p>
                <p className="text-sm text-obsidian/90 leading-relaxed">{entry.listeningGuide}</p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-wider font-semibold text-obsidian/65 tabular-nums">
                  Tema na Pauta Musical · Andamento {entry.audioData.tempoBpm} BPM
                </p>
                <StaffVisualizer notes={entry.audioData.notes} />
              </div>
              <p className="text-xs text-obsidian/75">
                <strong>Nota Histórica:</strong> {entry.historicalNote}
              </p>
            </div>

            <div className="pt-4 border-t border-wine/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-[11px] text-obsidian/60">{entry.licenseNote}</span>
              <button
                type="button"
                onClick={() => playSequence(entry.audioData.notes, entry.audioData.tempoBpm)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                <span>Executar Trecho da Partitura</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
