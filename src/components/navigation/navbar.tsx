
"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/interactions/theme-toggle";


const navigationLinks = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "EXPERTISE", href: "#expertise" },
  { label: "WORK", href: "#work" },
  { label: "CONTACT", href: "#contact" },
];


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    let ticking = false;

    const updateNavigation = () => {
      setIsScrolled(window.scrollY > 35);

      const activationPoint = window.innerHeight * 0.35;
      let currentSection = "#home";

      navigationLinks.forEach((link) => {
        const section = document.getElementById(
          link.href.replace("#", ""),
        );

        if (!section) return;

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= activationPoint) {
          currentSection = link.href;
        }
      });

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection,
      );

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavigation);
        ticking = true;
      }
    };

    updateNavigation();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavigation = (href: string) => {
    setActiveSection(href);
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className={`relative mx-auto flex max-w-7xl items-center justify-between transition-all duration-500 ease-out ${
          isScrolled
            ? "mx-4 mt-3 rounded-2xl border border-border/80 bg-background/85 px-5 py-3 shadow-lg shadow-black/[0.04] backdrop-blur-xl md:mx-8 md:px-8"
            : "border-b border-border/80 px-6 py-5 sm:py-6 md:px-12 md:py-7 lg:px-16"
        }`}
      >
        {/* SIGNATURE BRAND */}
        <a
          href="#home"
          aria-label="Farhan Uddin — Home"
          onClick={() => handleNavigation("#home")}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden border border-foreground bg-foreground text-background transition-all duration-500 group-hover:rounded-full">
            <span className="text-xl font-semibold tracking-[-0.09em]">
              F.
            </span>
          </span>

          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[-0.045em] md:text-base">
              FARHAN UDDIN
            </span>

            <span className="mt-1.5 font-mono text-[8px] tracking-[0.2em] text-muted md:text-[9px]">
              DEVELOPER | ENGINEER
            </span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION DOCK */}
        <div className="navbar-dock relative hidden items-center gap-1 rounded-full border border-border/70 p-1 min-[900px]:flex">
          {/* CONTINUOUS DUAL BORDER RUNNERS */}
          <svg
            className="navbar-border-animation"
            viewBox="0 0 500 58"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect
              className="navbar-border-runner"
              x="1.5"
              y="1.5"
              width="497"
              height="55"
              rx="28"
              pathLength="1000"
            />

            <rect
              className="navbar-border-runner navbar-border-runner--two"
              x="1.5"
              y="1.5"
              width="497"
              height="55"
              rx="28"
              pathLength="1000"
            />
          </svg>

          {navigationLinks.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavigation(link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`group relative z-10 rounded-full px-4 py-2.5 font-mono text-[10px] tracking-[0.13em] transition-all duration-300 ${
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`h-1 w-1 rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-background"
                        : "bg-transparent group-hover:bg-foreground"
                    }`}
                  />

                  {link.label}
                </span>
              </a>
            );
          })}
        </div>

        {/* DESKTOP CONTROLS */}
        <div className="hidden items-center gap-4 min-[900px]:flex">
          <span className="h-6 w-px bg-border" />
          <ThemeToggle />
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex items-center gap-3 min-[900px]:hidden">
          <ThemeToggle />

          <button
            type="button"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-10 items-center gap-3 border border-border px-3 font-mono text-[10px] tracking-[0.15em] transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            {isOpen ? "CLOSE" : "MENU"}

            <span className="flex w-4 flex-col gap-[5px]" aria-hidden="true">
              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${
                  isOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />

              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${
                  isOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          id="mobile-navigation"
          aria-hidden={!isOpen}
          className={`absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl border border-border bg-background/95 shadow-2xl shadow-black/10 backdrop-blur-xl transition-all duration-500 min-[900px]:hidden ${
            isOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-3 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <span className="font-mono text-[9px] tracking-[0.2em] text-muted">
              NAVIGATION INDEX
            </span>

            <span className="font-mono text-[9px] text-muted">
              01 | 05
            </span>
          </div>

          <div className="p-3">
            {navigationLinks.map((link, index) => {
              const isActive = activeSection === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => handleNavigation(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-4 transition-colors duration-300 ${
                    isActive
                      ? "bg-foreground text-background"
                      : "text-foreground hover:bg-foreground/5"
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-[10px] opacity-50">
                      0{index + 1}
                    </span>

                    <span className="text-sm font-medium tracking-wide">
                      {link.label}
                    </span>
                  </span>

                  <span className="text-sm opacity-60" aria-hidden="true">
                    ↗
                  </span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-border px-5 py-4">
            <span className="font-mono text-[9px] tracking-[0.16em] text-muted">
              FARHAN UDDIN © 2026
            </span>

            <span className="font-mono text-[9px] text-muted">
              HYDERABAD | IN
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}
