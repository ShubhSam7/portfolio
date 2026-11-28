"use client";

import type { ReactNode } from "react";
import type { LenisOptions } from "lenis";
import { ReactLenis } from "lenis/react";

const scrollOptions: LenisOptions = {
  autoRaf: true,
  smoothWheel: true,
  lerp: 0.085,
  syncTouch: false,
  anchors: true,
  allowNestedScroll: true,
  respectReducedMotion: true,
};

export function SmoothScroll({ children }: { children: ReactNode }) {
  return <ReactLenis root options={scrollOptions}>{children}</ReactLenis>;
}
