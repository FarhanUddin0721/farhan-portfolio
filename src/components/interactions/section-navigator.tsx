
"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";


const sections = [
  { number: "01", label: "HOME", id: "home" },
  { number: "02", label: "ABOUT", id: "about" },
  { number: "03", label: "EXPERTISE", id: "expertise" },
  { number: "04", label: "WORK", id: "work" },
  { number: "05", label: "CONTACT", id: "contact" },
];


export default function SectionNavigator() {
  const [active, setActive] = useState("home");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    const updateNavigator = () => {
      const activationPoint = window.innerHeight * 0.35;
      let currentSection = "home";

      sections.forEach((section) => {
        const element = document.getElementById(section.id);

        if (!element) return;

        if (element.getBoundingClientRect().top <= activationPoint) {
          currentSection = section.id;
        }
      });

      setActive((previous) =>
        previous === currentSection ? previous : currentSection,
      );

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;

      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleY: percentage,
          duration: 0.2,
          ease: "power2.out",
          overwrite: true,
        });
      }

      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavigator);
        ticking = true;
      }
    };

    updateNavigator();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const navigateTo = (id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const activeIndex = sections.findIndex(
    (section) => section.id === active,
  );

  return (
    <nav
      aria-label="Page sections"
      className="section-navigator"
    >
      {/* FIXED VERTICAL TRACK */}
      <div className="section-navigator-track" aria-hidden="true">
        <div
          ref={progressRef}
          className="section-navigator-progress"
        />
      </div>

      {/* STATIONARY CHECKPOINTS */}
      <div className="section-navigator-items">
        {sections.map((section, index) => {
          const isActive = active === section.id;
          const isReached = index <= activeIndex;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => navigateTo(section.id)}
              aria-label={`Navigate to ${section.label}`}
              aria-current={isActive ? "location" : undefined}
              className={`section-navigator-item ${
                isActive ? "is-active" : ""
              } ${isReached ? "is-reached" : ""}`}
            >
              <span className="section-navigator-number">
                {section.number}
              </span>

              <span className="section-navigator-label">
                {section.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
