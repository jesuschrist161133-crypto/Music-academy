import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Lock } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { usePageMeta } from "../lib/seo.ts";
import { TheoryPlayer } from "../components/TheoryPlayer.tsx";
import type { TheoryLevel } from "../data/types.ts";

const LEVELS: ("ALL" | TheoryLevel)[] = ["ALL", "BEGINNER", "INTERMEDIATE", "ADVANCED"];

const LEVEL_LABELS: Record<TheoryLevel, string> = {
  BEGINNER: "Iniciante",
  INTERMEDIATE: "Intermediário",
  ADVANCED: "Avançado",
};

export function TheoryListPage() {
  const { catalog } = useAcademy();
  const [levelFilter, setLevelFilter] = useState<"ALL" | TheoryLevel>("ALL");

  usePageMeta({
    title: "Academia de Teoria Musical",
    description:
      "Currículo de teoria musical em três níveis cobrindo notação, claves, ritmo, escalas, intervalos, acordes, harmonia, contraponto, orquestração e análise.",
  });

  if (!catalog) return null;

  const filtered =
    levelFilter === "ALL"
      ? catalog.theory
      : catalog.theory.filter((t) => t.level === levelFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Currículo e Acústica</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Academia de Teoria Musical</h1>
        <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Organizada nos níveis Iniciante, Intermediário e Avançado. Cada módulo reúne exposição didática,
          demonstrações acústicas interativas em Web Audio e exercícios de verificação imediata.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {LEVELS.map((lv) => (
          <button
            type="button"
            key={lv}
            onClick={() => setLevelFilter(lv)}
            className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider border transition-colors ${
              levelFilter === lv ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
            }`}
          >
            {lv === "ALL" ? `Todos os Módulos (${catalog.theory.length})` : LEVEL_LABELS[lv]}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((mod) => (
          <Link
            key={mod.slug}
            to={`/theory/${mod.slug}`}
            className="p-6 rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-obsidian/60">
                <span className="tabular-nums">
                  Módulo {String(mod.sortOrder).padStart(2, "0")} · {LEVEL_LABELS[mod.level]}
                </span>
                {mod.isPremium && <Lock className="w-3.5 h-3.5 text-wine" />}
              </div>
              <h2 className="font-serif text-2xl text-obsidian">{mod.title}</h2>
              <p className="text-sm text-obsidian/80 leading-relaxed">{mod.summary}</p>
            </div>
            <span className="text-xs font-semibold text-wine">Abrir Aula e Laboratório Acústico →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function TheoryDetailPage() {
  const { slug } = useParams();
  const { catalog, user } = useAcademy();

  const mod = catalog?.theory.find((t) => t.slug === slug);

  usePageMeta({
    title: mod ? `${mod.title} · Teoria Musical` : "Módulo de Teoria Musical",
    description: mod ? mod.summary : "Módulo interativo de teoria musical do conservatório.",
  });

  if (!catalog) return null;
  if (!mod) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-obsidian">Módulo de Teoria Não Encontrado</h1>
        <Link to="/theory" className="text-sm text-wine underline">
          Voltar à Academia de Teoria Musical
        </Link>
      </div>
    );
  }

  const locked = mod.isPremium && user?.subscriptionTier !== "PREMIUM" && user?.role !== "ADMIN";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3 border-b border-wine/15 pb-6">
        <Link to="/theory" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
          ← Academia de Teoria Musical
        </Link>
        <p className="text-xs uppercase tracking-[0.2em] text-obsidian/65 tabular-nums">
          Módulo {String(mod.sortOrder).padStart(2, "0")} · {LEVEL_LABELS[mod.level]}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">{mod.title}</h1>
        <p className="text-base text-obsidian/80 leading-relaxed">{mod.summary}</p>
      </div>

      {locked ? (
        <div className="p-10 rounded-lg bg-obsidian text-ivory border border-gold/35 text-center space-y-4">
          <Lock className="w-8 h-8 text-gold mx-auto" />
          <h2 className="font-serif text-2xl text-gold">Módulo Avançado da Assinatura Premium</h2>
          <p className="text-sm text-ivory/80 max-w-md mx-auto">
            Os laboratórios avançados de contraponto, modulação cromática, orquestração e análise de partituras são
            desbloqueados na Assinatura Premium da Academia.
          </p>
          <Link
            to="/membership"
            className="inline-block px-6 py-2.5 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider"
          >
            Conhecer Assinatura Premium
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-wine">Exposição Didática</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{mod.explanation}</p>
          </div>
          <TheoryPlayer example={mod.musicalExample} exercise={mod.practiceExercise} />
        </>
      )}
    </div>
  );
}
