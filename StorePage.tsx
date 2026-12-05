import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useAcademy } from "../lib/academy-context.tsx";
import { ACADEMY_IMAGES, formatConfiguredPrice } from "../lib/assets.ts";
import { usePageMeta } from "../lib/seo.ts";
import { ArchivalPlate, ResilientImage } from "../components/ConservatoryArt.tsx";

export function StoreListPage() {
  const { catalog } = useAcademy();
  const [catFilter, setCatFilter] = useState("Todas");

  usePageMeta({
    title: "Loja de Publicações Digitais",
    description:
      "E-books de música clássica, cadernos de exercícios de teoria musical, manuais de estudo para piano e violino, compêndios de história da música e análises de grandes partituras.",
  });

  if (!catalog) return null;

  const categories = ["Todas", ...Array.from(new Set(catalog.products.map((p) => p.category)))];
  const filtered =
    catFilter === "Todas" ? catalog.products : catalog.products.filter((p) => p.category === catFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <div className="grid lg:grid-cols-12 gap-8 items-center border-b border-wine/15 pb-8">
        <div className="lg:col-span-7 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-wine font-semibold">Editora da Academia</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">Loja de Produtos Digitais</h1>
          <p className="text-sm sm:text-base text-obsidian/80 max-w-2xl leading-relaxed">
            Edições educacionais curadas, cadernos de teoria musical, manuais de método instrumental e coleções
            analíticas de partituras concebidos para estudantes e professores internacionais.
          </p>
        </div>
        <div className="lg:col-span-5 h-56 rounded-lg overflow-hidden border border-wine/20">
          <ResilientImage
            src={ACADEMY_IMAGES.grandPiano}
            alt="Cordas e teclas de piano de cauda sob luz de conservatório"
            fallbackTitle="Editora da Academia"
            fallbackSubtitle="Edições Digitais de Estudo"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            onClick={() => setCatFilter(cat)}
            className={`px-4 py-2 rounded text-xs font-medium border transition-colors ${
              catFilter === cat ? "bg-wine text-gold border-wine" : "bg-ivory border-wine/20 text-obsidian"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prod) => (
          <Link
            key={prod.slug}
            to={`/store/${prod.slug}`}
            className="rounded-lg bg-ivory border border-wine/15 hover:border-wine transition-colors overflow-hidden flex flex-col justify-between"
          >
            <ArchivalPlate
              label={prod.title}
              subtitle={prod.category}
              kicker={prod.isPremiumFree ? "Incluído no Premium" : "Edição Digital"}
              className="rounded-none border-0"
            />
            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <p className="text-sm text-obsidian/80 line-clamp-3 leading-relaxed">{prod.description}</p>
              <div className="pt-3 border-t border-wine/15 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-wine tabular-nums">
                  {formatConfiguredPrice(prod.priceCents, prod.currency)}
                </span>
                <span className="text-xs font-semibold text-obsidian">Ver Edição →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams();
  const { catalog, user, portal, apiRequest } = useAcademy();
  const [statusMsg, setStatusMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const product = catalog?.products.find((p) => p.slug === slug);

  usePageMeta({
    title: product ? product.title : "Edição Digital",
    description: product ? product.description : "Publicação digital da CLASSICAL MUSIC ACADEMY.",
    jsonLd: product
      ? {
          "@type": "Product",
          name: product.title,
          description: product.description,
          category: product.category,
        }
      : undefined,
  });

  if (!catalog) return null;
  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl text-obsidian">Produto Não Encontrado</h1>
        <Link to="/store" className="text-sm text-wine underline">
          Voltar para a Loja Digital
        </Link>
      </div>
    );
  }

  const unlockedByMembership =
    product.isPremiumFree && user?.subscriptionTier === "PREMIUM" && user?.subscriptionStatus === "ACTIVE";
  const unlockedByOrder = (portal?.orders || []).some((o) => o.productId === product.id && o.status === "PAID");
  const unlocked = user?.role === "ADMIN" || unlockedByMembership || unlockedByOrder;

  async function purchaseProduct() {
    if (!user) {
      setStatusMsg("Por favor, entre na sua conta para adquirir publicações digitais.");
      return;
    }
    setBusy(true);
    setStatusMsg("");
    const res = await apiRequest<{ url?: string; error?: string }>("/api/checkout", {
      method: "POST",
      body: JSON.stringify({ mode: "product", productId: product?.id }),
    });
    setBusy(false);
    if (res.ok && res.data.url) {
      window.location.assign(res.data.url);
    } else {
      setStatusMsg(res.data.error || "Não foi possível iniciar o checkout do produto.");
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-10">
      <Link to="/store" className="text-xs font-semibold uppercase tracking-wider text-wine hover:underline">
        ← Loja de Produtos Digitais
      </Link>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <ArchivalPlate
            label={product.title}
            subtitle={product.category}
            kicker="Edição Editora da Academia"
            className="min-h-[260px]"
          />
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2 border-b border-wine/15 pb-5">
            <p className="text-xs uppercase tracking-[0.2em] text-wine font-semibold">{product.category}</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-obsidian">{product.title}</h1>
            <p className="font-mono text-lg text-wine tabular-nums pt-1">
              {unlockedByMembership
                ? "Incluído Gratuitamente na Sua Assinatura Premium Ativa"
                : unlockedByOrder
                  ? "Edição Adquirida — Liberada na Sua Conta"
                  : formatConfiguredPrice(product.priceCents, product.currency)}
            </p>
          </div>

          <p className="text-base text-obsidian/90 leading-relaxed">{product.description}</p>

          <div className="p-5 rounded-lg bg-ivory border border-wine/15 space-y-2.5">
            <h2 className="text-xs uppercase tracking-wider font-semibold text-wine">Destaques da Edição</h2>
            <ul className="space-y-2 text-sm text-obsidian/85">
              {product.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-wine shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {statusMsg && (
            <p className="text-xs text-wine bg-ivory p-3 rounded border border-wine/20">{statusMsg}</p>
          )}

          {unlocked ? (
            <Link
              to="/dashboard"
              className="inline-block px-6 py-3 rounded bg-obsidian text-gold text-xs font-semibold uppercase tracking-wider hover:bg-wine transition-colors"
            >
              Ler ou Baixar no Portal do Aluno →
            </Link>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                disabled={busy}
                onClick={purchaseProduct}
                className="px-6 py-3 rounded bg-wine text-gold text-xs font-semibold uppercase tracking-wider hover:bg-obsidian transition-colors disabled:opacity-60"
              >
                {busy ? "Conectando ao Checkout..." : "Adquirir Edição Digital"}
              </button>
              {product.isPremiumFree && (
                <Link to="/membership" className="text-xs text-wine font-semibold hover:underline">
                  Ou desbloqueie gratuitamente com a Assinatura Premium →
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
