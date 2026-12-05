import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { usePageMeta } from "../lib/seo.ts";

export function DictionaryPage() {
  const { catalog } = useAcademy();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [letter, setLetter] = useState("Todas");

  usePageMeta({
    title: "Dicionário Musical",
    description:
      "Dicionário pesquisável em ordem alfabética e por disciplina com terminologia de música clássica, incluindo Allegro, Adagio, Rubato, Fuga, Sonata, Concerto e Rondó.",
  });

  const sortedTerms = useMemo(() => {
    if (!catalog) return [];
    return [...catalog.dictionary].sort((a, b) => a.term.localeCompare(b.term, "pt-BR"));
  }, [catalog]);

  if (!catalog) return null;

  const categories = ["Todos", ...Array.from(new Set(sortedTerms.map((d) => d.category)))];
  const letters = ["Todas", ...Array.from(new Set(sortedTerms.map((d) => d.term[0].toUpperCase()))).sort()];

  const filtered = sortedTerms.filter((item) => {
    const matchQ =
      !query.trim() ||
      item.term.toLowerCase().includes(query.toLowerCase()) ||
      item.definition.toLowerCase().includes(query.toLowerCase()) ||
      item.explanation.toLowerCase().includes(query.toLowerCase());
    const matchCat = category === "Todos" || item.category === category;
    const matchLetter = letter === "Todas" || item.term[0].toUpperCase() === letter;
    return matchQ && matchCat && matchLetter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Referência Terminológica</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Dicionário Musical</h1>
        <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Glossário erudito pesquisável, organizado alfabeticamente e por disciplina — andamento, dinâmica, articulação,
          expressão e forma composicional.
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative max-w-xl">
          <Search className="w-4 h-4 text-obsidian/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar termos (ex.: Allegro, Rubato, Fuga, Arpejo)..."
            aria-label="Filtrar termos do dicionário musical"
            className="w-full pl-10 pr-4 py-3 rounded bg-ivory border border-wine/25 text-sm focus:outline-none focus:border-wine"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded text-xs border transition-colors ${
                category === cat ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {letters.map((lt) => (
            <button
              type="button"
              key={lt}
              onClick={() => setLetter(lt)}
              className={`px-2.5 py-1 rounded text-xs font-mono border transition-colors ${
                letter === lt ? "bg-obsidian text-gold border-obsidian" : "bg-parchment border-wine/20 text-wine"
              }`}
            >
              {lt}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <div key={item.slug} className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <p className="text-xs text-obsidian/60">{item.category}</p>
            <h2 className="font-serif text-2xl text-obsidian">{item.term}</h2>
            <p className="text-sm font-medium text-wine">{item.definition}</p>
            <p className="text-sm text-obsidian/85 leading-relaxed">{item.explanation}</p>
            <p className="text-xs text-obsidian/70 pt-2 border-t border-wine/10">
              <strong className="text-obsidian">Exemplo de Uso:</strong> {item.example}
            </p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-obsidian/70 py-10 text-center">
          Nenhum termo musical corresponde aos filtros atuais.
        </p>
      )}
    </div>
  );
}
