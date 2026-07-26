"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { copy } from "@/content/i18n";

type LoadingOverlayProps = {
  ready: boolean;
};

export function LoadingOverlay({ ready }: LoadingOverlayProps) {
  const [visible, setVisible] = useState(true);
  const { language } = useLanguage();
  const content = copy[language].hero;

  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setVisible(false), 550);
    return () => window.clearTimeout(timer);
  }, [ready]);

  if (!visible) return null;

  return (
    <div className={`loading-overlay${ready ? " is-ready" : ""}`} role="status" aria-label={content.loadingAria}>
      <div className="loading-leaves" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <i key={index} style={{ "--leaf-index": index } as React.CSSProperties} />
        ))}
      </div>
      <p>
        {content.loading} <span aria-hidden="true">…</span>
      </p>
      <div className="loading-track">
        <span />
      </div>
    </div>
  );
}
