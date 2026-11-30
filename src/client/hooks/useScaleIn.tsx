// hooks/useScaleIn.ts
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function useScaleIn<T extends HTMLElement>(
  options: { from?: number; duration?: number; delay?: number } = {},
) {
  const ref = useRef<T>(null);
  const { from = 0.99, duration = 0.5, delay = 0 } = options;

  useGSAP(
    () => {
      gsap.from(ref.current, { scale: from, opacity: 0, duration, delay, ease: "power2.out" });
    },
    { scope: ref },
  );

  return ref;
}