import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Volume2, BookOpen, Compass, Music, Layers } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { ACADEMY_IMAGES, formatConfiguredPrice, getComposerPortrait } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import { playChord, playSequence } from "../lib/web-audio.ts";
import { ResilientImage } from "../components/ConservatoryArt.tsx";
import { NewsletterForm } from "../components/NewsletterForm.tsx";
import { AdSlot } from "../components/AdSlot.tsx";

const KNOWLEDGE_CATEGORIES = [
  {
    to: "/composers",
    title: "Biblioteca de Compositores",
    summary: "Dezoito monografias biográficas abrangendo Bach, Mozart, Beethoven, Chopin, Debussy e Rachmaninoff.",
    icon: BookOpen,
  },
  {
    to: "/theory",
    title: "Academia de Teoria Musical",
    summary: "Dezoito módulos em três níveis: da leitura de pentagrama e intervalos ao contraponto fugal e orquestração.",
    icon: Layers,
  },
  {
    to: "/instruments",
    title: "Organologia e Instrumentos",
    summary: "Dezessete instrumentos sinfônicos e solistas detalhando construção, acústica e repertório essencial.",
    icon: Music,
  },
  {
    to: "/scores",
    title: "Partituras em Domínio Público",
    summary: "Edições verificadas do IMSLP e acervos históricos organizadas por compositor, período e dificuldade.",
    icon: Compass,
  },
];

