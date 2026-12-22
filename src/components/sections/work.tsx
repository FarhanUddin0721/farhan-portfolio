"use client";

import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const projects = [
  {
    number: "01",
    name: "Scam Detector",
    subtitle: "Graph Network Detection System",
    category: "AI / SOFTWARE ENGINEERING",
    description:
      "An intelligent scam detection project exploring text classification, entity extraction and graph-based relationship analysis to identify suspicious connections.",
    technologies: ["Python", "FastAPI", "NetworkX", "React", "Vite"],
    visual: "network",
  },
  {
    number: "02",
    name: "Sticky Notes",
    subtitle: "A Minimal Notes Application",
    category: "WEB DEVELOPMENT",
    description:
      "A lightweight notes application built with React and Tailwind CSS, focusing on a clean interface and a straightforward note-taking experience.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    visual: "notes",
  },
];

function NetworkVisual() {
  const nodes = [
    [50, 48],
    [23, 25],
    [79, 20],
    [84, 70],
    [30, 78],
    [52, 15],
    [15, 60],
    [64, 85],
  ];

  const connections = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [0, 5],
    [0, 6],
    [0, 7],
    [1, 5],
    [2, 3],
    [3, 7],
    [4, 6],
    [4, 7],
  ];

  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-border bg-surface">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <svg
        viewBox="0 0 100 100"
        className="relative h-[78%] w-[78%] overflow-visible"
        role="img"
        aria-label="Abstract network of connected nodes"
      >
        {connections.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={nodes[from][0]}
            y1={nodes[from][1]}
            x2={nodes[to][0]}
            y2={nodes[to][1]}
            stroke="currentColor"
            strokeWidth="0.35"
            opacity="0.45"
          />
        ))}

        {nodes.map(([x, y], index) => (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r={index === 0 ? 4 : 2.4}
              fill="var(--background)"
              stroke="currentColor"
              strokeWidth={index === 0 ? 1 : 0.6}
            />
            {index === 0 && (
              <circle
                cx={x}
                cy={y}
                r="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.35"
                opacity="0.5"
              />
            )}
          </g>
        ))}
      </svg>

      <span className="absolute bottom-4 left-4 font-mono text-[9px] tracking-[0.18em] text-muted">
        NETWORK / 001
      </span>
      <span className="absolute right-4 top-4 font-mono text-[9px] text-muted">
        GRAPH SYSTEM
      </span>
    </div>
  );
}

function NotesVisual() {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-border bg-surface">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(var(--muted) 0.7px, transparent 0.7px)",
          backgroundSize: "15px 15px",
        }}
      />

      <div className="relative grid w-[76%] grid-cols-2 gap-3 sm:gap-5">
        {[
          { title: "IDEAS", lines: 3, rotate: "-rotate-3" },
          { title: "THINK", lines: 4, rotate: "rotate-2" },
          { title: "CREATE", lines: 4, rotate: "rotate-2" },
          { title: "REMEMBER", lines: 3, rotate: "-rotate-2" },
        ].map((note) => (
          <div
            key={note.title}
            className={`border border-border bg-background p-3 shadow-sm sm:p-5 ${note.rotate}`}
          >
            <span className="font-mono text-[8px] tracking-[0.15em] text-muted">
              {note.title}
            </span>
            <div className="mt-4 space-y-2">
              {Array.from({ length: note.lines }).map((_, index) => (
                <div
                  key={index}
                  className="h-px bg-border"
                  style={{ width: `${90 - index * 12}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <span className="absolute bottom-4 left-4 font-mono text-[9px] tracking-[0.18em] text-muted">
        NOTES / 002
      </span>
    </div>
  );
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) return;

      const projects = gsap.utils.toArray<HTMLElement>(".work-project");

      projects.forEach((project) => {
        const visual = project.querySelector(".work-visual");
        const content = project.querySelector(".work-content");

        gsap.fromTo(
          visual,
          { autoAlpha: 0, y: 35 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: project,
              start: "top 82%",
              once: true,
            },
          },
        );

        gsap.fromTo(
          content,
          { autoAlpha: 0, y: 25 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            delay: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: project,
              start: "top 82%",
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );
  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative border-t border-border bg-transparent py-24 text-foreground sm:py-32 lg:py-40"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <header className="mb-20 flex items-center justify-between border-b border-border pb-5 sm:mb-28">
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-foreground" />
            <p className="font-mono text-[10px] uppercase tracking-[0.22em]">
              04 | Selected Work
            </p>
          </div>

          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Projects / 2026
          </p>
        </header>

        <div className="mb-20">
          <p className="mb-6 font-mono text-[10px] tracking-[0.2em] text-muted">
            IDEAS INTO IMPLEMENTATION
          </p>

          <h2
            id="work-heading"
            className="text-[clamp(3.5rem,9vw,8rem)] font-medium leading-[0.86] tracking-[-0.09em]"
          >
            Selected
            <span className="block text-muted">work.</span>
          </h2>
        </div>

        <div className="space-y-24 lg:space-y-36">
          {projects.map((project, index) => (
            <article
              key={project.number}
              className="work-project grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div
                className={`work-visual ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                {project.visual === "network" ? (
                  <NetworkVisual />
                ) : (
                  <NotesVisual />
                )}
              </div>

              <div
                className={`work-content ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div className="mb-7 flex items-center justify-between border-b border-border pb-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted">
                    PROJECT / {project.number}
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.12em] text-muted">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[0.92] tracking-[-0.075em]">
                  {project.name}
                </h3>

                <p className="mt-3 text-lg text-muted">{project.subtitle}</p>

                <p className="mt-8 max-w-lg text-sm leading-8 text-muted sm:text-base sm:leading-9">
                  {project.description}
                </p>

                <div className="mt-9">
                  <p className="mb-4 font-mono text-[9px] tracking-[0.18em] text-muted">
                    TECHNOLOGIES
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-border px-3 py-2 font-mono text-[9px] tracking-[0.08em]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-10 flex items-center gap-3 border-t border-border pt-5">
                  <span className="h-2 w-2 rounded-full bg-foreground" />
                  <span className="font-mono text-[9px] tracking-[0.16em] text-muted">
                    PROJECT OVERVIEW
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
