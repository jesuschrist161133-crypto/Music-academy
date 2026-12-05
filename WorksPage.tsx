import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAcademy } from "../lib/academy-context.tsx";
import { usePageMeta } from "../lib/seo.ts";

export function WorksListPage() {
  const { catalog } = useAcademy();
  const [formFilter, setFormFilter] = useState("Todas");

  usePageMeta({
    title: "Grandes Obras e Análise Musical",
    description:
      "Análises detalhadas de partituras de sinfonias, concertos, sonatas, óperas, prelúdios, fugas, suítes, noturnos, estudos, música de câmara e música sacra.",
  });

  if (!catalog) return null;

  const forms = ["Todas", ...Array.from(new Set(catalog.works.map((w) => w.form)))];
  const filtered =
    formFilter === "Todas" ? catalog.works : catalog.works.filter((w) => w.form === formFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Repertório e Forma</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Grandes Obras e Análise Musical</h1>
        <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Monografias analíticas abrangendo onze gêneros fundamentais: Sinfonia, Concerto, Sonata, Ópera, Prelúdio,
          Fuga, Suíte, Noturno, Estudo, Música de Câmara e Música Sacra.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {forms.map((fm) => (
          <button
            type="button"
            key={fm}
            onClick={() => setFormFilter(fm)}
            className={`px-4 py-2 rounded text-xs font-medium border transition-colors ${
              formFilter === fm ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
            }`}
          >
            {fm}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((w) => {
          const composer = catalog.composers.find((c) => c.slug === w.composerSlug);
          return (
            <Link
              key={w.slug}
              to={`/works/${w.slug}`}
              className="p-6 rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors flex flex-col justify-between space-y-4"
            >
              <div>
                <p className="text-xs text-obsidian/60">
                  {w.form} · {composer?.name || w.composerSlug} · {w.yearComposed}
                </p>
                <h2 className="font-serif text-2xl text-obsidian mt-1">{w.title}</h2>
                <p className="text-xs font-mono text-wine mt-1.5">Tonalidade: {w.keySignature}</p>
                <p className="text-sm text-obsidian/80 mt-3 line-clamp-3 leading-relaxed">{w.musicalAnalysis}</p>
              </div>
              <span className="text-xs font-semibold text-wine">Ler Análise Completa da Partitura →</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function WorkDetailPage() {
  const { slug } = useParams();
  const { catalog } = useAcademy();
  const work = catalog?.works.find((w) => w.slug === slug);
  const composer = catalog?.composers.find((c) => c.slug === work?.composerSlug);

  usePageMeta({
    title: work ? work.title : "Análise de Grande Obra",
    description: work ? work.musicalAnalysis.slice(0, 155) : "Análise estrutural de obra-prima clássica.",
  });

  if (!catalog) return null;
  if (!work) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-obsidian">Obra Não Encontrada</h1>
        <Link to="/works" className="text-sm text-wine underline">
          Voltar para Grandes Obras
        </Link>
      </div>
    );
  }

  function resolveTopicMeta(topicSlug: string): { label: string; to: string } {
    const th = catalog?.theory.find((t) => t.slug === topicSlug);
    if (th) return { label: th.title, to: `/theory/${th.slug}` };
    const per = catalog?.periods.find((p) => p.slug === topicSlug);
    if (per) return { label: `Período ${per.name}`, to: `/history?era=${per.slug}` };
    const inst = catalog?.instruments.find((i) => i.slug === topicSlug);
    if (inst) return { label: inst.name, to: `/instruments/${inst.slug}` };
    return { label: topicSlug.replace(/-/g, " "), to: "/theory" };
  }

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-3 border-b border-wine/15 pb-8">
        <Link to="/works" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
          ← Biblioteca de Grandes Obras
        </Link>
        <p className="text-xs uppercase tracking-[0.2em] text-obsidian/65">
          {work.form} · {work.yearComposed} · {work.keySignature}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">{work.title}</h1>
        {composer && (
          <p className="text-sm text-obsidian/80">
            Composta por{" "}
            <Link to={`/composers/${composer.slug}`} className="text-wine font-semibold hover:underline">
              {composer.name}
            </Link>
          </p>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-7">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Contexto Histórico e Composição</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{work.historicalCtx}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Estrutura Musical</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{work.structure}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Análise Musical Detalhada</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{work.musicalAnalysis}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Importância Histórica</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{work.importance}</p>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <h3 className="font-serif text-xl text-obsidian">Tonalidade e Instrumentação</h3>
            <p className="text-xs font-mono text-wine">{work.keySignature}</p>
            <p className="text-xs text-obsidian/85 leading-relaxed">{work.instrumentation}</p>
          </div>

          {work.recordings.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Gravações Recomendadas</h3>
              <ul className="space-y-1.5 text-xs text-obsidian/85 list-disc pl-4">
                {work.recordings.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {work.relatedTopics.length > 0 && (
            <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
              <h3 className="font-serif text-xl text-obsidian">Tópicos de Estudo Relacionados</h3>
              <ul className="space-y-1.5 text-xs">
                {work.relatedTopics.map((slugTopic) => {
                  const meta = resolveTopicMeta(slugTopic);
                  return (
                    <li key={slugTopic}>
                      <Link to={meta.to} className="text-wine font-semibold hover:underline">
                        {meta.label} →
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
