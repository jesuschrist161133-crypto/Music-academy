import { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Search } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { ACADEMY_IMAGES } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import { ResilientImage } from "../components/ConservatoryArt.tsx";

export function ScoresPage() {
  const { catalog } = useAcademy();
  const [query, setQuery] = useState("");
  const [instrument, setInstrument] = useState("Todos");
  const [difficulty, setDifficulty] = useState("Todos");
  const [period, setPeriod] = useState("Todos");

  usePageMeta({
    title: "Biblioteca de Partituras em Domínio Público",
    description:
      "Catálogo curado de partituras clássicas organizado por compositor, instrumento, período, nível de dificuldade e forma, com procedência explícita de domínio público.",
  });

  if (!catalog) return null;

  const instruments = ["Todos", ...Array.from(new Set(catalog.scores.map((s) => s.instrument)))];
  const difficulties = ["Todos", "Iniciante", "Intermediário", "Avançado"];
  const periods = ["Todos", ...Array.from(new Set(catalog.scores.map((s) => s.periodName)))];

  const filtered = catalog.scores.filter((s) => {
    const comp = catalog.composers.find((c) => c.slug === s.composerSlug);
    const matchQ =
      !query.trim() ||
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      (comp?.name.toLowerCase().includes(query.toLowerCase()) ?? false) ||
      s.form.toLowerCase().includes(query.toLowerCase());
    return (
      matchQ &&
      (instrument === "Todos" || s.instrument === instrument) &&
      (difficulty === "Todos" || s.difficulty === difficulty) &&
      (period === "Todos" || s.periodName === period)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="grid lg:grid-cols-12 gap-8 items-center border-b border-wine/15 pb-8">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Edições de Arquivo</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Biblioteca de Partituras</h1>
          <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
            Explore partituras verificadas em domínio público organizadas por compositor, instrumento, período
            histórico, nível técnico e forma composicional. Cada registro documenta procedência e termos de licença.
          </p>
        </div>
        <div className="lg:col-span-5 h-56 rounded-lg overflow-hidden border border-wine/20">
          <ResilientImage
            src={ACADEMY_IMAGES.manuscriptScore}
            alt="Manuscrito musical histórico aberto em estante de mogno"
            fallbackTitle="Biblioteca de Partituras"
            fallbackSubtitle="Edições Urtext & Primeiras Edições em Domínio Público"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-ivory p-5 rounded-lg border border-wine/15">
        <div className="relative">
          <Search className="w-4 h-4 text-obsidian/50 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar obra, compositor, forma..."
            aria-label="Pesquisar partituras"
            className="w-full pl-9 pr-3 py-2 rounded bg-parchment border border-wine/20 text-xs focus:outline-none focus:border-wine"
          />
        </div>
        <select
          value={instrument}
          onChange={(e) => setInstrument(e.target.value)}
          aria-label="Filtrar por instrumento"
          className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
        >
          {instruments.map((inst) => (
            <option key={inst} value={inst}>
              Instrumento: {inst}
            </option>
          ))}
        </select>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          aria-label="Filtrar por período"
          className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
        >
          {periods.map((p) => (
            <option key={p} value={p}>
              Período: {p}
            </option>
          ))}
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filtrar por dificuldade"
          className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
        >
          {difficulties.map((d) => (
            <option key={d} value={d}>
              Nível: {d}
            </option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((s) => {
          const comp = catalog.composers.find((c) => c.slug === s.composerSlug);
          return (
            <div key={s.slug} className="p-6 rounded-lg bg-ivory border border-wine/15 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs text-obsidian/65">
                  {s.instrument} · {s.periodName} · {s.difficulty} · {s.form}
                </p>
                <h2 className="font-serif text-2xl text-obsidian">{s.title}</h2>
                {comp && (
                  <p className="text-xs">
                    Compositor:{" "}
                    <Link to={`/composers/${comp.slug}`} className="text-wine font-semibold hover:underline">
                      {comp.name}
                    </Link>
                  </p>
                )}
                <p className="text-sm text-obsidian/85 leading-relaxed">{s.notes}</p>
              </div>

              <div className="pt-4 border-t border-wine/15 space-y-3">
                <p className="text-xs text-obsidian/75">
                  <strong className="text-wine">Direitos e Procedência:</strong> {s.licenseStatus}
                </p>
                <a
                  href={s.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors"
                >
                  <span>Consultar Partitura de Arquivo (IMSLP)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-obsidian/70 py-10 text-center">
          Nenhuma partitura corresponde aos filtros selecionados.
        </p>
      )}
    </div>
  );
}
