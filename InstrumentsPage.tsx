import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Volume2 } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { ACADEMY_IMAGES, getInstrumentMedia } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import { playSequence } from "../lib/web-audio.ts";
import { ArchivalPlate, ResilientImage } from "../components/ConservatoryArt.tsx";
import { StaffVisualizer } from "../components/VirtualPiano.tsx";

export function InstrumentsListPage() {
  const { catalog } = useAcademy();
  const [familyFilter, setFamilyFilter] = useState("Todos");

  usePageMeta({
    title: "Biblioteca de Instrumentos Musicais",
    description:
      "Biblioteca organológica cobrindo 17 instrumentos clássicos: piano, violino, viola, violoncelo, contrabaixo, madeiras, metais, harpa, órgão de tubos, violão clássico e percussão.",
  });

  if (!catalog) return null;

  const families = ["Todos", ...Array.from(new Set(catalog.instruments.map((i) => i.family)))];
  const filtered =
    familyFilter === "Todos"
      ? catalog.instruments
      : catalog.instruments.filter((i) => i.family === familyFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="grid lg:grid-cols-12 gap-8 items-center border-b border-wine/15 pb-8">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Organologia e Acústica</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Biblioteca de Instrumentos Musicais</h1>
          <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
            Explore construção, produção sonora, origem histórica, técnicas de execução, extensão em pauta e função
            orquestral de dezessete instrumentos fundamentais da tradição clássica.
          </p>
        </div>
        <div className="lg:col-span-5 h-56 rounded-lg overflow-hidden border border-wine/20">
          <ResilientImage
            src={ACADEMY_IMAGES.violinAtelier}
            alt="Violino clássico artesanal em repouso ao lado de partitura"
            fallbackTitle="Coleção de Organologia"
            fallbackSubtitle="17 Instrumentos Clássicos e Orquestrais"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {families.map((fam) => (
          <button
            type="button"
            key={fam}
            onClick={() => setFamilyFilter(fam)}
            className={`px-4 py-2 rounded text-xs font-medium border transition-colors ${
              familyFilter === fam ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
            }`}
          >
            {fam}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((inst) => {
          const media = getInstrumentMedia(inst.slug);
          return (
            <Link
              key={inst.slug}
              to={`/instruments/${inst.slug}`}
              className="group rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors overflow-hidden flex flex-col justify-between"
            >
              {media ? (
                <div className="relative h-56 bg-obsidian overflow-hidden border-b border-gold/25">
                  <ResilientImage
                    src={media.src}
                    alt={`${inst.name} (${media.credit})`}
                    fallbackTitle={inst.name}
                    fallbackSubtitle={inst.family}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-obsidian/80 border border-gold/30 text-[10px] uppercase tracking-[0.16em] text-gold">
                    {inst.family}
                  </div>
                  <div className="absolute bottom-3 left-4 right-4">
                    <h2 className="font-serif text-2xl text-parchment leading-tight">{inst.name}</h2>
                  </div>
                </div>
              ) : (
                <ArchivalPlate label={inst.name} subtitle={inst.family} kicker={inst.family} className="rounded-none border-0" />
              )}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-3">
                <div className="space-y-1.5">
                  {media && <p className="text-[11px] text-obsidian/55">{media.credit}</p>}
                  <p className="text-sm text-obsidian/80 line-clamp-3 leading-relaxed">{inst.history}</p>
                </div>
                <span className="text-xs font-semibold text-wine pt-2">Explorar Organologia e Ouvir Extensão →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function InstrumentDetailPage() {
  const { slug } = useParams();
  const { catalog } = useAcademy();
  const inst = catalog?.instruments.find((i) => i.slug === slug);

  usePageMeta({
    title: inst ? `${inst.name} · Organologia do Instrumento` : "Ficha do Instrumento",
    description: inst ? inst.history.slice(0, 155) : "Organologia e repertório de instrumento clássico.",
  });

  if (!catalog) return null;
  if (!inst) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-obsidian">Instrumento Não Encontrado</h1>
        <Link to="/instruments" className="text-sm text-wine underline">
          Voltar à Biblioteca de Instrumentos
        </Link>
      </div>
    );
  }

  const media = getInstrumentMedia(inst.slug);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-4 border-b border-wine/15 pb-8">
        <Link to="/instruments" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
          ← Biblioteca de Instrumentos Musicais
        </Link>
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-obsidian/65">{inst.family}</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">{inst.name}</h1>
          </div>
          <div className="md:col-span-5">
            {media ? (
              <figure className="rounded-lg overflow-hidden bg-obsidian border border-gold/30 shadow-sm">
                <div className="h-56 w-full overflow-hidden">
                  <ResilientImage
                    src={media.src}
                    alt={`${inst.name} em acervo museológico`}
                    fallbackTitle={inst.name}
                    fallbackSubtitle={inst.family}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-4 py-2 text-[11px] text-gold/90 bg-obsidian border-t border-gold/20">
                  {media.credit}
                </figcaption>
              </figure>
            ) : (
              <ArchivalPlate label={inst.name} subtitle={inst.family} kicker="Monografia Organológica" />
            )}
          </div>
        </div>
      </div>

      {media && (
        <section className="p-6 rounded-xl bg-obsidian text-ivory border border-gold/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-gold">Demonstração de Extensão e Registro</p>
              <p className="text-sm text-ivory/85 mt-1">{media.rangeDescription}</p>
            </div>
            <button
              type="button"
              onClick={() => playSequence(media.rangeNotes, media.tempoBpm)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-gold text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-ivory transition-colors whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-4 h-4" />
              <span>Ouvir Extensão do Instrumento</span>
            </button>
          </div>
          <StaffVisualizer notes={media.rangeNotes} />
        </section>
      )}

      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-7">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">História do Instrumento</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{inst.history}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Origem e Evolução</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{inst.originEvolution}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Construção e Funcionamento</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{inst.construction}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Produção Sonora</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{inst.soundProduction}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Características Musicais</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{inst.musicalTraits}</p>
          </section>
          <section className="space-y-2">
            <h2 className="font-serif text-2xl text-wine">Participação na Orquestra</h2>
            <p className="text-base text-obsidian/90 leading-relaxed max-w-prose">{inst.orchestralRole}</p>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <h3 className="font-serif text-xl text-obsidian">Técnicas de Execução</h3>
            <ul className="space-y-1.5 text-xs text-obsidian/85 list-disc pl-4">
              {inst.techniques.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <h3 className="font-serif text-xl text-obsidian">Principais Compositores Associados</h3>
            <p className="text-xs text-obsidian/85 leading-relaxed">{inst.associatedComposers.join(" · ")}</p>
          </div>

          <div className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-3">
            <h3 className="font-serif text-xl text-obsidian">Repertório Recomendado</h3>
            <ul className="space-y-1.5 text-xs text-obsidian/85 list-disc pl-4">
              {inst.recommendedRep.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
