"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const SESSION_KEY = "farhan-portfolio-intro-shown";

const announceReady = () => {
  document.documentElement.dataset.portfolioReady = "true";
  window.dispatchEvent(new Event("portfolio:preloader-complete"));
};

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let timeline: gsap.core.Timeline | undefined;
    let maximumWaitId: number | undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "true") {
        announceReady();
        return;
      }
    } catch {
      // Continue without session persistence if storage is unavailable.
    }

    if (root.current) root.current.style.display = "flex";
    document.documentElement.dataset.portfolioReady = "false";

    const waitForPage = Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            window.addEventListener("load", () => resolve(), {
              once: true,
            });
          }),
    ]);

    const maximumWait = new Promise<void>((resolve) => {
      maximumWaitId = window.setTimeout(resolve, 4000);
    });

    const finish = async () => {
      await Promise.race([waitForPage, maximumWait]);
      if (maximumWaitId !== undefined) window.clearTimeout(maximumWaitId);

      if (cancelled || !root.current) return;

      const element = root.current;
      const first = element.querySelector(".preloader-name-first");
      const second = element.querySelector(".preloader-name-second");
      const letters = element.querySelectorAll(".preloader-letter");
      const welcome = element.querySelector(".preloader-welcome");
      const status = element.querySelector(".preloader-status");
      const progress = element.querySelector(".preloader-progress");
      const left = element.querySelector(".preloader-curtain-left");
      const right = element.querySelector(".preloader-curtain-right");
      const seam = element.querySelector(".preloader-curtain-seam");
      const welcomeStage = element.querySelector(".preloader-welcome-stage");
      const welcomeLeft = element.querySelector(".preloader-welcome-left");
      const welcomeCenter = element.querySelector(".preloader-welcome-center");
      const welcomeRight = element.querySelector(".preloader-welcome-right");
      const welcomeSweep = element.querySelector(".preloader-welcome-sweep");

      if (reducedMotion) {
        try {
          sessionStorage.setItem(SESSION_KEY, "true");
        } catch {
          // Continue if session storage is unavailable.
        }
        announceReady();
        element.style.display = "none";
        return;
      }

      timeline = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          try {
            sessionStorage.setItem(SESSION_KEY, "true");
          } catch {
            // The intro can still complete if storage is unavailable.
          }

          announceReady();
          element.style.display = "none";
        },
      });

      timeline
        .set(element, { visibility: "visible", opacity: 1 })
        .set([left, right], {
          visibility: "visible",
          scaleX: 0,
          backgroundColor: "#101010",
        })
        .set(seam, {
          visibility: "hidden",
          scaleY: 0,
          opacity: 0,
        })

        // 1. LIGHT TO DARK — CLOSE BOTH CURTAINS
        .to(left, {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.inOut",
          transformOrigin: "left center",
        })
        .to(right, {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.inOut",
          transformOrigin: "right center",
        }, "<")

        // 2. CHANGE THE SURFACE WHILE COVERED
        .call(() => {
          element.style.backgroundColor = "#101010";
          element.style.color = "#f4f1e9";
          if (seam instanceof HTMLElement) {
            seam.style.backgroundColor = "#f4f1e9";
            seam.style.boxShadow =
              "0 0 8px 2px #f4f1e9, 0 0 24px 5px #f4f1e9";
          }
        })

        // 3. CENTRAL LIGHT SEAM
        .set(seam, { visibility: "visible" })
        .to(seam, {
          scaleY: 1,
          opacity: 0.85,
          duration: 0.2,
          ease: "power2.out",
        })
        .to({}, { duration: 0.12 })
        .to(seam, { opacity: 0, duration: 0.25, ease: "power2.inOut" })

        // 4. REVEAL DARK SURFACE
        .to(left, {
          scaleX: 0,
          duration: 0.7,
          ease: "power3.inOut",
          transformOrigin: "left center",
        }, "<")
        .to(right, {
          scaleX: 0,
          duration: 0.7,
          ease: "power3.inOut",
          transformOrigin: "right center",
        }, "<")

                // 4.5. CINEMATIC WELCOME REVEAL
        .set(welcomeStage, {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
        })

        // Reset all three groups before animation.
        .set([welcomeLeft, welcomeCenter, welcomeRight], {
          clearProps: "transform,opacity,filter",
          opacity: 0,
        })

        // WEL — ENTER FROM LEFT
        .fromTo(
          welcomeLeft,
          { x: -650, opacity: 0, filter: "blur(15px)" },
          {
            x: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.6,
            ease: "power4.out",
            immediateRender: false,
          },
        )

        // C — FORWARD 3D FLIP
        .fromTo(
          welcomeCenter,
          {
            rotationX: -160,
            scale: 0.4,
            opacity: 0,
          },
          {
            rotationX: 0,
            scale: 1,
            opacity: 1,
            duration: 1.8,
            ease: "back.out(1.4)",
            immediateRender: false,
          },
          "<+=0.15",
        )

        // OME — ENTER FROM RIGHT
        .fromTo(
          welcomeRight,
          { x: 650, opacity: 0, filter: "blur(15px)" },
          {
            x: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.6,
            ease: "power4.out",
            immediateRender: false,
          },
          "<",
        )

        // FINAL SETTLE
        .to(
          [welcomeLeft, welcomeCenter, welcomeRight],
          {
            x: 0,
            rotationX: 0,
            scale: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.2",
        )

        // METALLIC LIGHT SWEEP
        .fromTo(
          welcomeSweep,
          { xPercent: -160, autoAlpha: 0 },
          {
            xPercent: 360,
            autoAlpha: 0.9,
            duration: 1.2,
            ease: "power2.inOut",
          },
          "-=0.2",
        )
        .to(welcomeSweep, {
          autoAlpha: 0,
          duration: 0.3,
        })

        // HOLD WELCOME ON THE DARK THEME
.to({}, { duration: 2 })

// FADE WELCOME OUT BEFORE THE LIGHT TRANSITION
.to(welcomeStage, {
  autoAlpha: 0,
  y: -25,
  filter: "blur(10px)",
  duration: 0.6,
  ease: "power3.in",
})

        // 5. DARK TO LIGHT — CLOSE IVORY CURTAINS
        .set([left, right], { backgroundColor: "#f4f1e9" })
        .to(left, {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.inOut",
          transformOrigin: "left center",
        })
        .to(right, {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.inOut",
          transformOrigin: "right center",
        }, "<")

        // 6. CHANGE BACK TO LIGHT WHILE COVERED
        .call(() => {
          element.style.backgroundColor = "#f4f1e9";
          element.style.color = "#171717";
          if (seam instanceof HTMLElement) {
            seam.style.backgroundColor = "#171717";
            seam.style.boxShadow =
              "0 0 8px 2px #171717, 0 0 24px 5px #171717";
          }
        })

        // 7. CENTRAL DARK SEAM
        .to(seam, {
          scaleY: 1,
          opacity: 0.85,
          duration: 0.2,
          ease: "power2.out",
        })
        .to({}, { duration: 0.12 })
        .to(seam, { opacity: 0, duration: 0.25, ease: "power2.inOut" })

        // 8. REVEAL LIGHT SURFACE
        .to(left, {
          scaleX: 0,
          duration: 0.7,
          ease: "power3.inOut",
          transformOrigin: "left center",
        }, "<")
        .to(right, {
          scaleX: 0,
          duration: 0.7,
          ease: "power3.inOut",
          transformOrigin: "right center",
        }, "<")

        // 9. CONTINUE INTO THE DARK NAME INTRO
        .to(element, {
          backgroundColor: "#101010",
          color: "#f4f1e9",
          duration: 0.4,
          ease: "power2.inOut",
        })
        .fromTo(
          first,
          { yPercent: 120, rotateX: -65, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power4.out",
          },
        )
        .fromTo(
          second,
          { yPercent: -110, rotateX: 65, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.8,
            ease: "back.out(1.5)",
          },
          "-=0.48",
        )
        .fromTo(
          letters,
          { yPercent: 0, rotateZ: 0 },
          {
            yPercent: -8,
            rotateZ: (index) => (index % 2 === 0 ? -5 : 5),
            stagger: 0.045,
            duration: 0.28,
            ease: "power2.out",
          },
          "-=0.35",
        )
        .to(letters, {
          yPercent: 0,
          rotateZ: 0,
          stagger: 0.035,
          duration: 0.35,
          ease: "elastic.out(1, 0.6)",
        })
        .fromTo(
          welcome,
          { y: 24, opacity: 0, letterSpacing: "0.4em" },
          {
            y: 0,
            opacity: 1,
            letterSpacing: "0.18em",
            duration: 0.65,
            ease: "power3.out",
          },
        )
        .fromTo(
          status,
          { opacity: 0.35 },
          { opacity: 1, duration: 0.3 },
          "<",
        )
        .fromTo(
          progress,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "power2.inOut" },
          "<",
        )
        .to({}, { duration: 0.25 })
        .set([left, right], { backgroundColor: "#101010" })
        .to(left, {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.inOut",
          transformOrigin: "left center",
        })
        .to(right, {
          scaleX: 1,
          duration: 0.65,
          ease: "power3.inOut",
          transformOrigin: "right center",
        }, "<")
        .to(
          element,
          {
            opacity: 0,
            duration: 0.25,
            ease: "power2.out",
          },
          "-=0.2",
        );
    };

    void finish();

    return () => {
      cancelled = true;
      if (maximumWaitId !== undefined) window.clearTimeout(maximumWaitId);
      timeline?.kill();
    };
  }, []);

  return (
    <div
      ref={root}
      style={{ display: "none" }}
      className="preloader fixed inset-0 z-[9999] flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#f4f1e9] text-[#171717]"
      role="status"
      aria-label="Introducing Farhan Uddin portfolio"
    >
      <div
        className="preloader-welcome-stage pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center overflow-hidden px-4"
        style={{ visibility: "hidden", perspective: 1200 }}
        aria-hidden="true"
      >
        <div className="relative overflow-hidden">
          <h1
            className="flex w-full flex-nowrap justify-center whitespace-nowrap bg-gradient-to-r from-[#b99b70] via-[#fff4dc] to-[#bfc2c7] bg-clip-text text-center text-[clamp(2.7rem,13vw,13rem)] font-semibold leading-[0.85] tracking-[-0.085em] text-transparent"
            style={{
              backgroundSize: "200% 100%",
              transformStyle: "preserve-3d",
            }}
          >
            <span className="preloader-welcome-left inline-block">WEL</span><span
              className="preloader-welcome-center inline-block"
              style={{
                perspective: "500px",
                transformStyle: "preserve-3d",
                transformOrigin: "50% 50%",
                backfaceVisibility: "hidden",
                willChange: "transform, opacity, filter",
              }}
            >
              C
            </span><span className="preloader-welcome-right inline-block">OME</span>
          </h1>

          <span
            className="preloader-welcome-sweep absolute -inset-y-[20%] left-0 w-[28%] -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent"
            style={{ visibility: "hidden" }}
          />
        </div>

        <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.38em] text-[#c9c1b2] sm:mt-9 sm:text-[11px]">
          TO MY WORLD
        </p>
      </div>

      <div className="preloader-curtain-seam pointer-events-none absolute left-1/2 top-0 z-[6] h-full w-[2px] origin-center -translate-x-1/2 scale-y-0 opacity-0" />

      <div className="relative z-[2] w-full max-w-6xl px-7 sm:px-12">
        <div className="mb-12 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-current opacity-60 sm:text-[10px]">
          <span>F / U — PORTFOLIO</span>
          <span>CREATIVE ENGINEERING</span>
        </div>

        <div className="overflow-hidden" style={{ perspective: 1000 }}>
          <div className="preloader-name-first text-[clamp(4.2rem,15vw,12rem)] font-semibold leading-[0.78] tracking-[-0.095em]">
            {"FARHAN".split("").map((letter, index) => (
              <span className="preloader-letter inline-block" key={index}>
                {letter}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 overflow-hidden" style={{ perspective: 1000 }}>
          <div className="preloader-name-second text-[clamp(4.2rem,15vw,12rem)] font-semibold leading-[0.78] tracking-[-0.095em] text-[#8c8c8c]">
            UDDIN<span className="text-[#f4f1e9]">.</span>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 sm:mt-16">
          <p className="preloader-welcome font-mono text-[10px] uppercase tracking-[0.18em] opacity-80 sm:text-xs">
            WELCOME TO MY WORLD
          </p>

          <div className="h-px w-full overflow-hidden bg-white/20">
            <div className="preloader-progress h-full w-full origin-left scale-x-0 bg-[#f4f1e9]" />
          </div>

          <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] opacity-60 sm:text-[10px]">
            <span className="preloader-status">CRAFTING DIGITAL EXPERIENCES</span>
            <span>READY</span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[4] flex">
        <div className="preloader-curtain-left h-full w-1/2 origin-left bg-[#101010]" />
        <div className="preloader-curtain-right h-full w-1/2 origin-right bg-[#101010]" />
      </div>
    </div>
  );
}
