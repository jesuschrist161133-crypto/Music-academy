import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { formatConfiguredPrice } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";

export function MembershipPage() {
  const { catalog, user, apiRequest } = useAcademy();
  const [statusMsg, setStatusMsg] = useState("");
  const [loadingCycle, setLoadingCycle] = useState<"monthly" | "annual" | null>(null);

  usePageMeta({
    title: "Assinatura da Academia · Planos Gratuito e Premium",
    description:
      "Compare o acesso gratuito para estudantes com a Assinatura Premium da CLASSICAL MUSIC ACADEMY para cursos avançados, seminários de contraponto, guias de estudo e biblioteca ampliada.",
  });

  if (!catalog) return null;

  async function startCheckout(billingCycle: "monthly" | "annual") {
    if (!user) {
      setStatusMsg("Por favor, entre ou cadastre uma conta antes de assinar.");
      return;
    }
    setLoadingCycle(billingCycle);
    setStatusMsg("");
    const res = await apiRequest<{ url?: string; error?: string }>("/api/checkout", {
      method: "POST",
      body: JSON.stringify({ mode: "subscription", billingCycle }),
    });
    setLoadingCycle(null);
    if (res.ok && res.data.url) {
      window.location.assign(res.data.url);
    } else {
      setStatusMsg(res.data.error || "Não foi possível iniciar o checkout da assinatura.");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Matrícula no Conservatório</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Assinatura da Academia</h1>
        <p className="text-sm sm:text-base text-obsidian/80 leading-relaxed">
          Comece com arquivos de acesso aberto e cursos fundamentais, ou faça o upgrade para a Assinatura Premium
          e tenha acesso a módulos avançados de composição, contraponto, orquestração e publicações incluídas.
        </p>
      </div>

      {statusMsg && (
        <div className="max-w-2xl mx-auto p-4 rounded-lg bg-ivory border border-wine/30 text-sm text-wine text-center">
          {statusMsg}{" "}
          {!user && (
            <Link to="/login" className="underline font-semibold ml-1">
              Ir para Entrar →
            </Link>
          )}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        {/* Plano Gratuito */}
        <div className="p-8 rounded-lg bg-ivory border border-wine/20 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-obsidian/65 font-semibold">Conservatório Aberto</p>
            <h2 className="font-serif text-3xl text-obsidian">Conta Gratuita</h2>
            <p className="font-mono text-2xl text-wine">Gratuito</p>
            <p className="text-sm text-obsidian/80 leading-relaxed">
              Acesso completo às monografias enciclopédicas de compositores, linha do tempo da história da música
              ocidental, monografias de instrumentos, dicionário musical, partituras em domínio público e cursos fundamentais.
            </p>
            <ul className="space-y-2.5 pt-4 border-t border-wine/15 text-sm text-obsidian/85">
              {[
                "Todas as 18 Monografias de Compositores e Guias de Audição",
                "Linha do Tempo Histórica Interativa e Biblioteca de Grandes Obras",
                "Módulos de Teoria Musical dos níveis Iniciante e Intermediário",
                "Cursos Fundamentais da Academia e Laboratório Interativo",
                "Portal do Aluno Pessoal (Artigos Salvos e Favoritos)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-wine shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            to={user ? "/dashboard" : "/login"}
            className="block text-center py-3 px-5 rounded border border-wine text-wine font-semibold text-xs uppercase tracking-wider hover:bg-wine hover:text-gold transition-colors"
          >
            {user ? "Acessar Portal do Aluno" : "Criar Conta Gratuita"}
          </Link>
        </div>

        {/* Plano Premium */}
        <div className="p-8 rounded-lg bg-obsidian text-ivory border border-gold/40 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Acesso Acadêmico Pleno</p>
            <h2 className="font-serif text-3xl text-parchment">Assinatura Premium</h2>
            <div className="space-y-1 font-mono text-sm text-gold tabular-nums">
              <p>
                Mensal:{" "}
                {formatConfiguredPrice(catalog.settings.premiumMonthlyPriceCents, catalog.settings.currency)}
              </p>
              <p>
                Anual:{" "}
                {formatConfiguredPrice(catalog.settings.premiumAnnualPriceCents, catalog.settings.currency)}
              </p>
            </div>
            <p className="text-sm text-ivory/80 leading-relaxed">
              Projetada para músicos dedicados, estudantes de conservatório, professores e pesquisadores que buscam
              laboratórios teóricos avançados e publicações digitais incluídas para membros.
            </p>
            <ul className="space-y-2.5 pt-4 border-t border-gold/20 text-sm text-ivory/90">
              {[
                "Tudo o que está incluído na Conta Gratuita do Conservatório",
                "Teoria Avançada: Contraponto, Orquestração, Análise e Modulação",
                "Seminários Premium: Ateliê de Composição, Harmonia Tonal, Leitura de Partitura Orquestral",
                "Guias de Estudo Digitais e Cadernos de Partituras Incluídos para Membros",
                "Arquivo Pessoal Ampliado de Aprendizado e Progresso",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {user?.subscriptionTier === "PREMIUM" ? (
            <div className="py-3 px-5 rounded bg-gold/15 border border-gold text-gold text-center text-xs font-semibold uppercase tracking-wider">
              Membro Premium Ativo
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                disabled={loadingCycle !== null}
                onClick={() => startCheckout("monthly")}
                className="py-3 px-4 rounded bg-gold text-obsidian font-semibold text-xs uppercase tracking-wider hover:bg-ivory transition-colors disabled:opacity-60"
              >
                {loadingCycle === "monthly" ? "Conectando..." : "Assinar Plano Mensal"}
              </button>
              <button
                type="button"
                disabled={loadingCycle !== null}
                onClick={() => startCheckout("annual")}
                className="py-3 px-4 rounded border border-gold/50 text-gold font-semibold text-xs uppercase tracking-wider hover:bg-wine transition-colors disabled:opacity-60"
              >
                {loadingCycle === "annual" ? "Conectando..." : "Assinar Plano Anual"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
