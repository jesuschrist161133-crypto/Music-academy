import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { usePageMeta } from "../lib/seo.ts";

interface SearchResults {
  composers: { slug: string; name: string; nationality: string; birthYear: number; deathYear: number | null }[];
  works: { slug: string; title: string; form: string; yearComposed: string }[];
  instruments: { slug: string; name: string; family: string }[];
  terms: { slug: string; term: string; category: string; definition: string }[];
  courses: { slug: string; title: string; level: string; category: string }[];
  articles: { slug: string; title: string; category: string }[];
  scores: { slug: string; title: string; instrument: string; difficulty: string }[];
  products: { slug: string; title: string; category: string }[];
}

export function SearchPage() {
  const { catalog } = useAcademy();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);

  usePageMeta({
    title: "Busca Global no Catálogo",
    description:
      "Pesquise em compositores, composições, instrumentos, termos musicais, cursos, artigos, partituras em domínio público e publicações digitais.",
  });

  async function runSearch(q: string) {
    const trimmed = q.trim();
    if (!trimmed) {
      setResults(null);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        setResults((await res.json()) as SearchResults);
        return;
      }
    } catch {
      // fallback local abaixo para hospedagem estática
    } finally {
      setLoading(false);
    }

    if (catalog) {
      const term = trimmed.toLowerCase();
      setResults({
        composers: catalog.composers.filter(
          (c) =>
            c.name.toLowerCase().includes(term) ||
            c.biography.toLowerCase().includes(term) ||
            c.nationality.toLowerCase().includes(term)
        ),
        works: catalog.works.filter(
          (w) =>
            w.title.toLowerCase().includes(term) ||
            w.form.toLowerCase().includes(term) ||
            w.historicalCtx.toLowerCase().includes(term)
        ),
        instruments: catalog.instruments.filter(
          (i) =>
            i.name.toLowerCase().includes(term) ||
            i.family.toLowerCase().includes(term) ||
            i.history.toLowerCase().includes(term)
        ),
        terms: catalog.dictionary.filter(
          (t) =>
            t.term.toLowerCase().includes(term) ||
            t.definition.toLowerCase().includes(term) ||
            t.category.toLowerCase().includes(term)
        ),
        courses: catalog.courses.filter(
          (c) => c.title.toLowerCase().includes(term) || c.description.toLowerCase().includes(term)
        ),
        articles: catalog.articles.filter(
          (a) =>
            a.published &&
            (a.title.toLowerCase().includes(term) ||
              a.excerpt.toLowerCase().includes(term) ||
              a.content.toLowerCase().includes(term))
        ),
        scores: catalog.scores.filter(
          (s) =>
            s.title.toLowerCase().includes(term) ||
            s.composerSlug.toLowerCase().includes(term) ||
            s.instrument.toLowerCase().includes(term) ||
            s.notes.toLowerCase().includes(term)
        ),
        products: catalog.products.filter(
          (p) =>
            p.active &&
            (p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term))
        ),
      });
    }
  }

  useEffect(() => {
    if (initialQ) runSearch(initialQ);
  }, [initialQ]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
    runSearch(query);
  }

  const totalMatches = results
    ? results.composers.length +
      results.works.length +
      results.instruments.length +
      results.terms.length +
      results.courses.length +
      results.articles.length +
      results.scores.length +
      results.products.length
    : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Índice Unificado do Conservatório</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Busca Global da Academia</h1>
        <p className="text-sm text-obsidian/80 max-w-2xl">
          Pesquise entre compositores, composições, instrumentos, terminologia musical, cursos, artigos editoriais,
          partituras e edições digitais de estudo.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-obsidian/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar ex.: Beethoven, Sonata, Violino, Contraponto, Rubato..."
            aria-label="Busca global na academia"
            className="w-full pl-11 pr-4 py-3.5 rounded bg-ivory border border-wine/25 text-sm focus:outline-none focus:border-wine"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3.5 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider hover:bg-obsidian transition-colors"
        >
          Buscar no Catálogo
        </button>
      </form>

      {loading && <p className="text-sm text-wine">Pesquisando nos arquivos do conservatório...</p>}

      {results && !loading && (
        <div className="space-y-8">
          <p className="text-xs text-obsidian/65 tabular-nums">
            {totalMatches} {totalMatches === 1 ? "resultado encontrado" : "resultados encontrados"} para "
            {searchParams.get("q") || query}"
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {results.composers.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Compositores</h2>
                <ul className="space-y-2 text-sm">
                  {results.composers.map((c) => (
                    <li key={c.slug}>
                      <Link to={`/composers/${c.slug}`} className="font-semibold text-obsidian hover:text-wine">
                        {c.name} ({c.birthYear}–{c.deathYear ?? "Presente"})
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.works.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Grandes Obras</h2>
                <ul className="space-y-2 text-sm">
                  {results.works.map((w) => (
                    <li key={w.slug}>
                      <Link to={`/works/${w.slug}`} className="font-semibold text-obsidian hover:text-wine">
                        {w.title} · {w.form}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.instruments.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Instrumentos</h2>
                <ul className="space-y-2 text-sm">
                  {results.instruments.map((i) => (
                    <li key={i.slug}>
                      <Link to={`/instruments/${i.slug}`} className="font-semibold text-obsidian hover:text-wine">
                        {i.name} · {i.family}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.terms.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Termos do Dicionário</h2>
                <ul className="space-y-2 text-sm">
                  {results.terms.map((t) => (
                    <li key={t.slug}>
                      <Link to="/dictionary" className="font-semibold text-obsidian hover:text-wine">
                        {t.term}
                      </Link>{" "}
                      — <span className="text-obsidian/75">{t.definition}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.courses.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Cursos</h2>
                <ul className="space-y-2 text-sm">
                  {results.courses.map((c) => (
                    <li key={c.slug}>
                      <Link to={`/courses/${c.slug}`} className="font-semibold text-obsidian hover:text-wine">
                        {c.title} · {c.level}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.articles.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Artigos Editoriais</h2>
                <ul className="space-y-2 text-sm">
                  {results.articles.map((a) => (
                    <li key={a.slug}>
                      <Link to={`/articles/${a.slug}`} className="font-semibold text-obsidian hover:text-wine">
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.scores.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Partituras</h2>
                <ul className="space-y-2 text-sm">
                  {results.scores.map((s) => (
                    <li key={s.slug}>
                      <Link to="/scores" className="font-semibold text-obsidian hover:text-wine">
                        {s.title} · {s.instrument}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {results.products.length > 0 && (
              <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
                <h2 className="font-serif text-2xl text-wine">Publicações Digitais</h2>
                <ul className="space-y-2 text-sm">
                  {results.products.map((p) => (
                    <li key={p.slug}>
                      <Link to={`/store/${p.slug}`} className="font-semibold text-obsidian hover:text-wine">
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
