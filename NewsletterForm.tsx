import React, { useState } from "react";

const INTEREST_OPTIONS = ["Artigos", "Compositores", "Cursos", "Guias de Audição"];

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [interests, setInterests] = useState<string[]>(["Artigos", "Compositores", "Cursos"]);
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "ok" | "err"; msg?: string }>({
    type: "idle",
  });

  function toggleInterest(val: string) {
    setInterests((prev) => (prev.includes(val) ? prev.filter((i) => i !== val) : [...prev, val]));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus({ type: "loading" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, interests, consentAccepted: consent }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus({ type: "err", msg: json.error || "Não foi possível concluir a inscrição." });
      } else {
        setStatus({
          type: "ok",
          msg: "Sua inscrição no boletim da CLASSICAL MUSIC ACADEMY foi confirmada.",
        });
        setEmail("");
      }
    } catch {
      setStatus({ type: "err", msg: "Erro de rede ao registrar a inscrição." });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {INTEREST_OPTIONS.map((item) => {
          const active = interests.includes(item);
          return (
            <button
              type="button"
              key={item}
              onClick={() => toggleInterest(item)}
              className={`px-3.5 py-1.5 rounded text-xs border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? "bg-gold text-obsidian border-gold font-semibold"
                  : "border-gold/30 text-ivory/85 hover:border-gold/60"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Digite seu e-mail acadêmico ou pessoal"
          aria-label="Endereço de e-mail para newsletter"
          className="flex-1 px-4 py-3 rounded bg-obsidian/70 border border-gold/35 text-parchment placeholder:text-ivory/50 text-sm focus:outline-none focus:border-gold"
        />
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="px-6 py-3 rounded bg-gold text-obsidian font-semibold text-sm hover:bg-ivory transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
        >
          {status.type === "loading" ? "Inscrevendo..." : "Inscrever-se"}
        </button>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-ivory/80 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 accent-gold"
        />
        <span>
          Concordo em receber artigos educacionais, biografias de compositores, anúncios de cursos e recomendações de
          audição da CLASSICAL MUSIC ACADEMY. Cancelamento disponível a qualquer momento.
        </span>
      </label>

      {status.msg && (
        <p className={`text-xs ${status.type === "ok" ? "text-gold" : "text-rose-300"}`} role="status">
          {status.msg}
        </p>
      )}
    </form>
  );
}
