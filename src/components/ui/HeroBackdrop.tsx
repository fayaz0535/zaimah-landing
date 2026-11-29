"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import Constellation from "@/components/ui/Constellation";

const HeroCanvas = dynamic(() => import("@/components/ui/HeroCanvas"), { ssr: false });

const QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getSnapshot = () => window.matchMedia(QUERY).matches;

/**
 * Static constellation always (SSR, phones, reduced motion). On desktop with
 * motion allowed, the animated canvas is loaded lazily on top of it.
 */
export default function HeroBackdrop() {
  const animate = useSyncExternalStore(subscribe, getSnapshot, () => false);
  return (
    <div className="hero__canvas" aria-hidden="true">
      <Constellation />
      {animate && <HeroCanvas />}
    </div>
  );
}
