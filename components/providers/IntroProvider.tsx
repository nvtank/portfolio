"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { IntroScreen } from "@/components/ui/IntroScreen";
import { INTRO_SESSION_KEY } from "@/lib/intro-state";

const IntroContext = createContext({ canAnimate: true, complete: true });

export function IntroProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"intro" | "reveal" | "complete">("intro");
  const isHome = pathname === "/";
  const reveal = useCallback(() => setPhase("reveal"), []);
  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "seen");
    } catch {
      /* Storage can be disabled. */
    }
    setPhase("complete");
  }, []);
  useEffect(() => {
    document.documentElement.dataset.introState = isHome ? phase : "complete";
  }, [isHome, phase]);
  const value = useMemo(
    () => ({
      canAnimate: !isHome || phase !== "intro",
      complete: !isHome || phase === "complete",
    }),
    [isHome, phase],
  );
  return (
    <IntroContext.Provider value={value}>
      {children}
      {isHome && phase !== "complete" && (
        <IntroScreen onReveal={reveal} onComplete={finish} />
      )}
      <noscript>
        <style>{`.intro-screen{display:none!important}body{overflow:auto!important}`}</style>
      </noscript>
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}
