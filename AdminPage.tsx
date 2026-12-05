import React, { useCallback, useEffect, useState } from "react";
import { useAcademy } from "../lib/academy-context.tsx";
import { formatConfiguredPrice } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import type {
  Article,
  AuthUser,
  Composer,
  ContactMessage,
  Course,
  DigitalProduct,
  GreatWork,
  SiteSettings,
} from "../data/types.ts";

interface AdminOverview {
  users: AuthUser[];
  articles: Article[];
  courses: Course[];
  composers: Composer[];
  works: GreatWork[];
  products: DigitalProduct[];
  subscribers: { id: string; email: string; interests: string[]; active: boolean; createdAt: string }[];
  contactMessages: ContactMessage[];
  settings: SiteSettings;
  stats: {
    totalUsers: number;
    premiumMembers: number;
    activeSubscribers: number;
    publishedArticles: number;
    totalCourses: number;
    totalComposers: number;
    totalWorks: number;
    totalOrders: number;
  };
}

const PERIOD_OPTIONS: { slug: string; label: string }[] = [
  { slug: "medieval", label: "Medieval" },
  { slug: "renaissance", label: "Renascimento" },
  { slug: "baroque", label: "Barroco" },
  { slug: "classical", label: "Período Clássico" },
  { slug: "romantic", label: "Romantismo" },
  { slug: "impressionist", label: "Impressionismo" },
  { slug: "modern", label: "Música Moderna" },
  { slug: "contemporary", label: "Música Contemporânea" },
];

const CURRENCY_OPTIONS = [
  { code: "BRL", label: "Real Brasileiro (BRL)" },
  { code: "USD", label: "Dólar Americano (USD)" },
  { code: "EUR", label: "Euro (EUR)" },
];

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

const ROLE_LABEL: Record<string, string> = {
  ADMIN: "Administrador",
  STUDENT: "Estudante",
};

