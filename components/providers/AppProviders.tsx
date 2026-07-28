"use client";

import type { ReactNode } from "react";
import { copy } from "@/content/i18n";
import { Navbar } from "@/components/ui/Navbar";
import { AutumnLeaves } from "@/components/ui/AutumnLeaves";
import { EcosystemCursor } from "@/components/ui/EcosystemCursor";
import { EcosystemRail } from "@/components/ui/EcosystemRail";
import { EcosystemSeeds } from "@/components/ui/EcosystemSeeds";
import { SparrowCompanion } from "@/components/ui/SparrowCompanion";
import { EcosystemProvider } from "./EcosystemProvider";
import { ScrollEntranceProvider } from "./ScrollEntranceProvider";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { SoundProvider } from "./SoundProvider";

function AppChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {copy.skip}
      </a>
      <AutumnLeaves />
      <SmoothScrollProvider>
        <ScrollEntranceProvider>
          <Navbar />
          <EcosystemRail />
          {children}
          <EcosystemSeeds />
          <SparrowCompanion />
          <EcosystemCursor />
        </ScrollEntranceProvider>
      </SmoothScrollProvider>
    </>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <EcosystemProvider>
      <SoundProvider>
        <AppChrome>{children}</AppChrome>
      </SoundProvider>
    </EcosystemProvider>
  );
}
