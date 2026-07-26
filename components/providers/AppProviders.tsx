"use client";

import type { ReactNode } from "react";
import { copy } from "@/content/i18n";
import { Navbar } from "@/components/ui/Navbar";
import { AutumnLeaves } from "@/components/ui/AutumnLeaves";
import { EcosystemCursor } from "@/components/ui/EcosystemCursor";
import { EcosystemRail } from "@/components/ui/EcosystemRail";
import { LanguageProvider, useLanguage } from "./LanguageProvider";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

function AppChrome({ children }: { children: ReactNode }) {
  const { language } = useLanguage();

  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy[language].skip}
      </a>
      <AutumnLeaves />
      <SmoothScrollProvider>
        <Navbar />
        <EcosystemRail />
        {children}
        <EcosystemCursor />
      </SmoothScrollProvider>
    </>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AppChrome>{children}</AppChrome>
    </LanguageProvider>
  );
}
