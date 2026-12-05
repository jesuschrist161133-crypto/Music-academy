import { useState } from "react";

export function ConservatoryCrest({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="29" stroke="#E4C78B" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="24" stroke="#E4C78B" strokeWidth="0.75" strokeDasharray="2 2" />
      <path d="M22 44V22C22 17 42 17 42 22V44" stroke="#E4C78B" strokeWidth="1.5" />
      <path d="M18 44H46M27 22V42M32 19V42M37 22V42" stroke="#E4C78B" strokeWidth="1.2" />
      <path d="M24 14L32 10L40 14" stroke="#E4C78B" strokeWidth="1.4" />
    </svg>
  );
}

export function ArchivalPlate({
  label,
  subtitle,
  kicker,
  className = "",
}: {
  label: string;
  subtitle?: string;
  kicker?: string;
  className?: string;
}) {
  const initials = label
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-gradient-to-br from-obsidian via-wine to-obsidian p-6 text-ivory border border-gold/25 flex flex-col justify-between min-h-[180px] ${className}`}
    >
      <div className="absolute inset-0 conservatory-grid opacity-50 pointer-events-none" />
      <div className="relative flex items-center justify-between gap-4">
        <span className="text-[11px] uppercase tracking-[0.2em] text-gold font-medium truncate">
          {kicker || "Arquivo do Conservatório"}
        </span>
        <ConservatoryCrest className="w-6 h-6 shrink-0 opacity-85" />
      </div>
      <div className="relative my-4 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full border border-gold/45 bg-obsidian/70 flex items-center justify-center font-serif text-xl text-gold shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="font-serif text-xl text-parchment leading-snug">{label}</p>
          {subtitle && <p className="text-xs text-ivory/75 mt-0.5 truncate">{subtitle}</p>}
        </div>
      </div>
      <div className="relative h-px w-full bg-gradient-to-r from-gold/50 via-gold/15 to-transparent" />
    </div>
  );
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = "w-full h-full object-cover",
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <ArchivalPlate label={fallbackTitle} subtitle={fallbackSubtitle} className="w-full h-full" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
