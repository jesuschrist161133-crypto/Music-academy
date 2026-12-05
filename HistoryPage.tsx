import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAcademy } from "../lib/academy-context.tsx";
import { getPeriodBanner } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import { ResilientImage } from "../components/ConservatoryArt.tsx";

export function HistoryPage() {
  const { catalog } = useAcademy();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedSlug, setSelectedSlug] = useState<string>(searchParams.get("era") || "baroque");

  usePageMeta({
    title: "História da Música Ocidental e Linha do Tempo Interativa",
    description:
      "Explore a Música Medieval, Renascimento, Barroco, Período Clássico, Romantismo, Impressionismo, Música Moderna e Música Contemporânea em uma linha do tempo interativa.",
  });

  useEffect(() => {
    const paramEra = searchParams.get("era");
    if (paramEra) setSelectedSlug(paramEra);
  }, [searchParams]);

  if (!catalog) return null;

  const activePeriod =
    catalog.periods.find((p) => p.slug === selectedSlug) || catalog.periods[0];
  const eraComposers = catalog.composers.filter((c) => c.periodSlug === activePeriod.slug);
  const banner = getPeriodBanner(activePeriod.slug);

  function chooseEra(slug: string) {
    setSelectedSlug(slug);
    setSearchParams({ era: slug });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Acervo Cronológico</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">
          História da Música Ocidental e Linha do Tempo Interativa
        </h1>
        <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Selecione qualquer período histórico na linha do tempo para explorar suas transformações culturais,
          linguagens composicionais, instrumentação característica e obras fundamentais.
        </p>
      </div>

      {/* Trilho Interativo da Linha do Tempo Cronológica */}
      <div className="p-4 rounded-lg bg-obsidian border border-gold/25 overflow-x-auto">
        <div className="flex items-stretch gap-2 min-w-max">
          {catalog.periods.map((p) => {
            const active = p.slug === activePeriod.slug;
            return (
              <button
                type="button"
                key={p.slug}
                onClick={() => chooseEra(p.slug)}
                className={`px-4 py-3 rounded text-left transition-colors min-w-[140px] ${
                  active
                    ? "bg-gold text-obsidian"
                    : "bg-obsidian/60 text-ivory hover:bg-wine/50 border border-gold/15"
                }`}
              >
                <span className={`block text-[11px] font-mono tabular-nums ${active ? "text-obsidian/75" : "text-gold"}`}>
                  {p.yearRange}
                </span>
                <span className="font-serif text-lg font-semibold block mt-0.5">{p.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Banner Pictórico de Domínio Público do Período */}
      {banner && (
        <figure className="rounded-lg overflow-hidden border border-wine/20 bg-obsidian shadow-sm">
          <div className="relative h-64 sm:h-80 lg:h-[380px] w-full">
            <ResilientImage
              key={activePeriod.slug}
              src={banner.src}
              alt={`${banner.title} — ${activePeriod.name}`}
              fallbackTitle={activePeriod.name}
              fallbackSubtitle={activePeriod.yearRange}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-gold tabular-nums">
                  Período {activePeriod.sortOrder} de {catalog.periods.length} · {activePeriod.yearRange}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl text-ivory mt-1">{activePeriod.name}</h2>
              </div>
              <p className="text-xs sm:text-sm font-serif italic text-parchment/90 max-w-md sm:text-right">
                {banner.title}
              </p>
            </div>
          </div>
          <figcaption className="px-6 py-2.5 bg-ivory border-t border-wine/15 text-[11px] text-obsidian/70 flex flex-wrap items-center justify-between gap-2">
            <span>Obra Pictórica de Referência Histórica</span>
            <span className="font-medium text-wine">{banner.credit}</span>
          </figcaption>
        </figure>
      )}

      {/* Dossiê do Período Ativo */}
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          {!banner && (
            <div className="space-y-2 border-b border-wine/15 pb-6">
              <p className="text-xs font-mono uppercase tracking-widest text-wine tabular-nums">
                Período {activePeriod.sortOrder} de {catalog.periods.length} · {activePeriod.yearRange}
              </p>
              <h2 className="font-serif text-4xl text-obsidian">{activePeriod.name}</h2>
            </div>
          )}

          <section className="space-y-2">
            <h3 className="font-serif text-2xl text-wine">Contexto Histórico</h3>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{activePeriod.historicalContext}</p>
          </section>

          <section className="space-y-2">
            <h3 className="font-serif text-2xl text-wine">Transformações Culturais e Estéticas</h3>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{activePeriod.culturalShifts}</p>
          </section>

          <section className="space-y-3">
            <h3 className="font-serif text-2xl text-wine">Características Estilísticas Definidoras</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {activePeriod.characteristics.map((ch, i) => (
                <li key={i} className="p-4 rounded bg-ivory border border-wine/15 text-sm text-obsidian/90">
                  {ch}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <h3 className="font-serif text-xl text-obsidian">Principais Estilos e Formas</h3>
            <p className="text-sm text-obsidian/85 leading-relaxed">{activePeriod.keyStyles.join(" · ")}</p>
          </div>

          <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <h3 className="font-serif text-xl text-obsidian">Instrumentos Representativos</h3>
            <p className="text-sm text-obsidian/85 leading-relaxed">{activePeriod.keyInstruments.join(" · ")}</p>
          </div>

          <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <h3 className="font-serif text-xl text-obsidian">Obras-Primas Emblemáticas</h3>
            <ul className="space-y-1.5 text-xs text-obsidian/85 list-disc pl-4">
              {activePeriod.landmarkWorks.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          </div>

          {eraComposers.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Compositores no Acervo</h3>
              <ul className="space-y-2 text-xs">
                {eraComposers.map((c) => (
                  <li key={c.slug}>
                    <Link to={`/composers/${c.slug}`} className="text-wine font-semibold hover:underline">
                      {c.name} ({c.birthYear}–{c.deathYear ?? "Presente"}) →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
