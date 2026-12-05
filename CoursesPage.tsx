import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Lock } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { ACADEMY_IMAGES } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import { CourseClassroom } from "../components/CourseClassroom.tsx";
import { ResilientImage } from "../components/ConservatoryArt.tsx";

export function CoursesListPage() {
  const { catalog } = useAcademy();
  const [catFilter, setCatFilter] = useState("Todos");

  usePageMeta({
    title: "Academia Digital e Cursos",
    description:
      "Cursos estruturados de música clássica em História da Música, Teoria Musical, Fundamentos de Piano e Violino, Composição, Harmonia, Análise de Partituras e Grandes Compositores.",
  });

  if (!catalog) return null;

  const categories = ["Todos", ...Array.from(new Set(catalog.courses.map((c) => c.category)))];
  const filtered =
    catFilter === "Todos" ? catalog.courses : catalog.courses.filter((c) => c.category === catFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="grid lg:grid-cols-12 gap-8 items-center border-b border-wine/15 pb-8">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Conservatório Digital</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Cursos da Academia</h1>
          <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
            Nove programas estruturados de conservatório com módulos organizados, materiais complementares de estudo,
            questionários avaliativos e acompanhamento de progresso no Portal do Aluno.
          </p>
        </div>
        <div className="lg:col-span-5 h-56 rounded-lg overflow-hidden border border-wine/20">
          <ResilientImage
            src={ACADEMY_IMAGES.conservatoryLibrary}
            alt="Histórica biblioteca de arquivos de conservatório musical europeu"
            fallbackTitle="Currículo da Academia"
            fallbackSubtitle="Nove Cursos Estruturados"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => setCatFilter(c)}
            className={`px-4 py-2 rounded text-xs font-medium border transition-colors ${
              catFilter === c ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((crs) => (
          <Link
            key={crs.slug}
            to={`/courses/${crs.slug}`}
            className="p-6 rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-obsidian/60">
                <span>
                  {crs.category} · {crs.level}
                </span>
                {crs.isPremium && <Lock className="w-3.5 h-3.5 text-wine" />}
              </div>
              <h2 className="font-serif text-2xl text-obsidian leading-snug">{crs.title}</h2>
              <p className="text-sm text-obsidian/80 line-clamp-3 leading-relaxed">{crs.description}</p>
            </div>
            <span className="text-xs font-semibold text-wine pt-2 border-t border-wine/10">
              {crs.isPremium ? "Seminário Premium →" : "Entrar na Sala de Aula →"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CourseDetailPage() {
  const { slug } = useParams();
  const { catalog } = useAcademy();
  const course = catalog?.courses.find((c) => c.slug === slug);

  usePageMeta({
    title: course ? course.title : "Curso da Academia",
    description: course ? course.description : "Curso estruturado da Classical Music Academy.",
    jsonLd: course
      ? {
          "@type": "Course",
          name: course.title,
          description: course.description,
          provider: { "@type": "EducationalOrganization", name: "CLASSICAL MUSIC ACADEMY" },
        }
      : undefined,
  });

  if (!catalog) return null;
  if (!course) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-obsidian">Curso Não Encontrado</h1>
        <Link to="/courses" className="text-sm text-wine underline">
          Voltar para Cursos da Academia
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="space-y-4 border-b border-wine/15 pb-8">
        <Link to="/courses" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
          ← Cursos da Academia
        </Link>
        <p className="text-xs uppercase tracking-[0.2em] text-obsidian/65">
          {course.category} · {course.level} · {course.isPremium ? "Assinatura Premium" : "Acesso Aberto"}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">{course.title}</h1>
        <p className="text-base text-obsidian/85 leading-relaxed max-w-prose">{course.description}</p>

        {course.objectives.length > 0 && (
          <div className="p-5 rounded-lg bg-ivory border border-wine/15 space-y-2">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-wine">Objetivos de Aprendizagem</h2>
            <ul className="space-y-1.5 text-sm text-obsidian/90 list-disc pl-5">
              {course.objectives.map((obj, i) => (
                <li key={i}>{obj}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <CourseClassroom course={course} />
    </div>
  );
}
