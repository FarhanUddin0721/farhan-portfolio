"use client";

import { type ReactNode, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import CustomCursor from "@/components/interactions/custom-cursor";

interface HeroAnimationsProps {
  children: ReactNode;
}

export default function HeroAnimations({ children }: HeroAnimationsProps) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const nameLetters =
        "[data-name-line] > span";

      const nameLines = "[data-name-line]";

      if (reducedMotion) {
        gsap.set(
          [
            "[data-hero-label]",
            "[data-name-letter]",
            "[data-name-flip]",
            "[data-hero-description]",
            "[data-hero-actions]",
            "[data-hero-image]",
          ].join(", "),
          { clearProps: "all" },
        );

        return;
      }

      // INITIAL HERO ENTRANCE
      const entrance = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      entrance
        .from("[data-hero-label]", {
          opacity: 0,
          y: 20,
          duration: 0.8,
        })
        .from(
          "[data-name-letter]",
          {
            opacity: 0,
            yPercent: 110,
            rotateX: -65,
            duration: 0.75,
            stagger: 0.075,
            ease: "power3.out",
          },
          "-=0.35",
        )
        .from(
          "[data-name-flip]",
          {
            opacity: 0,
            rotateX: -90,
            rotateY: 18,
            yPercent: 65,
            transformOrigin: "50% 100%",
            duration: 0.9,
            stagger: 0.09,
            ease: "back.out(1.3)",
          },
          "-=0.2",
        )
        .from(
          "[data-hero-description]",
          {
            opacity: 0,
            y: 25,
            duration: 0.8,
          },
          "-=0.5",
        )
        .from(
          "[data-hero-actions]",
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
          },
          "-=0.4",
        )
        .from(
          "[data-hero-image]",
          {
            opacity: 0,
            y: 60,
            duration: 1.3,
          },
          "-=1",
        );

      // WAIT FOR THE GLOBAL CINEMATIC PRELOADER
      const startEntrance = () => entrance.play(0);

      if (document.documentElement.dataset.portfolioReady === "true") {
        startEntrance();
      } else {
        window.addEventListener("portfolio:preloader-complete", startEntrance, {
          once: true,
        });
      }

      // CONTINUOUS KINETIC TYPOGRAPHY
      const nameLoop = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 2.5,
      });

      // 1. INDIVIDUAL LETTER ROTATION
      nameLoop
        .to(nameLetters, {
          rotationZ: 9,
          rotationX: 14,
          filter: "blur(1.5px)",
          duration: 0.65,
          stagger: {
            each: 0.045,
            from: "start",
          },
          ease: "power2.inOut",
        })
        .to(nameLetters, {
          rotationZ: 0,
          rotationX: 0,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.045,
          ease: "power3.out",
        })
        .to({}, { duration: 0.8 })

        // 2. WAVE MOVEMENT
        .to(nameLetters, {
          y: -9,
          duration: 0.4,
          stagger: {
            each: 0.055,
            from: "start",
          },
          ease: "sine.inOut",
        })
        .to(nameLetters, {
          y: 0,
          duration: 0.55,
          stagger: {
            each: 0.055,
            from: "end",
          },
          ease: "sine.inOut",
        })
        .to({}, { duration: 0.8 })

        // 3. 3D VERTICAL FLIP
        .to(nameLetters, {
          rotationX: 48,
          filter: "blur(3px)",
          opacity: 0.58,
          transformOrigin: "50% 50%",
          duration: 0.5,
          stagger: 0.04,
          ease: "power2.inOut",
        })
        .to(nameLetters, {
          rotationX: 0,
          filter: "blur(0px)",
          opacity: 1,
          duration: 0.65,
          stagger: 0.045,
          ease: "back.out(1.15)",
        })
        .to({}, { duration: 0.8 })

        // 4. LETTER SPACING EXPANSION
        .to(nameLines, {
          letterSpacing: "0.025em",
          duration: 0.7,
          ease: "power2.inOut",
        })
        .to(nameLines, {
          letterSpacing: "-0.07em",
          duration: 0.7,
          ease: "power2.inOut",
        })
        .to({}, { duration: 0.8 })

        // 5. CINEMATIC BLUR TRANSITION
        .to(nameLetters, {
          filter: "blur(5px)",
          opacity: 0.55,
          scale: 0.985,
          duration: 0.65,
          stagger: 0.035,
          ease: "power2.inOut",
        })
        .to(nameLetters, {
          filter: "blur(0px)",
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.045,
          ease: "power3.out",
        })
        .to({}, { duration: 0.8 })

        // 6. STAGGERED LIGHT-SWEEP EFFECT
        .to(nameLetters, {
          textShadow:
            "0 0 2px currentColor, 0 0 10px currentColor, 0 0 18px currentColor",
          filter: "brightness(1.35)",
          duration: 0.35,
          stagger: {
            each: 0.07,
            from: "start",
          },
          ease: "power1.inOut",
        })
        .to(nameLetters, {
          textShadow: "0 0 0 transparent",
          filter: "brightness(1)",
          duration: 0.45,
          stagger: {
            each: 0.055,
            from: "end",
          },
          ease: "power2.out",
        })
        .to({}, { duration: 0.8 })

        // 7. 3D PERSPECTIVE TILT
        .to(nameLines, {
          rotationY: -5,
          rotationX: 3,
          skewX: -2,
          transformPerspective: 900,
          duration: 0.7,
          ease: "power2.inOut",
        })
        .to(nameLines, {
          rotationY: 0,
          rotationX: 0,
          skewX: 0,
          duration: 0.75,
          ease: "power3.out",
        })
        .to({}, { duration: 0.8 })

        // 8. CONTROLLED ELASTIC MOVEMENT
        .to(nameLetters, {
          scaleY: 1.1,
          scaleX: 0.96,
          duration: 0.35,
          stagger: 0.045,
          ease: "power2.out",
        })
        .to(nameLetters, {
          scaleY: 1,
          scaleX: 1,
          duration: 0.7,
          stagger: 0.045,
          ease: "elastic.out(1, 0.55)",
        });

      // PAUSE WHILE THE BROWSER TAB IS HIDDEN
      let entranceComplete = false;

      const handleVisibilityChange = () => {
        if (document.hidden) {
          nameLoop.pause();
        } else if (entranceComplete) {
          nameLoop.play();
        }
      };

      document.addEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );

      entrance.eventCallback("onComplete", () => {
        entranceComplete = true;

        if (!document.hidden) {
          nameLoop.play();
        }
      });

      // DESKTOP PORTRAIT PARALLAX
      const media = gsap.matchMedia();

      media.add("(min-width: 768px)", () => {
        gsap.to("[data-hero-image]", {
          y: -45,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero-image]",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      return () => {
        document.removeEventListener(
          "visibilitychange",
          handleVisibilityChange,
        );
        window.removeEventListener(
          "portfolio:preloader-complete",
          startEntrance,
        );

        media.revert();
        nameLoop.kill();
        entrance.kill();
      };
    },
    { scope: container },
  );

  return (
    <div ref={container} className="contents">
      <CustomCursor />
      {children}
    </div>
  );
}
