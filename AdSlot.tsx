import { useEffect } from "react";
import { useAcademy } from "../lib/academy-context.tsx";

export function AdSlot({ slotId, label = "Espaço Institucional de Parceiros" }: { slotId: string; label?: string }) {
  const { catalog } = useAcademy();
  const client = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined;
  const enabled = catalog?.settings.adsenseEnabled && Boolean(client);

  useEffect(() => {
    if (enabled && typeof window !== "undefined") {
      try {
        const w = window as unknown as { adsbygoogle?: unknown[] };
        w.adsbygoogle = w.adsbygoogle || [];
        w.adsbygoogle.push({});
      } catch {
        // Script AdSense indisponível ou bloqueado
      }
    }
  }, [enabled]);

  if (!enabled) {
    return (
      <aside
        aria-label="Espaço editorial reservado para parceiros"
        className="my-10 border border-wine/15 bg-ivory/60 rounded-lg py-4 px-6 text-center"
      >
        <p className="text-xs tracking-wider uppercase text-obsidian/55">
          {label} · Posicionamento Google AdSense ({slotId})
        </p>
      </aside>
    );
  }

  return (
    <aside aria-label="Publicidade" className="my-10 text-center">
      <p className="text-[11px] uppercase tracking-[0.16em] text-obsidian/45 mb-1">Publicidade</p>
      <ins
        className="adsbygoogle block"
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
