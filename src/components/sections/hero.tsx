import Image from "next/image";
import HeroAnimations from "@/components/animations/hero-animations";
import LiveClock from "@/components/interactions/live-clock";
import DynamicIntroduction from "@/components/interactions/dynamic-introduction";
import RotatingTypography from "@/components/interactions/rotating-typography";
import HeroProfileCard from "@/components/interactions/hero-profile-card";

export default function Hero() {
  return (
    <HeroAnimations>
      <section
        id="home"
        className="relative isolate min-h-screen min-h-[100svh] overflow-hidden bg-transparent text-foreground"
      >
        {/* CINEMATIC BACKGROUND */}
        <div className="hero-atmosphere" aria-hidden="true">
          <div className="hero-grid" />
          <div className="hero-disc" />
          <div className="hero-disc-secondary" />

          <div className="hero-orbit">
            <div className="orbital-sphere" aria-hidden="true">
              <span className="orbital-sphere-detail" />
            </div>

            <div
              className="orbital-sphere orbital-sphere--secondary"
              aria-hidden="true"
            >
              <span className="orbital-sphere-detail" />
            </div>
          </div>

          <div className="hero-dots hero-dots-left" />
          <div className="hero-dots hero-dots-right" />
          <div className="hero-grain" />
        </div>

        {/* INTERACTIVE PROFILE PANEL */}
        <HeroProfileCard />

        {/* RADAR PULSE */}
        <div className="hero-radar-pulse" aria-hidden="true" />

        {/* ROTATING TYPOGRAPHY */}
        <div className="pointer-events-none absolute inset-0 z-[6]">
          <RotatingTypography />
        </div>

        {/* MAIN HERO CONTAINER */}
        <div
          className="
            hero-main-container relative z-[7] mx-auto grid
            min-h-screen min-h-[100svh]
            max-w-7xl grid-cols-1
            items-center
            px-5 pb-12 pt-28
            sm:px-6 sm:pb-16 sm:pt-32
            min-[900px]:min-h-[100svh]
            min-[900px]:grid-cols-[1.1fr_0.9fr]
            min-[900px]:items-center
            min-[900px]:px-12
            min-[900px]:pb-24
            min-[900px]:pt-28
            lg:px-16
          "
        >
          {/* LEFT: INTRODUCTION */}
          <div
            className="
              z-[7] flex w-full flex-col
              items-start
              py-6 sm:py-10
              min-[900px]:max-w-[720px]
              min-[900px]:py-16
            "
          >
            {/* ENGINEERING LABEL */}
            <div
              data-hero-label
              className="
                mb-4 flex w-full items-center gap-3
                font-mono text-[9px] uppercase
                tracking-[0.16em]
                min-[360px]:text-[10px]
                sm:mb-10 sm:gap-5 sm:text-xs
              "
            >
              <span className="shrink-0 text-base font-semibold tracking-tight">
                {"</>"}
              </span>

              <span className="whitespace-nowrap">
                Computer Science & Engineering
              </span>

              <span className="h-px min-w-4 flex-1 bg-border" />
            </div>

            {/* NAME */}
            <h1
              aria-label="Farhan Uddin"
              className="
                w-full
                text-[clamp(3.1rem,12vw,3.8rem)]
                font-semibold
                leading-[0.86]
                tracking-[-0.075em]
                min-[390px]:text-[clamp(3.5rem,12vw,4.2rem)]
                min-[900px]:text-display
              "
            >
              <span
                data-name-line="first"
                className="hero-name-line block"
                aria-hidden="true"
              >
                {["F", "A", "R", "H", "A", "N"].map((letter, index) => (
                  <span data-name-letter key={index}>
                    {letter}
                  </span>
                ))}
              </span>

              <span
                data-name-line="second"
                className="hero-name-line block text-muted"
                aria-hidden="true"
              >
                {["U", "D", "D", "I", "N", "."].map((letter, index) => (
                  <span data-name-flip key={index}>
                    {letter}
                  </span>
                ))}
              </span>
            </h1>

            {/* PORTRAIT */}
            {/*
              Mobile: portrait participates in document flow.
              Desktop: portrait is positioned relative to the
              entire main hero container.
            */}
            <div
              data-hero-image
              className="
    pointer-events-none relative z-[9]
    mx-auto mt-3
    h-[clamp(260px,38svh,370px)]
    w-full max-w-[380px]
    min-[390px]:mt-5
    sm:mt-7 sm:h-[min(48svh,450px)]
    min-[900px]:absolute
    min-[900px]:right-[-1%]
    min-[900px]:top-1/2
    min-[900px]:mt-0
    min-[900px]:h-[90svh]
    min-[900px]:max-h-[920px]
    min-[900px]:w-[60%]
    min-[900px]:max-w-none
    min-[900px]:-translate-y-1/2
    min-[900px]:scale-[1.4]
  "
            >
              <Image
                src="/images/farhan-portrait-cropped.webp"
                alt="Portrait of Farhan Uddin"
                fill
                priority
                sizes="
                  (max-width: 899px) 85vw,
                  60vw
                "
                className="object-contain object-bottom"
              />
            </div>

            {/* HEADLINE AND BIOGRAPHY */}
            <div
              className="
                relative z-[10]
                mt-4 w-full
                min-[390px]:mt-1 sm:mt-7
                min-[900px]:mt-8
                min-[900px]:max-w-lg
              "
            >
              <h2
                data-hero-description
                className="
                  text-[clamp(1.2rem,5vw,1.6rem)]
                  font-medium
                  leading-[1.2]
                  tracking-tight
                  min-[390px]:text-xl
                  sm:text-2xl
                  min-[900px]:text-2xl
                "
              >
                <DynamicIntroduction />
              </h2>

              <p
                data-hero-description
                className="
                  mt-4 w-full
                  text-[13px]
                  leading-[1.8]
                  text-muted
                  min-[390px]:text-sm
                  min-[390px]:leading-7
                  sm:text-base sm:leading-8
                  min-[900px]:mt-5
                  min-[900px]:max-w-md
                "
              >
                Computer Science and Engineering student exploring full-stack
                development, software engineering and data science.
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div
              data-hero-actions
              className="
                relative z-20 mt-5
                flex w-full flex-col
                items-stretch gap-3
                min-[390px]:mt-1 sm:mt-10
                sm:flex-row sm:items-center sm:gap-6
                min-[900px]:mt-9
                min-[900px]:w-auto
              "
            >
              <a
                href="#contact"
                className="
                  flex min-h-14 w-full
                  items-center justify-center
                  whitespace-nowrap
                  border border-foreground
                  bg-foreground
                  px-5 py-4
                  text-xs font-medium
                  text-background
                  transition-colors duration-300
                  hover:bg-transparent
                  hover:text-foreground
                  active:scale-[0.98]
                  sm:w-auto sm:px-7 sm:text-sm
                "
              >
                LET&apos;S CONNECT ↗
              </a>

              <a
                href="#work"
                className="
                  flex min-h-14 w-full
                  items-center justify-center
                  whitespace-nowrap
                  border border-foreground
                  px-5 py-4
                  text-xs font-medium
                  transition-colors
                  hover:bg-foreground
                  hover:text-background
                  active:scale-[0.98]
                  sm:w-auto
                  sm:border-0 sm:border-b
                  sm:px-0 sm:py-2
                  sm:text-sm
                "
              >
                EXPLORE MY WORK
              </a>
            </div>
          </div>
        </div>

        {/* DESKTOP BOTTOM DETAILS */}
        <div
          className="
            hero-bottom-details
            pointer-events-none absolute
            bottom-7 left-6 right-6
            z-20 hidden items-end
            justify-between
            font-mono text-[10px]
            uppercase tracking-[0.16em]
            min-[900px]:flex
            lg:left-16 lg:right-16
          "
        >
          {/* CITY COORDINATES */}
          <div className="flex items-center gap-4">
            <span className="text-xl">⊕</span>

            <div className="flex flex-col gap-1">
              <span>17.3850° N, 78.4867° E</span>

              <span className="text-[9px] tracking-[0.16em] text-muted">
                HYDERABAD, INDIA
              </span>
            </div>

            <span className="mx-2 h-8 w-px bg-border" />

            <div className="flex flex-col gap-1">
              <span className="font-mono text-sm tabular-nums tracking-[0.08em] text-foreground">
                <LiveClock />
              </span>
            </div>
          </div>

          {/* SCROLL INDICATOR */}
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="
              pointer-events-auto absolute
              left-1/2 flex -translate-x-1/2
              flex-col items-center gap-2
            "
          >
            <span>SCROLL</span>
            <span>DOWN</span>
            <span className="h-12 w-px bg-foreground" />
          </a>

          {/* PORTFOLIO YEAR */}
          <div className="flex items-center gap-3">
            <span>PORTFOLIO — 2026</span>
            <span className="h-px w-8 bg-foreground" />
          </div>
        </div>
      </section>
    </HeroAnimations>
  );
}
