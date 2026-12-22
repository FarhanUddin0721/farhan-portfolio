
"use client";

import { useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

interface ThemeTransitionProps {
  active: boolean;
  onCovered: () => void;
  onComplete: () => void;
}

const subscribeToPortalRoot = () => () => {};

const getPortalRoot = () =>
  typeof document !== "undefined" ? document.body : null;

const getServerPortalRoot = () => null;

export default function ThemeTransition({
  active,
  onCovered,
  onComplete,
}: ThemeTransitionProps) {
  const container = useRef<HTMLDivElement>(null);

  const portalRoot = useSyncExternalStore(
    subscribeToPortalRoot,
    getPortalRoot,
    getServerPortalRoot,
  );

  useGSAP(
    () => {
      if (!active || !portalRoot) return;

      const left = container.current?.querySelector(
        ".theme-transition-panel-left",
      );

      const right = container.current?.querySelector(
        ".theme-transition-panel-right",
      );

      const seam = container.current?.querySelector(
        ".theme-transition-seam",
      );

      if (!left || !right || !seam) {
        onCovered();
        onComplete();
        return;
      }

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reducedMotion) {
        onCovered();
        onComplete();
        return;
      }

      const timeline = gsap.timeline({
        onComplete,
      });

      timeline
        .set([left, right], {
          visibility: "visible",
          scaleX: 0,
        })
        .set(seam, {
          visibility: "visible",
          scaleY: 0,
          opacity: 0,
        })

        // 1. CLOSE BOTH CURTAINS
        .to(left, {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.inOut",
          transformOrigin: "left center",
        })
        .to(
          right,
          {
            scaleX: 1,
            duration: 0.65,
            ease: "power3.inOut",
            transformOrigin: "right center",
          },
          "<",
        )

        // 2. CHANGE THE THEME WHILE COVERED
        .call(onCovered)

        // 3. REVEAL THE CENTRAL SEAM
        .to(
          seam,
          {
            scaleY: 1,
            opacity: 0.85,
            duration: 0.2,
            ease: "power2.out",
          },
          "<",
        )

        // 4. CINEMATIC PAUSE
        .to({}, { duration: 0.12 })

        // 5. FADE THE SEAM
        .to(seam, {
          opacity: 0,
          duration: 0.25,
          ease: "power2.inOut",
        })

        // 6. OPEN BOTH CURTAINS
        .to(
          left,
          {
            scaleX: 0,
            duration: 0.7,
            ease: "power3.inOut",
            transformOrigin: "left center",
          },
          "<",
        )
        .to(
          right,
          {
            scaleX: 0,
            duration: 0.7,
            ease: "power3.inOut",
            transformOrigin: "right center",
          },
          "<",
        )

        // 7. RESET THE OVERLAY
        .set([left, right, seam], {
          visibility: "hidden",
        });

      return () => {
        timeline.kill();
      };
    },
    {
      scope: container,
      dependencies: [active, portalRoot],
      revertOnUpdate: true,
    },
  );

  if (!portalRoot) return null;

  return createPortal(
    <div
      ref={container}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      <div className="theme-transition-panel theme-transition-panel-left" />
      <div className="theme-transition-panel theme-transition-panel-right" />
      <div className="theme-transition-seam" />
    </div>,
    portalRoot,
  );
}