export function AdminPage() {
  const { user, setSession, signInWithGoogle, apiRequest, refreshCatalog } = useAcademy();
  const [adminStatus, setAdminStatus] = useState<{
    envPasscodeConfigured: boolean;
    adminClaimed: boolean;
    requiresInitialClaim: boolean;
  } | null>(null);

  // Passcode Fallback state
  const [envPasscode, setEnvPasscode] = useState("");
  const [authError, setAuthError] = useState("");

  // Console state
  const [tab, setTab] = useState<
    "overview" | "articles" | "catalog" | "pricing" | "users" | "newsletter" | "messages"
  >("overview");
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [toast, setToast] = useState("");

  // Forms
  const [artTitle, setArtTitle] = useState("");
  const [artCat, setArtCat] = useState("História da Música");
  const [artTags, setArtTags] = useState("Clássico, Estudo de Partitura");
  const [artExcerpt, setArtExcerpt] = useState("");
  const [artContent, setArtContent] = useState("");

  const [compName, setCompName] = useState("");
  const [compBirth, setCompBirth] = useState("1820");
  const [compDeath, setCompDeath] = useState("");
  const [compNat, setCompNat] = useState("Francês");
  const [compPeriod, setCompPeriod] = useState("romantic");
  const [compBio, setCompBio] = useState("");

  const [workTitle, setWorkTitle] = useState("");
  const [workForm, setWorkForm] = useState("Sinfonia");
  const [workComposer, setWorkComposer] = useState("ludwig-van-beethoven");
  const [workYear, setWorkYear] = useState("1824");
  const [workKey, setWorkKey] = useState("Ré menor");
  const [workAnalysis, setWorkAnalysis] = useState("");

  const [courseTitle, setCourseTitle] = useState("");
  const [courseCat, setCourseCat] = useState("Teoria Musical");
  const [courseLevel, setCourseLevel] = useState("Intermediário");
  const [coursePremium, setCoursePremium] = useState(false);
  const [courseDesc, setCourseDesc] = useState("");

  const [currency, setCurrency] = useState("BRL");
  const [applyCurrencyToProducts, setApplyCurrencyToProducts] = useState(true);
  const [monthlyPrice, setMonthlyPrice] = useState("");
  const [annualPrice, setAnnualPrice] = useState("");
  const [adsenseEnabled, setAdsenseEnabled] = useState(false);

  usePageMeta({
    title: "Console de Administração",
    description:
      "Administração da CLASSICAL MUSIC ACADEMY, publicação editorial, configuração de moedas/preços e gestão de usuários.",
  });

  const loadAdminOverview = useCallback(async () => {
    if (!user || user.role !== "ADMIN") return;
    const res = await apiRequest<AdminOverview>("/api/admin/overview");
    if (res.ok) {
      setOverview(res.data);
      setCurrency(res.data.settings.currency || "BRL");
      setMonthlyPrice(
        res.data.settings.premiumMonthlyPriceCents
          ? (res.data.settings.premiumMonthlyPriceCents / 100).toFixed(2)
          : ""
      );
      setAnnualPrice(
        res.data.settings.premiumAnnualPriceCents
          ? (res.data.settings.premiumAnnualPriceCents / 100).toFixed(2)
          : ""
      );
      setAdsenseEnabled(res.data.settings.adsenseEnabled);
    }
  }, [user, apiRequest]);

  useEffect(() => {
    fetch("/api/auth/admin-status")
      .then((r) => r.json())
      .then((d) => setAdminStatus(d))
      .catch(() => null);
  }, [user]);

  useEffect(() => {
    loadAdminOverview();
  }, [loadAdminOverview]);

  async function submitPasscode(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/auth/claim-admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "env_passcode", passcode: envPasscode }),
    });
    const json = await res.json();
    if (!res.ok) {
      setAuthError(json.error || "Não foi possível autenticar o administrador.");
    } else {
      setSession(json.user, json.token);
    }
  }

  async function adminPost(entity: string, data: Record<string, unknown>, successMsg: string) {
    setToast("");
    const res = await apiRequest<{ error?: string }>("/api/admin/manage", {
      method: "POST",
      body: JSON.stringify({ entity, data }),
    });
    if (res.ok) {
      setToast(successMsg);
      await loadAdminOverview();
      await refreshCatalog();
    } else {
      setToast(res.data.error || "A operação falhou.");
    }
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="p-8 rounded-lg bg-ivory border border-wine/20 space-y-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">Governança da Academia</p>
            <h1 className="font-serif text-3xl text-obsidian">Autenticação de Administrador</h1>
            <p className="text-xs text-obsidian/75 leading-relaxed pt-1">
              Entre com sua conta Google de direção ou informe o código administrativo configurado no servidor.
            </p>
          </div>

          <button
            type="button"
            onClick={async () => {
              setAuthError("");
              const r = await signInWithGoogle();
              if (!r.ok && r.error) setAuthError(r.error);
            }}
            className="w-full py-3 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider hover:bg-obsidian transition-colors"
          >
            Entrar com Conta Google de Administrador
          </button>

          {adminStatus?.envPasscodeConfigured && (
            <form onSubmit={submitPasscode} className="space-y-4 pt-4 border-t border-wine/15">
              <div className="space-y-1">
                <label className="block text-xs font-semibold">Código de Acesso do Servidor (ADMIN_PASSCODE)</label>
                <input
                  type="password"
                  required
                  value={envPasscode}
                  onChange={(e) => setEnvPasscode(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-parchment border border-wine/25 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors"
              >
                Verificar Código de Acesso
              </button>
            </form>
          )}

          {authError && <p className="text-xs text-rose-800">{authError}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div className="border-b border-wine/15 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Direção e Governança Editorial</p>
          <h1 className="font-serif text-4xl text-obsidian mt-1">Console de Administração</h1>
        </div>
        {toast && (
          <p className="text-xs bg-emerald-50 text-emerald-900 border border-emerald-300 px-4 py-2 rounded">
            {toast}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "overview", label: "Estatísticas" },
          { id: "articles", label: "CMS de Artigos" },
          { id: "catalog", label: "Compositores, Obras e Cursos" },
          { id: "pricing", label: "Moedas, Preços e Stripe" },
          { id: "users", label: "Usuários e Assinaturas" },
          { id: "newsletter", label: "Newsletter" },
          { id: "messages", label: "Mensagens de Contato" },
        ].map((t) => (
          <button
            type="button"
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider border transition-colors ${
              tab === t.id ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {overview && tab === "overview" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "Contas Registradas", value: overview.stats.totalUsers },
            { label: "Membros Premium", value: overview.stats.premiumMembers },
            { label: "Assinantes Ativos na Newsletter", value: overview.stats.activeSubscribers },
            { label: "Artigos Publicados", value: overview.stats.publishedArticles },
            { label: "Cursos Estruturados", value: overview.stats.totalCourses },
            { label: "Monografias de Compositores", value: overview.stats.totalComposers },
            { label: "Obras Analisadas", value: overview.stats.totalWorks },
            { label: "Pedidos de Produtos", value: overview.stats.totalOrders },
          ].map((stat) => (
            <div key={stat.label} className="p-5 rounded-lg bg-ivory border border-wine/15">
              <p className="text-xs text-obsidian/65">{stat.label}</p>
              <p className="font-serif text-3xl text-wine tabular-nums mt-1">{stat.value}</p>
            </div>
          ))}
        </div>
      )}

      {overview && tab === "articles" && (
        <div className="grid lg:grid-cols-12 gap-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await adminPost(
                "article",
                {
                  title: artTitle,
                  category: artCat,
                  tags: artTags,
                  excerpt: artExcerpt,
                  content: artContent,
                  published: true,
                },
                "Artigo editorial publicado."
              );
              setArtTitle("");
              setArtExcerpt("");
              setArtContent("");
            }}
            className="lg:col-span-6 p-6 rounded-lg bg-ivory border border-wine/20 space-y-4"
          >
            <h2 className="font-serif text-2xl text-obsidian">Publicar ou Atualizar Artigo</h2>
            <input
              required
              value={artTitle}
              onChange={(e) => setArtTitle(e.target.value)}
              placeholder="Título do Artigo"
              className="w-full px-3.5 py-2.5 rounded bg-parchment border border-wine/20 text-sm"
            />
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                required
                value={artCat}
                onChange={(e) => setArtCat(e.target.value)}
                placeholder="Categoria"
                className="px-3.5 py-2.5 rounded bg-parchment border border-wine/20 text-sm"
              />
              <input
                value={artTags}
                onChange={(e) => setArtTags(e.target.value)}
                placeholder="Tags separadas por vírgula"
                className="px-3.5 py-2.5 rounded bg-parchment border border-wine/20 text-sm"
              />
            </div>
            <input
              required
              value={artExcerpt}
              onChange={(e) => setArtExcerpt(e.target.value)}
              placeholder="Resumo curto introdutório"
              className="w-full px-3.5 py-2.5 rounded bg-parchment border border-wine/20 text-sm"
            />
            <textarea
              required
              rows={5}
              value={artContent}
              onChange={(e) => setArtContent(e.target.value)}
              placeholder="Texto completo do ensaio editorial..."
              className="w-full px-3.5 py-2.5 rounded bg-parchment border border-wine/20 text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider"
            >
              Publicar Artigo
            </button>
          </form>

          <div className="lg:col-span-6 p-6 rounded-lg bg-ivory border border-wine/20 space-y-4">
            <h2 className="font-serif text-2xl text-obsidian">Artigos Publicados ({overview.articles.length})</h2>
            <ul className="divide-y divide-wine/10 text-sm max-h-[420px] overflow-y-auto">
              {overview.articles.map((a) => (
                <li key={a.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-obsidian">{a.title}</p>
                    <p className="text-xs text-obsidian/60">{a.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setArtTitle(a.title);
                      setArtCat(a.category);
                      setArtTags(a.tags.join(", "));
                      setArtExcerpt(a.excerpt);
                      setArtContent(a.content);
                    }}
                    className="text-xs text-wine font-semibold hover:underline shrink-0"
                  >
                    Editar
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {overview && tab === "catalog" && (
        <div className="grid lg:grid-cols-3 gap-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await adminPost(
                "composer",
                {
                  name: compName,
                  birthYear: compBirth,
                  deathYear: compDeath || null,
                  nationality: compNat,
                  periodSlug: compPeriod,
                  biography: compBio,
                },
                "Compositor adicionado ao arquivo."
              );
              setCompName("");
              setCompBio("");
            }}
            className="p-6 rounded-lg bg-ivory border border-wine/20 space-y-3"
          >
            <h2 className="font-serif text-2xl text-obsidian">Adicionar Compositor</h2>
            <input
              required
              value={compName}
              onChange={(e) => setCompName(e.target.value)}
              placeholder="Nome Completo do Compositor"
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                type="number"
                value={compBirth}
                onChange={(e) => setCompBirth(e.target.value)}
                placeholder="Ano de Nascimento"
                className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
              />
              <input
                type="number"
                value={compDeath}
                onChange={(e) => setCompDeath(e.target.value)}
                placeholder="Falecimento (opc.)"
                className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
              />
            </div>
            <input
              required
              value={compNat}
              onChange={(e) => setCompNat(e.target.value)}
              placeholder="Nacionalidade"
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <select
              value={compPeriod}
              onChange={(e) => setCompPeriod(e.target.value)}
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            >
              {PERIOD_OPTIONS.map((p) => (
                <option key={p.slug} value={p.slug}>
                  Período: {p.label}
                </option>
              ))}
            </select>
            <textarea
              required
              rows={3}
              value={compBio}
              onChange={(e) => setCompBio(e.target.value)}
              placeholder="Biografia histórica..."
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <button type="submit" className="w-full py-2.5 rounded bg-wine text-gold text-xs font-semibold uppercase">
              Salvar Compositor
            </button>
          </form>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await adminPost(
                "work",
                {
                  title: workTitle,
                  form: workForm,
                  composerSlug: workComposer,
                  yearComposed: workYear,
                  keySignature: workKey,
                  musicalAnalysis: workAnalysis,
                },
                "Composição registrada."
              );
              setWorkTitle("");
              setWorkAnalysis("");
            }}
            className="p-6 rounded-lg bg-ivory border border-wine/20 space-y-3"
          >
            <h2 className="font-serif text-2xl text-obsidian">Registrar Composição</h2>
            <input
              required
              value={workTitle}
              onChange={(e) => setWorkTitle(e.target.value)}
              placeholder="Título da Obra"
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <select
              value={workComposer}
              onChange={(e) => setWorkComposer(e.target.value)}
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            >
              {overview.composers.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                value={workForm}
                onChange={(e) => setWorkForm(e.target.value)}
                placeholder="Forma (Sinfonia, Sonata)"
                className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
              />
              <input
                required
                value={workYear}
                onChange={(e) => setWorkYear(e.target.value)}
                placeholder="Ano"
                className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
              />
            </div>
            <input
              required
              value={workKey}
              onChange={(e) => setWorkKey(e.target.value)}
              placeholder="Tonalidade"
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <textarea
              required
              rows={3}
              value={workAnalysis}
              onChange={(e) => setWorkAnalysis(e.target.value)}
              placeholder="Análise musical..."
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <button type="submit" className="w-full py-2.5 rounded bg-wine text-gold text-xs font-semibold uppercase">
              Salvar Composição
            </button>
          </form>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await adminPost(
                "course",
                {
                  title: courseTitle,
                  category: courseCat,
                  level: courseLevel,
                  isPremium: coursePremium,
                  description: courseDesc,
                },
                "Curso criado na academia."
              );
              setCourseTitle("");
              setCourseDesc("");
            }}
            className="p-6 rounded-lg bg-ivory border border-wine/20 space-y-3"
          >
            <h2 className="font-serif text-2xl text-obsidian">Criar Curso</h2>
            <input
              required
              value={courseTitle}
              onChange={(e) => setCourseTitle(e.target.value)}
              placeholder="Título do Curso"
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                value={courseCat}
                onChange={(e) => setCourseCat(e.target.value)}
                placeholder="Categoria"
                className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
              />
              <input
                required
                value={courseLevel}
                onChange={(e) => setCourseLevel(e.target.value)}
                placeholder="Nível"
                className="px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
              />
            </div>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={coursePremium}
                onChange={(e) => setCoursePremium(e.target.checked)}
              />
              <span>Exigir Assinatura Premium</span>
            </label>
            <textarea
              required
              rows={3}
              value={courseDesc}
              onChange={(e) => setCourseDesc(e.target.value)}
              placeholder="Visão geral do curso..."
              className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-xs"
            />
            <button type="submit" className="w-full py-2.5 rounded bg-wine text-gold text-xs font-semibold uppercase">
              Criar Curso
            </button>
          </form>
        </div>
      )}

      {overview && tab === "pricing" && (
        <div className="space-y-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await adminPost(
                "settings",
                {
                  premiumMonthlyPriceCents: monthlyPrice ? Math.round(Number(monthlyPrice) * 100) : null,
                  premiumAnnualPriceCents: annualPrice ? Math.round(Number(annualPrice) * 100) : null,
                  currency,
                  applyCurrencyToProducts,
                  adsenseEnabled,
                },
                "Moeda, preços da assinatura e configurações de monetização salvos no servidor e Firestore."
              );
            }}
            className="p-6 rounded-lg bg-ivory border border-wine/20 space-y-4 max-w-2xl"
          >
            <h2 className="font-serif text-2xl text-obsidian">Moeda, Assinatura e Google AdSense</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold">Moeda da Plataforma</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-parchment border border-wine/20 text-sm font-medium"
                >
                  {CURRENCY_OPTIONS.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold">Mensal Premium ({currency})</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={monthlyPrice}
                  onChange={(e) => setMonthlyPrice(e.target.value)}
                  placeholder="Deixar em branco até definir"
                  className="w-full px-3.5 py-2 rounded bg-parchment border border-wine/20 text-sm font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold">Anual Premium ({currency})</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={annualPrice}
                  onChange={(e) => setAnnualPrice(e.target.value)}
                  placeholder="Deixar em branco até definir"
                  className="w-full px-3.5 py-2 rounded bg-parchment border border-wine/20 text-sm font-mono"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={applyCurrencyToProducts}
                onChange={(e) => setApplyCurrencyToProducts(e.target.checked)}
              />
              <span>Aplicar moeda ({currency}) a todos os produtos digitais ao salvar</span>
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={adsenseEnabled}
                onChange={(e) => setAdsenseEnabled(e.target.checked)}
              />
              <span>Habilitar Espaços Google AdSense (requer VITE_ADSENSE_CLIENT)</span>
            </label>
            <p className="text-[11px] text-obsidian/70">
              Endpoint de Webhook Stripe pronto em <code className="font-mono">/api/stripe/webhook</code> (configure{" "}
              <code className="font-mono">STRIPE_SECRET_KEY</code> e <code className="font-mono">STRIPE_WEBHOOK_SECRET</code>{" "}
              nas variáveis de ambiente).
            </p>
            <button
              type="submit"
              className="px-5 py-2.5 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider"
            >
              Salvar Configuração de Assinatura
            </button>
          </form>

          <div className="p-6 rounded-lg bg-ivory border border-wine/20 space-y-4">
            <h2 className="font-serif text-2xl text-obsidian">Preços dos Produtos Digitais</h2>
            <div className="divide-y divide-wine/15">
              {overview.products.map((prod) => (
                <ProductPriceRow
                  key={prod.id}
                  product={prod}
                  defaultCurrency={currency}
                  onSave={(priceCents, prodCurrency, active, isPremiumFree) =>
                    adminPost(
                      "product_price",
                      { id: prod.id, priceCents, currency: prodCurrency, active, isPremiumFree },
                      `Atualizado: ${prod.title}`
                    )
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {overview && tab === "users" && (
        <div className="p-6 rounded-lg bg-ivory border border-wine/20 overflow-x-auto">
          <h2 className="font-serif text-2xl text-obsidian mb-4">Usuários Registrados ({overview.users.length})</h2>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-wine/20 text-obsidian/70 uppercase">
              <tr>
                <th className="py-2 pr-4">Nome</th>
                <th className="py-2 pr-4">E-mail</th>
                <th className="py-2 pr-4">Função</th>
                <th className="py-2 pr-4">Plano</th>
                <th className="py-2">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-wine/10">
              {overview.users.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 pr-4 font-semibold">{u.name}</td>
                  <td className="py-3 pr-4">{u.email}</td>
                  <td className="py-3 pr-4">{ROLE_LABEL[u.role] ?? u.role}</td>
                  <td className="py-3 pr-4 font-mono">
                    {TIER_LABEL[u.subscriptionTier] ?? u.subscriptionTier} (
                    {SUB_STATUS_LABEL[u.subscriptionStatus] ?? u.subscriptionStatus})
                  </td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() =>
                        adminPost(
                          "user_subscription",
                          {
                            userId: u.id,
                            subscriptionTier: u.subscriptionTier === "PREMIUM" ? "FREE" : "PREMIUM",
                            subscriptionStatus: u.subscriptionTier === "PREMIUM" ? "INACTIVE" : "ACTIVE",
                            role: u.role,
                          },
                          `Plano atualizado para ${u.email}`
                        )
                      }
                      className="px-3 py-1.5 rounded border border-wine/30 text-wine hover:bg-wine hover:text-gold transition-colors"
                    >
                      Alternar para {u.subscriptionTier === "PREMIUM" ? "Gratuito" : "Premium"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {overview && tab === "newsletter" && (
        <div className="p-6 rounded-lg bg-ivory border border-wine/20 overflow-x-auto">
          <h2 className="font-serif text-2xl text-obsidian mb-4">
            Assinantes da Newsletter ({overview.subscribers.length})
          </h2>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-wine/20 text-obsidian/70 uppercase">
              <tr>
                <th className="py-2 pr-4">E-mail</th>
                <th className="py-2 pr-4">Tópicos</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Inscrito em</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-wine/10">
              {overview.subscribers.map((s) => (
                <tr key={s.id}>
                  <td className="py-3 pr-4 font-semibold">{s.email}</td>
                  <td className="py-3 pr-4">{s.interests.join(" · ")}</td>
                  <td className="py-3 pr-4">{s.active ? "Ativo" : "Cancelado"}</td>
                  <td className="py-3 tabular-nums">{new Date(s.createdAt).toLocaleDateString("pt-BR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {overview && tab === "messages" && (
        <div className="p-6 rounded-lg bg-ivory border border-wine/20 space-y-4">
          <h2 className="font-serif text-2xl text-obsidian">
            Mensagens de Contato ({(overview.contactMessages || []).length})
          </h2>
          {!(overview.contactMessages || []).length ? (
            <p className="text-sm text-obsidian/70">Nenhuma mensagem enviada pelo formulário institucional ainda.</p>
          ) : (
            <div className="divide-y divide-wine/15">
              {overview.contactMessages.map((msg) => (
                <div key={msg.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-obsidian/60">
                      {msg.name} ({msg.email}) · {new Date(msg.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                    <p className="font-serif text-xl text-obsidian">{msg.subject}</p>
                    <p className="text-sm text-obsidian/85 leading-relaxed">{msg.message}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      adminPost(
                        "contact_status",
                        { id: msg.id, status: msg.status === "RESOLVED" ? "OPEN" : "RESOLVED" },
                        `Status da mensagem atualizado.`
                      )
                    }
                    className={`px-3.5 py-1.5 rounded text-xs font-semibold shrink-0 border ${
                      msg.status === "RESOLVED"
                        ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                        : "bg-parchment border-wine/30 text-wine"
                    }`}
                  >
                    {msg.status === "RESOLVED" ? "Resolvida" : "Marcar como Resolvida"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ProductPriceRow({
  product,
  defaultCurrency,
  onSave,
}: {
  product: DigitalProduct;
  defaultCurrency: string;
  onSave: (priceCents: number | null, currency: string, active: boolean, isPremiumFree: boolean) => void;
}) {
  const [amount, setAmount] = useState(product.priceCents ? (product.priceCents / 100).toFixed(2) : "");
  const [prodCurrency, setProdCurrency] = useState(product.currency || defaultCurrency || "BRL");
  const [active, setActive] = useState(product.active);
  const [premiumFree, setPremiumFree] = useState(product.isPremiumFree);

  return (
    <div className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <p className="font-semibold text-sm text-obsidian">{product.title}</p>
        <p className="text-xs text-obsidian/65">
          {product.category} · Atual: {formatConfiguredPrice(product.priceCents, product.currency)}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={prodCurrency}
          onChange={(e) => setProdCurrency(e.target.value)}
          className="px-2.5 py-1.5 rounded bg-parchment border border-wine/20 text-xs font-mono"
        >
          {CURRENCY_OPTIONS.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code}
            </option>
          ))}
        </select>
        <input
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={`Preço (${prodCurrency})`}
          className="w-28 px-3 py-1.5 rounded bg-parchment border border-wine/20 text-xs font-mono"
        />
        <label className="flex items-center gap-1.5 text-xs">
          <input type="checkbox" checked={premiumFree} onChange={(e) => setPremiumFree(e.target.checked)} />
          <span>Grátis no Premium</span>
        </label>
        <label className="flex items-center gap-1.5 text-xs">
          <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
          <span>Ativo</span>
        </label>
        <button
          type="button"
          onClick={() => onSave(amount ? Math.round(Number(amount) * 100) : null, prodCurrency, active, premiumFree)}
          className="px-3.5 py-1.5 rounded bg-wine text-gold text-xs font-semibold"
        >
          Salvar
        </button>
      </div>
    </div>
  );
}