export function HomePage() {
  const { catalog } = useAcademy();
  const [activeAudioDemo, setActiveAudioDemo] = useState<string>("c-major-cadence");

  usePageMeta({
    title: "CLASSICAL MUSIC ACADEMY – A Arte da Música. A Ciência do Som.",
    description:
      "Conservatório digital internacional dedicado à educação em música clássica, biblioteca de compositores, história da música ocidental, teoria, orquestração, cursos e análise de partituras.",
    jsonLd: {
      "@type": "EducationalOrganization",
      name: "CLASSICAL MUSIC ACADEMY",
      slogan: "A ARTE DA MÚSICA. A CIÊNCIA DO SOM.",
    },
  });

  if (!catalog) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="font-serif text-2xl text-wine">Carregando Acervo do Conservatório...</p>
      </div>
    );
  }

  const featuredComposers = catalog.composers.filter((c) => c.featured).slice(0, 6);
  const featuredWorks = catalog.works.filter((w) => w.featured).slice(0, 4);
  const featuredArticles = catalog.articles.filter((a) => a.featured).slice(0, 3);
  const featuredCourses = catalog.courses.filter((c) => c.featured).slice(0, 3);

  function triggerAcousticSample(kind: string) {
    setActiveAudioDemo(kind);
    if (kind === "c-major-cadence") {
      playSequence(["C4", "F4", "G4", "B4", "C5"], 92);
    } else if (kind === "tristan-sonority") {
      playChord(["F3", "B3", "D#4", "G#4"], 1.8);
    } else {
      playSequence(["C#5", "B4", "A#4", "A4", "G#4", "G4"], 84);
    }
  }

  return (
    <div>
      {/* 1. Seção Cinematográfica de Abertura */}
      <section className="relative bg-obsidian text-ivory overflow-hidden border-b border-gold/25">
        <div className="absolute inset-0">
          <ResilientImage
            src={ACADEMY_IMAGES.heroHall}
            alt="Histórica sala de concertos clássica europeia com piano de cauda no palco"
            fallbackTitle="CLASSICAL MUSIC ACADEMY"
            fallbackSubtitle="A ARTE DA MÚSICA. A CIÊNCIA DO SOM."
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-gold font-medium">
              Conservatório Digital Internacional · Currículo Acadêmico Estruturado
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-parchment font-semibold leading-[1.08] max-w-3xl">
              A ARTE DA MÚSICA. A CIÊNCIA DO SOM.
            </h1>
            <p className="text-base sm:text-lg text-ivory/85 max-w-2xl leading-relaxed">
              Bem-vindo à <strong className="text-gold font-semibold">CLASSICAL MUSIC ACADEMY</strong> — uma biblioteca
              internacional de pesquisa, academia de teoria musical e instituição de ensino digital dedicada à música
              erudita ocidental, do cantochão gregoriano à escrita orquestral contemporânea.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-gold text-obsidian font-semibold text-sm hover:bg-ivory transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explorar a Academia</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/composers"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded border border-gold/45 text-gold text-sm hover:bg-wine/60 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Acervo de Compositores</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 bg-obsidian/80 border border-gold/25 rounded-lg p-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Acervo do Conservatório</p>
            <dl className="divide-y divide-gold/15 text-sm">
              <div className="py-2.5 flex justify-between">
                <dt className="text-ivory/75">Monografias de Compositores</dt>
                <dd className="font-mono tabular-nums text-gold">{catalog.composers.length}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-ivory/75">Módulos de Teoria (3 Níveis)</dt>
                <dd className="font-mono tabular-nums text-gold">{catalog.theory.length}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-ivory/75">Instrumentos Orquestrais e Solo</dt>
                <dd className="font-mono tabular-nums text-gold">{catalog.instruments.length}</dd>
              </div>
              <div className="py-2.5 flex justify-between">
                <dt className="text-ivory/75">Cursos Estruturados da Academia</dt>
                <dd className="font-mono tabular-nums text-gold">{catalog.courses.length}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2. Categorias de Conhecimento Musical */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-wine/15">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Departamentos de Estudo</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-obsidian mt-1">
              Disciplinas Fundamentais do Saber Musical
            </h2>
          </div>
          <Link to="/search" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
            Pesquisar em Todo o Acervo →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KNOWLEDGE_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.to}
                to={cat.to}
                className="group p-6 rounded-lg bg-ivory border border-wine/15 hover:border-wine/50 transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <Icon className="w-5 h-5 text-wine" />
                  <h3 className="font-serif text-2xl text-obsidian group-hover:text-wine transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-obsidian/75 leading-relaxed">{cat.summary}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-wine">Acessar Departamento →</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Compositores em Destaque */}
      <section className="bg-ivory border-y border-wine/15 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-wine/15">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Mestres do Cânone</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-obsidian mt-1">Compositores em Destaque</h2>
            </div>
            <Link to="/composers" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
              Ver Todos os {catalog.composers.length} Compositores →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredComposers.map((c) => {
              const era = catalog.periods.find((p) => p.slug === c.periodSlug);
              const portrait = getComposerPortrait(c.slug);
              return (
                <Link
                  key={c.slug}
                  to={`/composers/${c.slug}`}
                  className="group p-6 rounded-lg bg-parchment border border-wine/15 hover:border-wine transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start gap-4">
                    {portrait && (
                      <div className="w-16 h-20 rounded overflow-hidden border border-gold/35 bg-obsidian shrink-0">
                        <ResilientImage
                          src={portrait.src}
                          alt={`Retrato de ${c.name}`}
                          fallbackTitle={c.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-xs text-obsidian/60 tabular-nums">
                        {era?.name || c.periodSlug} · {c.nationality} · {c.birthYear}–{c.deathYear ?? "Presente"}
                      </p>
                      <h3 className="font-serif text-2xl text-obsidian group-hover:text-wine transition-colors mt-1 leading-tight">
                        {c.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-obsidian/80 line-clamp-3 leading-relaxed">{c.biography}</p>
                  <p className="text-xs font-semibold text-wine pt-2 border-t border-wine/10">
                    Ler Biografia e Guia de Audição →
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Grandes Obras e Análise de Partituras */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 rounded-lg overflow-hidden border border-wine/20 min-h-[320px]">
            <ResilientImage
              src={ACADEMY_IMAGES.manuscriptScore}
              alt="Partitura orquestral do século XVIII aberta sobre estante de madeira esculpida"
              fallbackTitle="Acervo de Grandes Obras"
              fallbackSubtitle="Sinfonias, Concertos, Sonatas e Fugas"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="border-b border-wine/15 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Repertório Fundamental</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian mt-1">
                  Grandes Obras e Análise Estrutural
                </h2>
              </div>
              <Link to="/works" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
                Todas as {catalog.works.length} Obras-Primas →
              </Link>
            </div>

            <div className="divide-y divide-wine/15">
              {featuredWorks.map((w) => {
                const comp = catalog.composers.find((c) => c.slug === w.composerSlug);
                return (
                  <Link
                    key={w.slug}
                    to={`/works/${w.slug}`}
                    className="py-4 block group hover:bg-ivory/70 px-3 -mx-3 rounded transition-colors"
                  >
                    <p className="text-xs text-obsidian/60">
                      {w.form} · {comp?.name || w.composerSlug} · {w.yearComposed} · {w.keySignature}
                    </p>
                    <h3 className="font-serif text-xl text-obsidian group-hover:text-wine transition-colors mt-1">
                      {w.title}
                    </h3>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Prévia Interativa de Aprendizagem (Laboratório Web Audio ao Vivo) */}
      <section className="bg-obsidian text-ivory border-y border-gold/25 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-gold font-semibold">Laboratório Interativo</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-parchment">
              Treine sua Percepção e Domine a Teoria Musical
            </h2>
            <p className="text-sm text-ivory/80 leading-relaxed max-w-xl">
              Ouça sonoridades harmônicas reais sintetizadas diretamente pela Web Audio API, pratique reconhecimento de
              intervalos e tríades, revise cartões de catálogos e salve suas avaliações no Portal do Aluno.
            </p>
            <div className="pt-2">
              <Link
                to="/interactive"
                className="inline-flex items-center gap-2 px-5 py-3 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-ivory transition-colors"
              >
                <span>Abrir Laboratório Interativo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 rounded-lg bg-wine/35 border border-gold/30 space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Demonstração Acústica ao Vivo</p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { id: "c-major-cadence", title: "Cadência", desc: "Dó – Fá – Sol – Si – Dó" },
                { id: "tristan-sonority", title: "Acorde Cromático", desc: "Fá – Si – Ré# – Sol#" },
                { id: "faun-arabesque", title: "Linha de Debussy", desc: "Trítono Dó#5 a Sol 4" },
              ].map((demo) => (
                <button
                  type="button"
                  key={demo.id}
                  onClick={() => triggerAcousticSample(demo.id)}
                  className={`p-4 rounded text-left border transition-colors ${
                    activeAudioDemo === demo.id
                      ? "bg-obsidian border-gold text-gold"
                      : "bg-obsidian/55 border-gold/25 text-ivory hover:border-gold/60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif text-lg">{demo.title}</span>
                    <Volume2 className="w-4 h-4 text-gold shrink-0" />
                  </div>
                  <p className="text-xs font-mono text-ivory/75">{demo.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Prévia da Linha do Tempo Histórica */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-wine/15">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Evolução Cronológica</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-obsidian mt-1">
              História da Música Ocidental (c. 500 – Presente)
            </h2>
          </div>
          <Link to="/history" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
            Explorar Linha do Tempo Interativa →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {catalog.periods.map((p) => (
            <Link
              key={p.slug}
              to={`/history?era=${p.slug}`}
              className="p-5 rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors space-y-2"
            >
              <p className="text-xs font-mono text-wine tabular-nums">{p.yearRange}</p>
              <h3 className="font-serif text-2xl text-obsidian">{p.name}</h3>
              <p className="text-xs text-obsidian/75 line-clamp-2 leading-relaxed">{p.historicalContext}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Cursos em Destaque e Artigos Educacionais Populares */}
      <section className="bg-ivory border-y border-wine/15 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-wine/15">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Conservatório Digital</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian mt-1">Cursos em Destaque</h2>
              </div>
              <Link to="/courses" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
                Ver Todos os {catalog.courses.length} Cursos →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredCourses.map((crs) => (
                <Link
                  key={crs.slug}
                  to={`/courses/${crs.slug}`}
                  className="p-6 rounded-lg bg-parchment border border-wine/15 hover:border-wine transition-colors flex flex-col justify-between space-y-4"
                >
                  <div>
                    <p className="text-xs text-obsidian/60">
                      {crs.category} · {crs.level} · {crs.isPremium ? "Premium" : "Acesso Aberto"}
                    </p>
                    <h3 className="font-serif text-2xl text-obsidian mt-1.5">{crs.title}</h3>
                    <p className="text-sm text-obsidian/80 mt-2 line-clamp-3 leading-relaxed">{crs.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-wine">Entrar na Sala de Aula →</span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-wine/15">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Revista Editorial</p>
                <h2 className="font-serif text-3xl sm:text-4xl text-obsidian mt-1">Artigos Educacionais Populares</h2>
              </div>
              <Link to="/articles" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
                Ler Todos os Ensaios →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="p-6 rounded-lg bg-parchment border border-wine/15 hover:border-wine transition-colors flex flex-col justify-between space-y-4"
                >
                  <div>
                    <p className="text-xs text-obsidian/60">
                      {art.category} ·{" "}
                      {new Date(art.createdAt).toLocaleDateString("pt-BR", { month: "short", year: "numeric" })}
                    </p>
                    <h3 className="font-serif text-2xl text-obsidian mt-1.5 leading-snug">{art.title}</h3>
                    <p className="text-sm text-obsidian/80 mt-2 line-clamp-3 leading-relaxed">{art.excerpt}</p>
                  </div>
                  <span className="text-xs font-semibold text-wine">Ler Ensaio Completo →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AdSlot slotId="home-editorial-banner" />
      </div>

      {/* 8. Assinatura Premium e Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 p-8 rounded-lg bg-wine text-ivory border border-gold/30 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Assinatura da Academia</p>
            <h2 className="font-serif text-3xl text-parchment">Desbloqueie o Conservatório Completo</h2>
            <p className="text-sm text-ivory/85 leading-relaxed">
              Tenha acesso aos seminários avançados de contraponto e orquestração, laboratórios de leitura de grade,
              guias aprofundados de estudo e publicações digitais incluídas na membresia.
            </p>
            <p className="text-xs font-mono text-gold pt-2">
              Mensal: {formatConfiguredPrice(catalog.settings.premiumMonthlyPriceCents, catalog.settings.currency)}
            </p>
          </div>
          <Link
            to="/membership"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-ivory transition-colors"
          >
            <span>Comparar Planos Gratuito e Premium</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="lg:col-span-7 p-8 rounded-lg bg-obsidian text-ivory border border-gold/25 flex flex-col justify-between space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Boletim Internacional</p>
            <h2 className="font-serif text-3xl text-parchment">Inscreva-se na Newsletter da Academia</h2>
            <p className="text-sm text-ivory/80 leading-relaxed">
              Receba novos ensaios musicológicos, retratos de compositores, lançamentos de cursos e recomendações
              comentadas de audição erudita.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
