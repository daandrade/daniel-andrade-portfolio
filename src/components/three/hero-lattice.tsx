"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useAppState } from "@/components/layout/app-providers";
import { LatticeFallback } from "./lattice-fallback";

const LatticeScene = dynamic(
  () => import("./lattice-scene").then((mod) => mod.LatticeScene),
  { ssr: false, loading: () => null },
);

function detectWebgl() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}

export function HeroLattice({ label }: { label: string }) {
  const { reduceMotion } = useAppState();
  const webgl = useSyncExternalStore(
    () => () => undefined,
    detectWebgl,
    () => false,
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const enable = () => setReady(true);
    const timeout = window.setTimeout(enable, 6000);
    window.addEventListener("pointerdown", enable, { once: true });
    window.addEventListener("keydown", enable, { once: true });
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("keydown", enable);
    };
  }, []);

  if (!webgl || reduceMotion || !ready) {
    return <LatticeFallback label={label} />;
  }

  return (
    <div className="h-full w-full" aria-label={label} role="img">
      <LatticeScene reduceMotion={reduceMotion} />
    </div>
  );
}
