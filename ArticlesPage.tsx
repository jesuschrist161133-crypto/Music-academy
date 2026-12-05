import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAcademy } from "../lib/academy-context.tsx";
import { usePageMeta } from "../lib/seo.ts";
import { SaveFavoriteButton } from "../components/SaveFavoriteButton.tsx";
import { AdSlot } from "../components/AdSlot.tsx";

export function ArticlesListPage() {
  const { catalog } = useAcademy();
  const [categoryFilter, setCategoryFilter] = useState("Todas");

  usePageMeta({
    title: "Centro Editorial e Revista",
    description:
      "Ensaios acadêmicos sobre história da música, biografias de compositores, curiosidades musicais, descobertas históricas, análises de obras e evolução dos instrumentos.",
  });

  if (!catalog) return null;

  const categories = ["Todas", ...Array.from(new Set(catalog.articles.map((a) => a.category)))];
  const filtered =
    categoryFilter === "Todas"
      ? catalog.articles
      : catalog.articles.filter((a) => a.category === categoryFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="border-b border-wine/15 pb-6 space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Publicações Editoriais</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Revista da Academia</h1>
        <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
          Ensaios extensos e notas musicológicas abrangendo biografias de compositores, descobertas históricas,
          estudos analíticos de partituras e organologia.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            className={`px-4 py-2 rounded text-xs font-medium border transition-colors ${
              categoryFilter === cat ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {filtered.map((art) => (
          <Link
            key={art.slug}
            to={`/articles/${art.slug}`}
            className="p-7 rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <p className="text-xs text-obsidian/60">
                {art.category} · {new Date(art.createdAt).toLocaleDateString("pt-BR", { month: "long", day: "numeric", year: "numeric" })} · {art.tags.join(" / ")}
              </p>
              <h2 className="font-serif text-3xl text-obsidian leading-snug">{art.title}</h2>
              <p className="text-sm text-obsidian/80 leading-relaxed">{art.excerpt}</p>
            </div>
            <span className="text-xs font-semibold text-wine pt-2 border-t border-wine/10">Ler Ensaio Completo →</span>
          </Link>
        ))}
      </div>

      <AdSlot slotId="editorial-journal-footer" />
    </div>
  );
}

export function ArticleDetailPage() {
  const { slug } = useParams();
  const { catalog } = useAcademy();
  const article = catalog?.articles.find((a) => a.slug === slug);

  usePageMeta({
    title: article ? article.title : "Ensaio Editorial",
    description: article ? article.excerpt : "Ensaio editorial da CLASSICAL MUSIC ACADEMY.",
    jsonLd: article
      ? {
          "@type": "Article",
          headline: article.title,
          datePublished: article.createdAt,
          articleSection: article.category,
        }
      : undefined,
  });

  if (!catalog) return null;
  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-obsidian">Artigo Não Encontrado</h1>
        <Link to="/articles" className="text-sm text-wine underline">
          Voltar à Revista da Academia
        </Link>
      </div>
    );
  }

  const related = catalog.articles.filter((a) => article.relatedSlugs.includes(a.slug));

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-4 border-b border-wine/15 pb-8">
        <Link to="/articles" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
          ← Revista da Academia
        </Link>
        <p className="text-xs uppercase tracking-[0.18em] text-obsidian/65">
          {article.category} ·{" "}
          {new Date(article.createdAt).toLocaleDateString("pt-BR", { month: "long", day: "numeric", year: "numeric" })} ·{" "}
          {article.tags.join(" · ")}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian leading-tight">{article.title}</h1>
        <p className="text-base text-obsidian/80 italic font-serif text-xl">{article.excerpt}</p>
        <SaveFavoriteButton kind="article" targetId={article.id} />
      </div>

      <div className="space-y-6 max-w-prose">
        {article.content.split("\n\n").map((para, idx) => (
          <p
            key={idx}
            className={`text-base text-obsidian/90 leading-[1.8] ${
              idx === 0
                ? "first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-wine"
                : ""
            }`}
          >
            {para}
          </p>
        ))}
      </div>

      <AdSlot slotId="article-reading-slot" />

      {related.length > 0 && (
        <section className="pt-8 border-t border-wine/15 space-y-4">
          <h2 className="font-serif text-2xl text-obsidian">Ensaios Relacionados</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/articles/${r.slug}`}
                className="p-5 rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors space-y-1.5"
              >
                <p className="text-xs text-obsidian/60">{r.category}</p>
                <h3 className="font-serif text-xl text-obsidian">{r.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
