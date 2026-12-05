import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAcademy } from "../lib/academy-context.tsx";
import { usePageMeta } from "../lib/seo.ts";
import { ArchivalPlate, ResilientImage } from "../components/ConservatoryArt.tsx";
import { SaveFavoriteButton } from "../components/SaveFavoriteButton.tsx";
import { getComposerPortrait } from "../lib/assets.ts";

export function ComposersListPage() {
  const { catalog } = useAcademy();
  const [periodFilter, setPeriodFilter] = useState<string>("all");

  usePageMeta({
    title: "Biblioteca de Compositores",
    description:
      "Biblioteca musicológica abrangendo Bach, Mozart, Beethoven, Chopin, Liszt, Vivaldi, Tchaikovsky, Brahms, Debussy e grandes mestres da música erudita.",
  });

  if (!catalog) return null;

  const filtered =
    periodFilter === "all"
      ? catalog.composers
      : catalog.composers.filter((c) => c.periodSlug === periodFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Acervo Biográfico</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Biblioteca de Compositores</h1>
        <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Monografias completas examinando contexto histórico, formação musical, traços estilísticos, curiosidades
          verificáveis e recomendações comentadas de audição.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setPeriodFilter("all")}
          className={`px-4 py-2 rounded text-xs font-medium border transition-colors ${
            periodFilter === "all" ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
          }`}
        >
          Todos os Períodos ({catalog.composers.length})
        </button>
        {catalog.periods
          .filter((p) => catalog.composers.some((c) => c.periodSlug === p.slug))
          .map((p) => (
            <button
              type="button"
              key={p.slug}
              onClick={() => setPeriodFilter(p.slug)}
              className={`px-4 py-2 rounded text-xs font-medium border transition-colors ${
                periodFilter === p.slug ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
              }`}
            >
              {p.name}
            </button>
          ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c) => {
          const era = catalog.periods.find((p) => p.slug === c.periodSlug);
          const portrait = getComposerPortrait(c.slug);
          return (
            <Link
              key={c.slug}
              to={`/composers/${c.slug}`}
              className="group rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors overflow-hidden flex flex-col justify-between"
            >
              {portrait ? (
                <div className="relative h-72 bg-obsidian overflow-hidden border-b border-gold/25">
                  <ResilientImage
                    src={portrait.src}
                    alt={`Pintura histórica de ${c.name} (${portrait.credit})`}
                    fallbackTitle={c.name}
                    fallbackSubtitle={`${c.birthYear}–${c.deathYear ?? "Presente"}`}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-obsidian/80 border border-gold/30 text-[10px] uppercase tracking-[0.18em] text-gold font-medium">
                    {era?.name || c.periodSlug}
                  </div>
                  <div className="absolute bottom-3 left-4 right-4">
                    <h2 className="font-serif text-2xl text-parchment leading-tight">{c.name}</h2>
                    <p className="text-xs text-gold/90 tabular-nums mt-0.5">
                      {c.birthYear}–{c.deathYear ?? "Presente"} · {c.nationality}
                    </p>
                  </div>
                </div>
              ) : (
                <ArchivalPlate
                  label={c.name}
                  subtitle={`${c.birthYear}–${c.deathYear ?? "Presente"} · ${c.nationality}`}
                  kicker={era?.name || c.periodSlug}
                  className="rounded-none border-0"
                />
              )}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  {portrait && <p className="text-[11px] text-obsidian/55 leading-snug">{portrait.credit}</p>}
                  <p className="text-sm text-obsidian/80 line-clamp-3 leading-relaxed">{c.biography}</p>
                </div>
                <span className="text-xs font-semibold text-wine pt-2">Ver Monografia Completa →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function ComposerDetailPage() {
  const { slug } = useParams();
  const { catalog } = useAcademy();

  const composer = catalog?.composers.find((c) => c.slug === slug);
  const era = catalog?.periods.find((p) => p.slug === composer?.periodSlug);

  usePageMeta({
    title: composer ? composer.name : "Monografia de Compositor",
    description: composer ? composer.biography.slice(0, 155) : "Biografia de compositor e análise musical.",
    jsonLd: composer
      ? {
          "@type": "Person",
          name: composer.name,
          nationality: composer.nationality,
          birthDate: String(composer.birthYear),
          deathDate: composer.deathYear ? String(composer.deathYear) : undefined,
        }
      : undefined,
  });

  if (!catalog) return null;
  if (!composer) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-obsidian">Compositor Não Encontrado</h1>
        <Link to="/composers" className="text-sm text-wine underline">
          Voltar à Biblioteca de Compositores
        </Link>
      </div>
    );
  }

  const related = catalog.composers.filter((c) => composer.relatedSlugs.includes(c.slug));
  const works = catalog.works.filter((w) => w.composerSlug === composer.slug);
  const scores = catalog.scores.filter((s) => s.composerSlug === composer.slug);
  const portrait = getComposerPortrait(composer.slug);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="space-y-5 border-b border-wine/15 pb-8">
        <Link to="/composers" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
          ← Biblioteca de Compositores
        </Link>
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-obsidian/65 tabular-nums">
              Período {era?.name || composer.periodSlug} · {composer.nationality} · {composer.birthYear}–
              {composer.deathYear ?? "Presente"}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">{composer.name}</h1>
            <SaveFavoriteButton kind="composer" targetId={composer.id} />
          </div>
          <div className="md:col-span-5">
            {portrait ? (
              <figure className="rounded-lg overflow-hidden bg-obsidian border border-gold/30 shadow-sm">
                <div className="aspect-[4/5] max-h-[340px] w-full overflow-hidden">
                  <ResilientImage
                    src={portrait.src}
                    alt={`Pintura em domínio público de ${composer.name}`}
                    fallbackTitle={composer.name}
                    fallbackSubtitle={`${composer.birthYear}–${composer.deathYear ?? "Presente"}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-[11px] text-gold/90 bg-obsidian border-t border-gold/20">
                  {portrait.credit}
                </figcaption>
              </figure>
            ) : (
              <ArchivalPlate
                label={composer.name}
                subtitle={`${composer.birthYear}–${composer.deathYear ?? "Presente"}`}
                kicker={era?.name || "Mestre Compositor"}
              />
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-8">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Biografia Completa</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{composer.biography}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Contexto Histórico</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{composer.historicalContext}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Formação e Trajetória Musical</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{composer.musicalTraining}</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Características da Linguagem Musical</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{composer.musicalLanguage}</p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-wine">Principais Composições e Obras mais Importantes</h2>
            <div className="grid sm:grid-cols-2 gap-6 bg-ivory p-6 rounded-lg border border-wine/15">
              <div>
                <h3 className="text-xs uppercase tracking-wider font-semibold text-obsidian/70 mb-2">
                  Principais Composições
                </h3>
                <ul className="space-y-1.5 text-sm text-obsidian/90 list-disc pl-4">
                  {composer.majorCompositions.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-wider font-semibold text-obsidian/70 mb-2">
                  Obras Fundamentais
                </h3>
                <ul className="space-y-1.5 text-sm text-obsidian/90 list-disc pl-4">
                  {composer.keyMasterpieces.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {composer.curiosities.length > 0 && (
            <section className="space-y-2">
              <h2 className="font-serif text-2xl text-wine">Curiosidades Históricas Verificáveis</h2>
              <ul className="space-y-2 text-sm text-obsidian/90 list-disc pl-5 leading-relaxed">
                {composer.curiosities.map((cur, i) => (
                  <li key={i}>{cur}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Influência na Música e Legado Artístico</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{composer.influence}</p>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose pt-2">{composer.artisticLegacy}</p>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          {composer.listeningGuides.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Recomendações de Audição</h3>
              <ul className="space-y-2 text-xs text-obsidian/85 leading-relaxed list-disc pl-4">
                {composer.listeningGuides.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>
          )}

          {works.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Obras Analisadas no Acervo</h3>
              <ul className="space-y-2 text-xs">
                {works.map((w) => (
                  <li key={w.slug}>
                    <Link to={`/works/${w.slug}`} className="text-wine font-semibold hover:underline">
                      {w.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {scores.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Partituras em Domínio Público</h3>
              <ul className="space-y-2 text-xs">
                {scores.map((s) => (
                  <li key={s.slug}>
                    <Link to="/scores" className="text-wine font-semibold hover:underline">
                      {s.title} ({s.instrument})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Compositores Relacionados</h3>
              <ul className="space-y-2 text-xs">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/composers/${r.slug}`} className="text-wine font-semibold hover:underline">
                      {r.name} ({r.birthYear}–{r.deathYear ?? "Presente"})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {composer.bibliography.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Referências Bibliográficas</h3>
              <ul className="space-y-1.5 text-xs text-obsidian/80 leading-relaxed">
                {composer.bibliography.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
