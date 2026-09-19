"use client";
import type { ReactNode } from "react";
import { Navbar } from "@/components/ui/Navbar";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { IntroProvider } from "./IntroProvider";
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <IntroProvider>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Navbar />
        {children}
      </IntroProvider>
    </SmoothScrollProvider>
  );
}
