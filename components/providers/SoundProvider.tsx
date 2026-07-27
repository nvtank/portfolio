"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "nvtank-sound-enabled";

type NatureEngine = {
  start: () => Promise<void>;
  stop: () => void;
  playInteraction: (bright?: boolean) => void;
};

function makeNoiseBuffer(context: AudioContext, seconds: number) {
  const buffer = context.createBuffer(
    1,
    context.sampleRate * seconds,
    context.sampleRate,
  );
  const channel = buffer.getChannelData(0);
  let brown = 0;
  for (let index = 0; index < channel.length; index += 1) {
    const white = Math.random() * 2 - 1;
    brown = (brown + 0.02 * white) / 1.02;
    channel[index] = brown * 3.2;
  }
  return buffer;
}

function createNatureEngine(): NatureEngine {
  let context: AudioContext | null = null;
  let master: GainNode | null = null;
  let chirpTimer = 0;
  const ambientSources: AudioScheduledSourceNode[] = [];

  const playChirp = () => {
    if (!context || !master || context.state !== "running") return;
    const now = context.currentTime;
    const gain = context.createGain();
    const first = context.createOscillator();
    const second = context.createOscillator();

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.018, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    first.type = "sine";
    second.type = "sine";
    first.frequency.setValueAtTime(1180, now);
    first.frequency.exponentialRampToValueAtTime(1760, now + 0.18);
    second.frequency.setValueAtTime(1560, now + 0.12);
    second.frequency.exponentialRampToValueAtTime(2080, now + 0.34);
    first.connect(gain);
    second.connect(gain);
    gain.connect(master);
    first.start(now);
    second.start(now + 0.11);
    first.stop(now + 0.28);
    second.stop(now + 0.44);
  };

  const scheduleChirp = () => {
    window.clearTimeout(chirpTimer);
    chirpTimer = window.setTimeout(() => {
      playChirp();
      scheduleChirp();
    }, 6500 + Math.random() * 8500);
  };

  return {
    async start() {
      if (context) {
        if (context.state === "suspended") await context.resume();
        scheduleChirp();
        return;
      }

      context = new AudioContext();
      master = context.createGain();
      master.gain.setValueAtTime(0.0001, context.currentTime);
      master.gain.exponentialRampToValueAtTime(0.62, context.currentTime + 1.8);
      master.connect(context.destination);

      const noise = makeNoiseBuffer(context, 6);

      const wind = context.createBufferSource();
      const windFilter = context.createBiquadFilter();
      const windGain = context.createGain();
      const breeze = context.createOscillator();
      const breezeDepth = context.createGain();
      wind.buffer = noise;
      wind.loop = true;
      windFilter.type = "lowpass";
      windFilter.frequency.value = 720;
      windFilter.Q.value = 0.6;
      windGain.gain.value = 0.055;
      breeze.type = "sine";
      breeze.frequency.value = 0.075;
      breezeDepth.gain.value = 0.018;
      breeze.connect(breezeDepth);
      breezeDepth.connect(windGain.gain);
      wind.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);

      const stream = context.createBufferSource();
      const streamFilter = context.createBiquadFilter();
      const streamGain = context.createGain();
      stream.buffer = noise;
      stream.loop = true;
      streamFilter.type = "bandpass";
      streamFilter.frequency.value = 1450;
      streamFilter.Q.value = 0.7;
      streamGain.gain.value = 0.012;
      stream.connect(streamFilter);
      streamFilter.connect(streamGain);
      streamGain.connect(master);

      wind.start();
      stream.start();
      breeze.start();
      ambientSources.push(wind, stream, breeze);
      scheduleChirp();
    },

    stop() {
      window.clearTimeout(chirpTimer);
      if (!context || !master) return;
      const closingContext = context;
      master.gain.cancelScheduledValues(closingContext.currentTime);
      master.gain.setTargetAtTime(0.0001, closingContext.currentTime, 0.18);
      window.setTimeout(() => {
        ambientSources.forEach((source) => {
          try {
            source.stop();
          } catch {
            // It may already have stopped while the tab was suspended.
          }
        });
        void closingContext.close();
      }, 650);
      context = null;
      master = null;
    },

    playInteraction(bright = false) {
      if (!context || !master || context.state !== "running") return;
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(bright ? 720 : 470, now);
      oscillator.frequency.exponentialRampToValueAtTime(
        bright ? 980 : 390,
        now + 0.085,
      );
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(bright ? 0.04 : 0.024, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start(now);
      oscillator.stop(now + 0.12);
    },
  };
}

type SoundContextValue = {
  enabled: boolean;
  toggle: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const engineRef = useRef<NatureEngine | null>(null);

  const ensureEngine = useCallback(async () => {
    const engine = engineRef.current ?? createNatureEngine();
    engineRef.current = engine;
    await engine.start();
    return engine;
  }, []);

  useEffect(() => {
    setEnabled(window.localStorage.getItem(STORAGE_KEY) === "true");
    return () => engineRef.current?.stop();
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const beginAndPlay = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest("button, a[href], [role='button']")) return;
      if (target.closest("[data-sound-toggle]")) return;
      void ensureEngine().then((engine) => engine.playInteraction());
    };

    document.addEventListener("pointerdown", beginAndPlay, { passive: true });
    return () => document.removeEventListener("pointerdown", beginAndPlay);
  }, [enabled, ensureEngine]);

  const toggle = useCallback(() => {
    if (enabled) {
      engineRef.current?.stop();
      engineRef.current = null;
      setEnabled(false);
      window.localStorage.setItem(STORAGE_KEY, "false");
      return;
    }

    setEnabled(true);
    window.localStorage.setItem(STORAGE_KEY, "true");
    void ensureEngine().then((engine) => engine.playInteraction(true));
  }, [enabled, ensureEngine]);

  return (
    <SoundContext.Provider value={{ enabled, toggle }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error("useSound must be used within SoundProvider");
  return context;
}
