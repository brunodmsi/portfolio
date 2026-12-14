"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { copy, type Language } from "./copy";

const exploded = 29;
const duration = 680;
const framePath = (index: number) => `/company/orla/${index}.webp`;

function loadSequence() {
  return Promise.all(Array.from({ length: exploded + 1 }, async (_, i) => {
    const frame = new window.Image();
    frame.src = framePath(i);
    await frame.decode();
    return frame;
  }));
}

export function Assembly({ lang }: { lang: Language }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [index, setIndex] = useState(exploded);
  const frames = useRef<ReturnType<typeof loadSequence> | null>(null);
  const position = useRef(0);
  const target = hovered || focused ? 1 : 0;

  useEffect(() => {
    const from = position.current;
    if (from === target) return;

    let cancelled = false;
    let request = 0;
    function show(progress: number) {
      position.current = progress;
      const spread = (1 + Math.cos(progress * Math.PI)) / 2;
      setIndex(Math.round(exploded * spread));
    }

    async function animate() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        show(target);
        return;
      }
      const sequence = frames.current ??= loadSequence();
      try {
        await sequence;
      } catch {
        if (frames.current === sequence) frames.current = null;
        if (!cancelled) show(target);
        return;
      }
      if (cancelled) return;

      const start = performance.now();
      function step(time: number) {
        const elapsed = Math.max(0, time - start) / duration;
        const progress = target ? Math.min(1, from + elapsed) : Math.max(0, from - elapsed);
        show(progress);
        if (progress !== target) request = requestAnimationFrame(step);
      }
      request = requestAnimationFrame(step);
    }

    void animate();
    return () => {
      cancelled = true;
      cancelAnimationFrame(request);
    };
  }, [target]);

  return (
    <div
      className="assembly"
      data-assembled={Boolean(target)}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") setHovered(false);
      }}
      onPointerUp={(event) => {
        if (event.pointerType === "touch") setHovered((active) => !active);
      }}
    >
      <Image
        unoptimized src={framePath(index)} width={1120} height={1120}
        fetchPriority="high" loading="eager" draggable={false} alt={copy[lang].city.cube}
        tabIndex={0}
        onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      />
    </div>
  );
}
