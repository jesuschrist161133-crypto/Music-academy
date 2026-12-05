import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Award, BookOpen, Download, Printer, X } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { formatConfiguredPrice } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderCourseCertificateHtml(params: {
  studentName: string;
  courseTitle: string;
  category: string;
  level: string;
  totalLessons: number;
  completedDate: string;
  certificateCode: string;
}): string {
  const safeStudent = escapeHtml(params.studentName);
  const safeCourse = escapeHtml(params.courseTitle);
  const safeCategory = escapeHtml(params.category);
  const safeLevel = escapeHtml(params.level);
  const safeDate = escapeHtml(params.completedDate);
  const safeCode = escapeHtml(params.certificateCode);

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<title>Certificado de Conclusão — ${safeCourse}</title>
<style>
  @page { size: landscape; margin: 12mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 24px;
    background: #FAF8F3;
    color: #17131A;
    font-family: Georgia, "Times New Roman", serif;
  }
  .certificate {
    max-width: 960px;
    margin: 0 auto;
    padding: 38px 46px;
    background: #F0E9DC;
    border: 6px double #541F32;
    outline: 2px solid #E4C78B;
    outline-offset: -14px;
    text-align: center;
  }
  .header-kicker {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 11px;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: #541F32;
    font-weight: 700;
    margin: 0 0 8px;
  }
  h1 {
    font-size: 36px;
    margin: 0;
    color: #17131A;
    font-weight: normal;
    letter-spacing: 0.04em;
  }
  .divider {
    width: 140px;
    height: 2px;
    background: #E4C78B;
    margin: 18px auto 24px;
  }
  .lead {
    font-size: 16px;
    color: #3a333e;
    margin: 0 0 12px;
  }
  .student-name {
    font-size: 34px;
    color: #541F32;
    margin: 10px 0 18px;
    font-style: italic;
  }
  .course-box {
    max-width: 680px;
    margin: 18px auto 26px;
    padding: 16px 24px;
    background: #FAF8F3;
    border: 1px solid rgba(84, 31, 50, 0.25);
  }
  .course-title {
    font-size: 23px;
    color: #17131A;
    margin: 0 0 6px;
  }
  .course-meta {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 12px;
    color: #541F32;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin: 0;
  }
  .footer-grid {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 24px;
    margin-top: 30px;
    padding-top: 18px;
    border-top: 1px solid rgba(84, 31, 50, 0.22);
    text-align: left;
  }
  .sig-block {
    min-width: 210px;
  }
  .sig-line {
    border-bottom: 1px solid #541F32;
    padding-bottom: 6px;
    font-style: italic;
    font-size: 15px;
    color: #17131A;
  }
  .sig-label {
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: #5a525e;
    margin-top: 6px;
  }
  .seal {
    width: 78px;
    height: 78px;
    flex-shrink: 0;
  }
  .code {
    font-family: ui-monospace, SFMono-Regular, monospace;
    font-size: 11px;
    color: #541F32;
  }
</style>
</head>
<body>
  <div class="certificate">
    <p class="header-kicker">CLASSICAL MUSIC ACADEMY · CONSERVATÓRIO EDITORIAL</p>
    <h1>Certificado de Conclusão</h1>
    <div class="divider"></div>
    <p class="lead">Certificamos, para os devidos fins acadêmicos e culturais, que</p>
    <p class="student-name">${safeStudent}</p>
    <p class="lead">cumpriu integralmente o currículo de estudos musicais e concluiu as ${params.totalLessons} lições do curso</p>
    <div class="course-box">
      <p class="course-title">${safeCourse}</p>
      <p class="course-meta">${safeCategory} · Nível ${safeLevel}</p>
    </div>
    <div class="footer-grid">
      <div class="sig-block">
        <div class="sig-line">Direção Acadêmica · Classical Music Academy</div>
        <div class="sig-label">Emitido em ${safeDate}</div>
      </div>
      <svg class="seal" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="40" cy="40" r="34" fill="#541F32" stroke="#E4C78B" stroke-width="3" />
        <circle cx="40" cy="40" r="27" fill="none" stroke="#E4C78B" stroke-width="1" stroke-dasharray="3 2" />
        <text x="40" y="36" text-anchor="middle" fill="#E4C78B" font-size="18" font-family="serif">𝄞</text>
        <text x="40" y="54" text-anchor="middle" fill="#FAF8F3" font-size="7" font-family="sans-serif" letter-spacing="1.2">ACADEMY</text>
      </svg>
      <div class="sig-block" style="text-align:right">
        <div class="sig-line code">${safeCode}</div>
        <div class="sig-label">Registro Curricular do Aluno</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

const TIER_LABEL: Record<string, string> = {
  FREE: "Gratuito",
  PREMIUM: "Premium",
};

const SUB_STATUS_LABEL: Record<string, string> = {
  ACTIVE: "Ativa",
  INACTIVE: "Inativa",
  PAST_DUE: "Em atraso",
  CANCELED: "Cancelada",
};

const ORDER_STATUS_LABEL: Record<string, string> = {
  PAID: "Pago",
  PENDING: "Pendente",
  CANCELED: "Cancelado",
};

export function LoginPage() {
  const { user, signInWithGoogle } = useAcademy();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  usePageMeta({
    title: "Entrar no Portal do Aluno",
    description: "Entre com sua conta Google na CLASSICAL MUSIC ACADEMY para acompanhar cursos e materiais digitais.",
  });

  useEffect(() => {
    if (user) {
      navigate(user.role === "ADMIN" ? "/admin" : "/dashboard");
    }
  }, [user, navigate]);

  async function handleGoogleLogin() {
    setError("");
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (!res.ok) {
      setError(res.error || "Não foi possível concluir a autenticação com o Google.");
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <div className="p-8 rounded-lg bg-ivory border border-wine/20 space-y-6 text-center">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Acesso à Academia</p>
          <h1 className="font-serif text-3xl text-obsidian">Portal do Estudante</h1>
          <p className="text-xs text-obsidian/75 leading-relaxed">
            Entre com sua conta Google para salvar compositores favoritos, registrar notas de questionários,
            acompanhar o progresso dos cursos e acessar suas edições digitais.
          </p>
        </div>

        {error && <p className="text-xs text-rose-800 bg-rose-50 p-3 rounded border border-rose-200">{error}</p>}

        <button
          type="button"
          disabled={busy}
          onClick={handleGoogleLogin}
          className="w-full py-3.5 px-5 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors disabled:opacity-60 flex items-center justify-center gap-3"
        >
          <span>{busy ? "Conectando ao Google..." : "Entrar com Google"}</span>
        </button>

        <div className="pt-4 border-t border-wine/15 space-y-2">
          <p className="text-[11px] text-obsidian/65">
            Ao entrar, você concorda com nossos{" "}
            <Link to="/terms" className="text-wine underline">
              Termos de Uso
            </Link>{" "}
            e{" "}
            <Link to="/privacy" className="text-wine underline">
              Política de Privacidade (LGPD)
            </Link>
            .
          </p>
          <div>
            <Link to="/admin" className="text-xs text-wine hover:underline">
              Console do Diretor da Academia / Administrador →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const { user, token, firebaseUser, catalog, portal, logout, apiRequest, refreshPortal } = useAcademy();
  const [searchParams, setSearchParams] = useSearchParams();
  const [checkoutBanner, setCheckoutBanner] = useState("");
  const [readerHtml, setReaderHtml] = useState<string | null>(null);
  const [readerTitle, setReaderTitle] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  usePageMeta({
    title: "Portal de Aprendizagem do Aluno",
    description:
      "Portal pessoal de aprendizagem para acompanhar cursos matriculados, avaliações, artigos salvos, materiais digitais e compositores favoritos.",
  });

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    const checkoutState = searchParams.get("checkout") || searchParams.get("order");
    if (!sessionId || !checkoutState || (!token && !firebaseUser)) return;

    let cancelled = false;
    (async () => {
      const res = await apiRequest<{ verified?: boolean; error?: string }>(
        `/api/checkout/verify?session_id=${encodeURIComponent(sessionId)}`
      );
      if (cancelled) return;
      if (res.ok && res.data.verified) {
        setCheckoutBanner("Pagamento confirmado com sucesso! Seus benefícios e materiais digitais já estão liberados.");
        await refreshPortal();
      } else {
        setCheckoutBanner(res.data.error || "Recebemos o retorno do pagamento. Aguardando confirmação.");
      }
      setSearchParams({}, { replace: true });
    })();

    return () => {
      cancelled = true;
    };
  }, [searchParams, setSearchParams, token, firebaseUser, apiRequest, refreshPortal]);

  async function openOrDownloadEdition(slug: string, title: string, downloadOnly: boolean) {
    setDownloadError("");
    let activeToken = token;
    if (firebaseUser) {
      try {
        activeToken = await firebaseUser.getIdToken();
      } catch {
        // use token
      }
    }
    const res = await fetch(`/api/digital-download/${encodeURIComponent(slug)}${downloadOnly ? "?download=1" : ""}`, {
      headers: activeToken ? { Authorization: `Bearer ${activeToken}` } : {},
    });
    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      setDownloadError(errJson.error || "Não foi possível carregar o material digital.");
      return;
    }
    const html = await res.text();
    if (downloadOnly) {
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = `${slug}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
    } else {
      setReaderTitle(title);
      setReaderHtml(html);
    }
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-3xl text-obsidian">Portal de Aprendizagem do Aluno</h1>
        <p className="text-sm text-obsidian/80">
          Entre com sua conta Google para acompanhar cursos, ensaios salvos, materiais digitais, compositores favoritos
          e pontuações nos questionários.
        </p>
        <Link
          to="/login"
          className="inline-block px-6 py-3 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider"
        >
          Entrar com Google
        </Link>
      </div>
    );
  }

  const enrolledCourses = (catalog?.courses || []).filter((c) => portal?.enrolledCourseIds.includes(c.id));
  const favoriteComposers = (catalog?.composers || []).filter((c) => portal?.favoriteComposerIds.includes(c.id));
  const savedArticles = (catalog?.articles || []).filter((a) => portal?.savedArticleIds.includes(a.id));

  const paidProductIds = new Set(
    (portal?.orders || []).filter((o) => o.status === "PAID").map((o) => o.productId)
  );
  const unlockedEditions = (catalog?.products || []).filter(
    (p) =>
      user.role === "ADMIN" ||
      (p.isPremiumFree && user.subscriptionTier === "PREMIUM" && user.subscriptionStatus === "ACTIVE") ||
      paidProductIds.has(p.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-wine/15 pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Conservatório Pessoal</p>
          <h1 className="font-serif text-4xl text-obsidian mt-1">Bem-vindo(a), {user.name}</h1>
          <p className="text-xs text-obsidian/70 mt-1">
            {user.email} · Plano da Conta:{" "}
            <strong className="text-wine">{TIER_LABEL[user.subscriptionTier] ?? user.subscriptionTier}</strong> (
            {SUB_STATUS_LABEL[user.subscriptionStatus] ?? user.subscriptionStatus})
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {user.role === "ADMIN" && (
            <Link
              to="/admin"
              className="px-4 py-2 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider"
            >
              Abrir Console Admin
            </Link>
          )}
          <Link
            to="/membership"
            className="px-4 py-2 rounded border border-wine/30 text-wine text-xs font-semibold uppercase tracking-wider"
          >
            Status da Assinatura
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            className="px-4 py-2 rounded bg-obsidian text-ivory text-xs font-semibold uppercase tracking-wider"
          >
            Sair
          </button>
        </div>
      </div>

      {checkoutBanner && (
        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 text-sm text-emerald-950">
          {checkoutBanner}
        </div>
      )}

      {downloadError && (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-300 text-sm text-rose-900">{downloadError}</div>
      )}

      {/* Materiais Digitais Liberados */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-obsidian">Meus Materiais Digitais Liberados</h2>
          <Link to="/store" className="text-xs text-wine font-semibold hover:underline">
            Explorar Editora Digital →
          </Link>
        </div>
        {unlockedEditions.length === 0 ? (
          <div className="p-6 rounded-lg bg-ivory border border-wine/15 text-sm text-obsidian/75">
            Nenhuma edição digital liberada ainda. Adquira cadernos avulsos na{" "}
            <Link to="/store" className="text-wine underline">
              Loja Digital
            </Link>{" "}
            ou assine o{" "}
            <Link to="/membership" className="text-wine underline">
              Plano Premium
            </Link>{" "}
            para acessar edições incluídas.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {unlockedEditions.map((ed) => (
              <div key={ed.id} className="p-5 rounded-lg bg-ivory border border-wine/20 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-wine font-semibold uppercase tracking-wider">{ed.category}</p>
                  <h3 className="font-serif text-xl text-obsidian mt-1">{ed.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-wine/10">
                  <button
                    type="button"
                    onClick={() => void openOrDownloadEdition(ed.slug, ed.title, false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-wine text-gold text-xs font-semibold hover:bg-obsidian transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Ler / Imprimir PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void openOrDownloadEdition(ed.slug, ed.title, true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-wine/30 text-wine text-xs font-semibold hover:bg-parchment transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Baixar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Cursos Matriculados & Progresso */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-2xl text-obsidian">Cursos Matriculados e Progresso</h2>
          <Link to="/courses" className="text-xs text-wine font-semibold hover:underline">
            Explorar Todos os Cursos →
          </Link>
        </div>
        {enrolledCourses.length === 0 ? (
          <div className="p-6 rounded-lg bg-ivory border border-wine/15 text-sm text-obsidian/75">
            Você ainda não se matriculou em nenhum curso. Visite o{" "}
            <Link to="/courses" className="text-wine underline">
              Catálogo de Cursos Digitais
            </Link>{" "}
            para começar.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {enrolledCourses.map((crs) => {
              const total = crs.modules.reduce((acc, m) => acc + m.lessons.length, 0);
              const doneCount = (portal?.completedLessons || []).filter((l) => l.courseSlug === crs.slug).length;
              const pct = total ? Math.round((doneCount / total) * 100) : 0;
              const isCompleted = total > 0 && doneCount >= total;
              return (
                <div
                  key={crs.id}
                  className="p-6 rounded-lg bg-ivory border border-wine/15 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-obsidian/60">
                        {crs.category} · {crs.level}
                      </p>
                      {isCompleted && (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-semibold">
                          Concluído
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-2xl text-obsidian">{crs.title}</h3>
                    <p className="text-xs text-wine tabular-nums">
                      {doneCount} de {total} aulas concluídas ({pct}%)
                    </p>
                    <div className="w-full h-2 bg-parchment rounded-full overflow-hidden border border-wine/15">
                      <div className="h-full bg-wine" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-wine/10">
                    <Link
                      to={`/courses/${crs.slug}`}
                      className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline"
                    >
                      Acessar Aulas →
                    </Link>
                    {isCompleted && (
                      <button
                        type="button"
                        onClick={() => {
                          const code = `CMA-${crs.slug.slice(0, 6).toUpperCase()}-${user.id.slice(0, 6).toUpperCase()}`;
                          setReaderTitle(`Certificado — ${crs.title}`);
                          setReaderHtml(
                            renderCourseCertificateHtml({
                              studentName: user.name,
                              courseTitle: crs.title,
                              category: crs.category,
                              level: crs.level,
                              totalLessons: total,
                              completedDate: new Date().toLocaleDateString("pt-BR"),
                              certificateCode: code,
                            })
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-obsidian text-gold text-xs font-semibold hover:bg-wine transition-colors"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>Emitir Certificado</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="grid lg:grid-cols-2 gap-8">
        <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-4">
          <h2 className="font-serif text-2xl text-obsidian">Compositores Favoritos</h2>
          {favoriteComposers.length === 0 ? (
            <p className="text-sm text-obsidian/70">
              Nenhum compositor favorito salvo ainda. Explore a{" "}
              <Link to="/composers" className="text-wine underline">
                Biblioteca de Compositores
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-wine/10 text-sm">
              {favoriteComposers.map((c) => (
                <li key={c.id} className="py-2.5 flex items-center justify-between">
                  <Link to={`/composers/${c.slug}`} className="font-semibold text-wine hover:underline">
                    {c.name}
                  </Link>
                  <span className="text-xs text-obsidian/60 tabular-nums">
                    {c.birthYear}–{c.deathYear ?? "Presente"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-4">
          <h2 className="font-serif text-2xl text-obsidian">Artigos Editoriais Salvos</h2>
          {savedArticles.length === 0 ? (
            <p className="text-sm text-obsidian/70">
              Nenhum artigo salvo ainda. Visite a{" "}
              <Link to="/articles" className="text-wine underline">
                Revista da Academia
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-wine/10 text-sm">
              {savedArticles.map((a) => (
                <li key={a.id} className="py-2.5 flex items-center justify-between gap-3">
                  <Link to={`/articles/${a.slug}`} className="font-semibold text-wine hover:underline">
                    {a.title}
                  </Link>
                  <span className="text-xs text-obsidian/60 shrink-0">{a.category}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-4">
          <h2 className="font-serif text-2xl text-obsidian">Histórico de Questionários e Percepção</h2>
          {!portal?.quizAttempts.length ? (
            <p className="text-sm text-obsidian/70">
              Nenhuma avaliação registrada ainda. Visite o{" "}
              <Link to="/interactive" className="text-wine underline">
                Laboratório Interativo
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-wine/10 text-sm">
              {portal.quizAttempts.map((q) => (
                <li key={q.id} className="py-2.5 flex items-center justify-between gap-3">
                  <span className="font-medium text-obsidian">{q.topic}</span>
                  <span className="font-mono text-xs text-wine tabular-nums">
                    {q.score} / {q.total}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="p-6 rounded-lg bg-ivory border border-wine/15 space-y-4">
          <h2 className="font-serif text-2xl text-obsidian">Publicações Digitais e Pedidos</h2>
          {!portal?.orders.length ? (
            <p className="text-sm text-obsidian/70">
              Nenhum pedido de edição digital realizado ainda. Conheça a{" "}
              <Link to="/store" className="text-wine underline">
                Loja Digital
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-wine/10 text-sm">
              {portal.orders.map((o) => (
                <li key={o.id} className="py-2.5 flex items-center justify-between gap-3">
                  <span>{o.productTitle}</span>
                  <span className="font-mono text-xs text-wine tabular-nums">
                    {formatConfiguredPrice(o.amountCents, o.currency)} · {ORDER_STATUS_LABEL[o.status] ?? o.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Leitor Integrado de Material Digital */}
      {readerHtml && (
        <div className="fixed inset-0 z-50 bg-obsidian/80 flex items-center justify-center p-4">
          <div className="bg-ivory border border-gold/40 rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl">
            <div className="bg-obsidian text-ivory px-5 py-3 flex items-center justify-between gap-4">
              <p className="font-serif text-lg text-gold truncate">{readerTitle}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => iframeRef.current?.contentWindow?.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gold text-obsidian text-xs font-semibold"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReaderHtml(null)}
                  aria-label="Fechar leitor"
                  className="p-1.5 rounded border border-gold/30 text-gold hover:bg-wine"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe ref={iframeRef} srcDoc={readerHtml} title={readerTitle} className="w-full h-[75vh] bg-parchment" />
          </div>
        </div>
      )}
    </div>
  );
}

export function UnsubscribePage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [state, setState] = useState<"idle" | "done" | "error">("idle");

  usePageMeta({
    title: "Preferências da Newsletter",
    description: "Cancelar inscrição nos boletins por e-mail da CLASSICAL MUSIC ACADEMY.",
  });

  async function confirmUnsubscribe() {
    const res = await fetch(`/api/newsletter?token=${encodeURIComponent(token)}`, { method: "DELETE" });
    setState(res.ok ? "done" : "error");
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-5">
      <h1 className="font-serif text-3xl text-obsidian">Preferências da Newsletter</h1>
      {!token ? (
        <p className="text-sm text-obsidian/80">Nenhum token de cancelamento foi informado neste endereço.</p>
      ) : state === "done" ? (
        <p className="text-sm text-emerald-800 bg-emerald-50 p-4 rounded border border-emerald-200">
          Sua inscrição nos boletins da CLASSICAL MUSIC ACADEMY foi cancelada com sucesso.
        </p>
      ) : state === "error" ? (
        <p className="text-sm text-rose-800 bg-rose-50 p-4 rounded border border-rose-200">
          Este token de cancelamento é inválido ou já expirou.
        </p>
      ) : (
        <button
          type="button"
          onClick={confirmUnsubscribe}
          className="px-6 py-3 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider"
        >
          Confirmar Cancelamento
        </button>
      )}
    </div>
  );
}
