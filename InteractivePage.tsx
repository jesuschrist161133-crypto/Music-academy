import { usePageMeta } from "../lib/seo.ts";
import { InteractiveLab } from "../components/InteractiveLab.tsx";

export function InteractivePage() {
  usePageMeta({
    title: "Laboratório Interativo de Aprendizagem",
    description:
      "Quizzes avaliativos de teoria musical, identificação de compositores, períodos históricos, instrumentos e terminologia, além de cartões de memória e percepção auditiva Web Audio.",
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Conservatório Interativo</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Laboratório Interativo de Aprendizagem</h1>
        <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Teste seu domínio em harmonia, história do repertório, acústica dos instrumentos e terminologia italiana com
          correção comentada imediata, cartões de estudo e treinamento auditivo em Web Audio.
        </p>
      </div>

      <InteractiveLab />
    </div>
  );
}
