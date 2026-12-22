"use client";

import { useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import ThemeTransition from "@/components/animations/theme-transition";

const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [transitionActive, setTransitionActive] = useState(false);

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const isDark = resolvedTheme === "dark";

  const handleThemeChange = () => {
    if (!mounted || transitionActive) return;
    setTransitionActive(true);
  };

  const handleCovered = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <>
      <button
        type="button"
        onClick={handleThemeChange}
        disabled={!mounted || transitionActive}
        aria-label={
          mounted
            ? `Switch to ${isDark ? "light" : "dark"} theme`
            : "Toggle colour theme"
        }
        aria-pressed={isDark}
        title={
          mounted
            ? `Switch to ${isDark ? "light" : "dark"} theme`
            : "Toggle theme"
        }
        className="group relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-border text-foreground transition-colors duration-300 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground disabled:cursor-wait"
      >
        <span
          className={`absolute text-lg transition-all duration-500 ease-out ${
            mounted && isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-50 opacity-0"
          }`}
          aria-hidden="true"
        >
          ☾
        </span>

        <span
          className={`absolute text-lg transition-all duration-500 ease-out ${
            mounted && !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-50 opacity-0"
          }`}
          aria-hidden="true"
        >
          ☼
        </span>

        {!mounted && (
          <span className="text-lg" aria-hidden="true">
            ◐
          </span>
        )}
      </button>

      <ThemeTransition
        active={transitionActive}
        onCovered={handleCovered}
        onComplete={() => setTransitionActive(false)}
      />
    </>
  );
}
