"use client";

import { useEffect, useState } from "react";

const phrases = [
  "Building digital experiences.",
  "Engineering thoughtful solutions.",
  "Exploring emerging technologies.",
  "Turning ideas into reality.",
  "Creating with code and purpose.",
];

export default function DynamicIntroduction() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveIndex((current) => (current + 1) % phrases.length);
      }
    }, 3500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <span
      key={activeIndex}
      className="dynamic-introduction-text"
      aria-label={phrases[activeIndex]}
    >
      {phrases[activeIndex]}
    </span>
  );
}
