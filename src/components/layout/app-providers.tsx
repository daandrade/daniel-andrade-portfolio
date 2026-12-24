"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type MotionPreference = "system" | "reduce" | "full";

type AppContextValue = {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  assistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  motion: MotionPreference;
  setMotion: (value: MotionPreference) => void;
  reduceMotion: boolean;
};

const AppContext = createContext<AppContextValue | null>(null);

let commandOpen = false;
let assistantOpen = false;
let motion: MotionPreference = "system";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readMotion(): MotionPreference {
  if (typeof window === "undefined") return "system";
  const stored = window.localStorage.getItem("da-motion");
  if (stored === "reduce" || stored === "full" || stored === "system") return stored;
  return motion;
}

function readSystemReduce() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const command = useSyncExternalStore(subscribe, () => commandOpen, () => false);
  const assistant = useSyncExternalStore(subscribe, () => assistantOpen, () => false);
  const motionPref = useSyncExternalStore(subscribe, readMotion, () => "system" as const);
  const systemReduce = useSyncExternalStore(
    (listener) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    },
    readSystemReduce,
    () => false,
  );

  const reduceMotion = motionPref === "reduce" || (motionPref === "system" && systemReduce);

  useEffect(() => {
    document.documentElement.classList.toggle("motion-reduced", reduceMotion);
  }, [reduceMotion]);

  const setCommandOpen = useCallback((open: boolean) => {
    commandOpen = open;
    emit();
  }, []);

  const setAssistantOpen = useCallback((open: boolean) => {
    assistantOpen = open;
    emit();
  }, []);

  const setMotion = useCallback((value: MotionPreference) => {
    motion = value;
    window.localStorage.setItem("da-motion", value);
    emit();
  }, []);

  const value = useMemo(
    () => ({
      commandOpen: command,
      setCommandOpen,
      assistantOpen: assistant,
      setAssistantOpen,
      motion: motionPref,
      setMotion,
      reduceMotion,
    }),
    [assistant, command, motionPref, reduceMotion, setAssistantOpen, setCommandOpen, setMotion],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppState must be used within AppProviders");
  }
  return context;
}
