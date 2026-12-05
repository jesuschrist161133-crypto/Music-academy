import { useEffect } from "react";

interface PageMetaOptions {
  title: string;
  description: string;
  jsonLd?: Record<string, unknown>;
}

export function usePageMeta({ title, description, jsonLd }: PageMetaOptions) {
  useEffect(() => {
    const fullTitle = title.includes("CLASSICAL MUSIC ACADEMY")
      ? title
      : `${title} | CLASSICAL MUSIC ACADEMY`;
    document.title = fullTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', fullTitle);
    setMeta('meta[name="twitter:description"]', description);

    const existingLd = document.getElementById("page-jsonld");
    if (existingLd) existingLd.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.id = "page-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify({ "@context": "https://schema.org", ...jsonLd });
      document.head.appendChild(script);
    }
  }, [title, description, jsonLd]);
}

export function initExternalAnalytics(adsenseEnabled: boolean) {
  if (typeof window === "undefined") return;
  const gaId = import.meta.env.VITE_GA_ID as string | undefined;
  const adsenseClient = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined;

  if (gaId && !document.getElementById("ga4-script")) {
    const s = document.createElement("script");
    s.id = "ga4-script";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);

    const inline = document.createElement("script");
    inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
    document.head.appendChild(inline);
  }

  if (adsenseEnabled && adsenseClient && !document.getElementById("adsense-script")) {
    const s = document.createElement("script");
    s.id = "adsense-script";
    s.async = true;
    s.crossOrigin = "anonymous";
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClient)}`;
    document.head.appendChild(s);
  }
}
