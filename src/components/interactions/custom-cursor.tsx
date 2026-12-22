"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!finePointer.matches || reducedMotion.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    const moveX = gsap.quickTo(dot, "x", {
      duration: 0.12,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(dot, "y", {
      duration: 0.12,
      ease: "power3.out",
    });

    const ringX = gsap.quickTo(ring, "x", {
      duration: 0.35,
      ease: "power3.out",
    });

    const ringY = gsap.quickTo(ring, "y", {
      duration: 0.35,
      ease: "power3.out",
    });

    const handleMove = (event: PointerEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const handleEnter = (event: Event) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      if (target.closest("a, button, [role='button'], input, textarea")) {
        ring.classList.add("cursor-ring--active");
      }
    };

    const handleLeave = (event: Event) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      if (target.closest("a, button, [role='button'], input, textarea")) {
        ring.classList.remove("cursor-ring--active");
      }
    };

    const handleMouseEnter = () => {
      dot.classList.add("cursor-visible");
      ring.classList.add("cursor-visible");
    };

    const handleMouseLeave = () => {
      dot.classList.remove("cursor-visible");
      ring.classList.remove("cursor-visible");
    };

    window.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerover", handleEnter);
    document.addEventListener("pointerout", handleLeave);
    document.addEventListener("pointerenter", handleMouseEnter);
    document.addEventListener("pointerleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleEnter);
      document.removeEventListener("pointerout", handleLeave);
      document.removeEventListener("pointerenter", handleMouseEnter);
      document.removeEventListener("pointerleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
    </>
  );
}
