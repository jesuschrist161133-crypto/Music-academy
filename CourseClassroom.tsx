import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Lock } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import type { Course } from "../data/types.ts";

export function CourseClassroom({ course }: { course: Course }) {
  const { user, portal, refreshPortal, apiRequest } = useAcademy();
  const [quizChoices, setQuizChoices] = useState<Record<number, number>>({});
  const [notice, setNotice] = useState("");
  const [quizSaved, setQuizSaved] = useState("");

  const isPremiumLocked = course.isPremium && user?.subscriptionTier !== "PREMIUM" && user?.role !== "ADMIN";
  const enrolled = Boolean(portal?.enrolledCourseIds.includes(course.id));
  const completedIds = (portal?.completedLessons || [])
    .filter((l) => l.courseSlug === course.slug)
    .map((l) => l.lessonId);

  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const completedCount = course.modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => completedIds.includes(l.id)).length,
    0
  );
  const pct = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  async function handleEnroll() {
    if (!user) {
      setNotice("Entre pelo Portal do Aluno para matricular-se e salvar seu progresso.");
      return;
    }
    const res = await apiRequest("/api/student/action", {
      method: "POST",
      body: JSON.stringify({ action: "enroll_course", courseId: course.id }),
    });
    if (res.ok) {
      await refreshPortal();
      setNotice("Matrícula confirmada no curso.");
    }
  }

  async function markLessonComplete(lessonId: string) {
    if (!user) {
      setNotice("Entre pelo Portal do Aluno para registrar a conclusão da aula.");
      return;
    }
    const res = await apiRequest("/api/student/action", {
      method: "POST",
      body: JSON.stringify({ action: "complete_lesson", courseSlug: course.slug, lessonId }),
    });
    if (res.ok) {
      await refreshPortal();
      setNotice("");
    }
  }

  async function saveCourseQuiz() {
    if (!user) {
      setQuizSaved("Faça login para salvar o resultado do teste no seu Portal do Aluno.");
      return;
    }
    const score = course.quizQuestions.reduce(
      (acc, q, i) => (quizChoices[i] === q.answerIndex ? acc + 1 : acc),
      0
    );
    const res = await apiRequest("/api/student/action", {
      method: "POST",
      body: JSON.stringify({
        action: "record_quiz",
        topic: `Curso: ${course.title}`,
        score,
        total: course.quizQuestions.length,
      }),
    });
    if (res.ok) {
      await refreshPortal();
      setQuizSaved(`Nota (${score}/${course.quizQuestions.length}) salva no seu portal.`);
    }
  }

  if (isPremiumLocked) {
    return (
      <div className="p-10 rounded-lg bg-obsidian text-ivory border border-gold/35 text-center space-y-4">
        <Lock className="w-8 h-8 text-gold mx-auto" />
        <h3 className="font-serif text-2xl text-gold">Seminário Exclusivo da Assinatura Premium</h3>
        <p className="text-sm text-ivory/80 max-w-lg mx-auto leading-relaxed">
          Este currículo avançado, o material de apoio em partitura e as avaliações corrigidas fazem parte da
          Assinatura Premium da CLASSICAL MUSIC ACADEMY.
        </p>
        <Link
          to="/membership"
          className="inline-block px-6 py-2.5 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-wider hover:bg-ivory transition-colors"
        >
          Explorar Assinatura Premium
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="p-6 rounded-lg bg-ivory border border-wine/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-wine font-semibold">Progresso no Curso</p>
          <p className="text-sm text-obsidian mt-1 tabular-nums">
            {completedCount} de {totalLessons} aulas concluídas ({pct}%)
          </p>
          <div className="w-60 h-2 bg-parchment rounded-full mt-2.5 overflow-hidden border border-wine/15">
            <div className="h-full bg-wine transition-all" style={{ width: `${pct}%` }} />
          </div>
          {notice && <p className="text-xs text-wine mt-2">{notice}</p>}
        </div>
        {!enrolled ? (
          <button
            type="button"
            onClick={handleEnroll}
            className="px-5 py-2.5 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider hover:bg-obsidian transition-colors whitespace-nowrap shrink-0"
          >
            Matricular-se no Curso
          </button>
        ) : (
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-4 py-2 rounded border border-emerald-300 whitespace-nowrap shrink-0">
            <CheckCircle2 className="w-4 h-4" />
            <span>Matriculado</span>
          </div>
        )}
      </div>

      {course.modules.map((mod) => (
        <div key={mod.id} className="rounded-lg border border-wine/20 bg-parchment overflow-hidden">
          <div className="bg-obsidian text-gold px-6 py-3.5 font-serif text-xl">{mod.title}</div>
          <div className="divide-y divide-wine/15">
            {mod.lessons.map((lesson) => {
              const done = completedIds.includes(lesson.id);
              return (
                <div key={lesson.id} className="p-6 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-obsidian">{lesson.title}</h4>
                      <p className="text-xs text-obsidian/60 tabular-nums mt-0.5">Duração: {lesson.duration}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => markLessonComplete(lesson.id)}
                      className={`px-4 py-2 rounded text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                        done
                          ? "bg-emerald-50 border-emerald-700 text-emerald-900"
                          : "border-wine/30 text-wine hover:bg-wine hover:text-gold"
                      }`}
                    >
                      {done ? "Concluída" : "Marcar como Concluída"}
                    </button>
                  </div>
                  <p className="text-sm text-obsidian/85 leading-relaxed max-w-prose">{lesson.content}</p>
                  <p className="text-xs text-wine font-medium">Material Complementar: {lesson.supplement}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {course.quizQuestions.length > 0 && (
        <div className="p-6 rounded-lg bg-ivory border border-wine/20 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] text-wine font-semibold">Avaliação do Curso</span>
            <h3 className="font-serif text-2xl text-obsidian mt-1">Verificação de Compreensão dos Módulos</h3>
          </div>
          {course.quizQuestions.map((q, qi) => (
            <div key={qi} className="space-y-3 pb-4 border-b border-wine/10 last:border-0 last:pb-0">
              <p className="font-serif text-lg text-obsidian">
                {qi + 1}. {q.prompt}
              </p>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, oi) => {
                  const answered = quizChoices[qi] !== undefined;
                  const chosen = quizChoices[qi] === oi;
                  const right = q.answerIndex === oi;
                  return (
                    <button
                      type="button"
                      key={oi}
                      onClick={() => setQuizChoices((p) => ({ ...p, [qi]: oi }))}
                      className={`p-3 rounded text-left text-xs border transition-colors ${
                        !answered
                          ? "bg-parchment border-wine/20 hover:border-wine"
                          : right
                            ? "bg-emerald-50 border-emerald-700 font-semibold text-emerald-950"
                            : chosen
                              ? "bg-rose-50 border-rose-700 text-rose-950"
                              : "bg-parchment/60 border-wine/10 opacity-70"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizChoices[qi] !== undefined && (
                <p className="text-xs text-obsidian/80 bg-parchment p-3 rounded border border-wine/15">
                  <strong>Explicação:</strong> {q.explanation}
                </p>
              )}
            </div>
          ))}
          {Object.keys(quizChoices).length === course.quizQuestions.length && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              {quizSaved && <p className="text-xs text-wine font-medium">{quizSaved}</p>}
              <button
                type="button"
                onClick={saveCourseQuiz}
                className="px-5 py-2.5 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors whitespace-nowrap shrink-0"
              >
                Registrar Resultado no Portal
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
