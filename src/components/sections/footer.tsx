"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import {
  FaArrowRight,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaCheck,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EMAIL = "farhaanu851@gmail.com";

const navigation = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "EXPERTISE", href: "#expertise" },
  { label: "WORK", href: "#work" },
  { label: "CONTACT", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/FarhanUddin0721",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/farhanuddin0721",
    icon: FaLinkedin,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/_.farhan__7._",
    icon: FaInstagram,
  },
  {
    label: "Email",
    href: `mailto:${EMAIL}`,
    icon: FaEnvelope,
  },
];

// Fixed positions make the star field deterministic.
const stars = Array.from({ length: 42 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 97}%`,
  top: `${(index * 53 + 7) % 94}%`,
  size: index % 13 === 0 ? 3 : index % 4 === 0 ? 2 : 1,
  delay: `${(index % 9) * -0.8}s`,
  duration: `${3 + (index % 5)}s`,
  opacity: 0.2 + (index % 5) * 0.09,
}));

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  const [localTime, setLocalTime] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      setLocalTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date()),
      );
    };

    updateTime();

    const interval = window.setInterval(updateTime, 60_000);

    return () => window.clearInterval(interval);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const footer = footerRef.current;

      if (!footer) return;

      if (reduceMotion) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".footer-main",
          start: "top 82%",
          once: true,
        },
      });

      timeline
        .from(".footer-eyebrow", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          ".footer-heading-line",
          {
            yPercent: 110,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.14,
            ease: "power4.out",
          },
          "-=0.25",
        )
        .from(
          ".footer-heading-rule",
          {
            scaleX: 0,
            duration: 0.9,
            transformOrigin: "left",
            ease: "power3.inOut",
          },
          "-=0.35",
        )
        .from(
          ".footer-cta",
          {
            y: 30,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.3",
        )
        .from(
          ".footer-column",
          {
            y: 25,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.13,
            ease: "power3.out",
          },
          "-=0.25",
        )
        .from(
          ".footer-bottom",
          {
            y: 15,
            autoAlpha: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.2",
        );

      // Independent orbital rotations.
      gsap.to(".footer-orbit-outer", {
        rotation: 360,
        duration: 48,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".footer-orbit-inner", {
        rotation: -360,
        duration: 34,
        repeat: -1,
        ease: "none",
      });

      // Gentle star twinkling, active only while footer is visible.
      const starTweens: gsap.core.Tween[] = [];

      footer.querySelectorAll(".footer-star").forEach((star, index) => {
        const tween = gsap.to(star, {
          opacity: index % 3 === 0 ? 0.95 : 0.65,
          scale: index % 5 === 0 ? 1.7 : 1.3,
          duration: 1.5 + (index % 4) * 0.5,
          repeat: -1,
          yoyo: true,
          delay: (index % 7) * 0.25,
          ease: "sine.inOut",
          paused: true,
        });

        starTweens.push(tween);
      });

      const starTrigger = ScrollTrigger.create({
        trigger: footer,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => starTweens.forEach((tween) => tween.play()),
        onEnterBack: () => starTweens.forEach((tween) => tween.play()),
        onLeave: () => starTweens.forEach((tween) => tween.pause()),
        onLeaveBack: () => starTweens.forEach((tween) => tween.pause()),
      });

      // Shooting stars: occasional, restrained movement.
      const shootingStars = gsap.utils.toArray<HTMLElement>(
        ".footer-shooting-star",
      );

      const shootingTimeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 5,
      });

      shootingStars.forEach((star, index) => {
        shootingTimeline
          .set(star, { autoAlpha: 0, x: 0, y: 0 })
          .to(star, {
            autoAlpha: 0.8,
            x: index % 2 === 0 ? -150 : -110,
            y: 100,
            duration: 1.1,
            ease: "power1.out",
          })
          .set(star, { autoAlpha: 0 });
      });

      // CTA arrow motion.
      const cta = ctaRef.current;
      const arrow = cta?.querySelector(".footer-cta-arrow");

      const enter = () => {
        if (!arrow) return;

        gsap.to(arrow, {
          x: 7,
          y: -5,
          duration: 0.35,
          ease: "power3.out",
        });
      };

      const leave = () => {
        if (!arrow) return;

        gsap.to(arrow, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
        });
      };

      cta?.addEventListener("mouseenter", enter);
      cta?.addEventListener("mouseleave", leave);

      return () => {
        cta?.removeEventListener("mouseenter", enter);
        cta?.removeEventListener("mouseleave", leave);

        starTweens.forEach((tween) => tween.kill());
        starTrigger.kill();
        shootingTimeline.kill();
      };
    },
    { scope: footerRef },
  );

  return (
    <footer
      ref={footerRef}
      className="relative z-[3] isolate overflow-hidden border-t border-border bg-transparent text-foreground"
    >
      {/* Atmospheric star field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {stars.map((star) => (
          <span
            key={star.id}
            className="footer-star absolute block rounded-full bg-foreground"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              transform: "scale(1)",
            }}
          />
        ))}

        <span className="footer-shooting-star absolute right-[12%] top-[20%] h-px w-24 -rotate-[35deg] bg-gradient-to-r from-transparent via-foreground to-transparent opacity-0" />

        <span className="footer-shooting-star absolute right-[32%] top-[55%] h-px w-20 -rotate-[35deg] bg-gradient-to-r from-transparent via-foreground to-transparent opacity-0" />

        <div className="footer-orbit-outer absolute -right-52 top-20 h-[450px] w-[450px] rounded-full border border-border/40 sm:-right-36 sm:h-[570px] sm:w-[570px] lg:right-[-60px] lg:h-[650px] lg:w-[650px]">
          <span className="absolute left-[17%] top-[18%] h-2 w-2 rounded-full bg-foreground/70" />
        </div>

        <div className="footer-orbit-inner absolute -right-32 top-36 h-[310px] w-[310px] rounded-full border border-dashed border-border/50 sm:-right-16 sm:h-[410px] sm:w-[410px] lg:right-[25px] lg:h-[470px] lg:w-[470px]">
          <span className="absolute right-[10%] top-[50%] h-2 w-2 rounded-full bg-muted" />
        </div>
      </div>

      <div className="footer-main relative z-10 mx-auto max-w-[1600px] px-6 pb-10 pt-24 sm:px-10 sm:pt-32 lg:px-20 lg:pt-40">
        {/* Top information */}
        <div className="footer-eyebrow mb-14 flex flex-col justify-between gap-5 sm:mb-20 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-foreground" />

            <p className="font-mono text-[10px] tracking-[0.2em] text-muted sm:text-xs">
              THE NEXT CHAPTER STARTS HERE
            </p>
          </div>

          <p className="font-mono text-[10px] tracking-[0.14em] text-muted sm:text-xs">
            HYDERABAD, INDIA · {localTime || "--:--"}
          </p>
        </div>

        {/* Main headline */}
        <div className="relative">
          <h2
            aria-label="Good ideas. Bold execution. Endless possibilities."
            className="text-[clamp(3.2rem,10vw,10.5rem)] font-medium leading-[0.88] tracking-[-0.095em]"
          >
            <span className="block overflow-hidden pb-2">
              <span className="footer-heading-line block">
                GOOD IDEAS<span className="text-muted">.</span>
              </span>
            </span>

            <span className="block overflow-hidden pb-2">
              <span className="footer-heading-line block text-muted">
                BOLD EXECUTION.
              </span>
            </span>

            <span className="block overflow-hidden pb-2">
              <span className="footer-heading-line block">ENDLESS</span>
            </span>

            <span className="block overflow-hidden pb-2">
              <span className="footer-heading-line block">
                POSSIBILITIES<span className="text-muted">.</span>
              </span>
            </span>
          </h2>

          <div className="footer-heading-rule mt-8 h-px w-full bg-border" />
        </div>

        {/* Contact CTA */}
        <div className="footer-cta mt-16 flex flex-col justify-between gap-8 border-b border-border pb-12 sm:mt-20 sm:flex-row sm:items-end sm:pb-16 lg:mt-24">
          <div>
            <p className="mb-5 font-mono text-[10px] tracking-[0.2em] text-muted sm:text-xs">
              HAVE A PROJECT, IDEA OR OPPORTUNITY?
            </p>

            <a
              ref={ctaRef}
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-4 text-2xl font-medium tracking-[-0.06em] transition-opacity hover:opacity-60 sm:text-4xl lg:text-5xl"
            >
              Let&apos;s make it happen.
              <FaArrowRight
                aria-hidden="true"
                className="footer-cta-arrow shrink-0 text-lg sm:text-2xl"
              />
            </a>
          </div>

          <a
            href={`mailto:${EMAIL}`}
            aria-label="Send Farhan an email"
            className="group flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 hover:rotate-45 hover:bg-foreground hover:text-background sm:h-24 sm:w-24"
          >
            <FaArrowRight
              aria-hidden="true"
              className="-rotate-45 text-xl transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

        {/* Footer information */}
        <div className="mt-20 grid gap-14 border-b border-border pb-16 sm:mt-24 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr] lg:gap-16 lg:pb-20">
          {/* Identity */}
          <div className="footer-column flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="font-mono text-center text-bold text-sm tracking-[0.17em] sm:text-base">
              FARHAN UDDIN<span className="text-muted">®</span>
            </p>

            <p className="mt-6 max-w-sm text-center text-base leading-8 text-muted sm:text-left sm:text-lg sm:leading-9">
              Building, learning and exploring the possibilities of technology
              through creativity and code.
            </p>

            <p className="mt-8 font-mono text-[10px] text-center tracking-[0.16em] text-muted">
              DEVELOPER | ENGINEER
            </p>

            <div className="mt-8 flex w-full flex-wrap items-center justify-center gap-4 sm:justify-start">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={`Visit ${social.label}`}
                    target={
                      social.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex h-12 w-12 items-center justify-center rounded-full border border-border bg-transparent text-muted transition-all duration-300 hover:-translate-y-1.5 hover:border-foreground hover:bg-foreground hover:text-background active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-column flex flex-col items-center text-center sm:items-start sm:text-left">
            <p className="mb-7 text-center font-mono text-[10px] tracking-[0.2em] text-muted sm:text-left sm:text-xs">
              EXPLORE
            </p>

            <nav aria-label="Footer navigation" className="flex flex-col items-center gap-5 sm:items-start">
              {navigation.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex w-fit items-center gap-4 text-sm transition-opacity hover:opacity-50 sm:text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  <span className="font-mono text-[10px] text-muted">
                    0{index + 1}
                  </span>

                  <span>{item.label}</span>

                  <span className="translate-x-[-5px] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                    ↗
                  </span>
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="footer-column flex w-full flex-col items-center text-center sm:items-start sm:text-left">
            <p className="mb-7 w-full text-center font-mono text-[10px] tracking-[0.2em] text-muted sm:text-left sm:text-xs">
              GET IN TOUCH
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="inline-block break-all text-center text-base transition-opacity hover:opacity-50 sm:text-left sm:text-lg"
            >
              {EMAIL} ↗
            </a>

            <p className="mt-5 max-w-sm text-center text-sm leading-7 text-muted sm:text-left">
              Have a question, an idea or something worth building together?
              Drop me a message.
            </p>

            <div className="mt-6 flex w-full flex-col items-center gap-4 sm:items-start">
              <button
                type="button"
                onClick={copyEmail}
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-3 border-b border-border pb-2 text-xs transition-colors hover:border-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
              >
                {copied ? (
                  <>
                    <FaCheck aria-hidden="true" />
                    EMAIL COPIED
                  </>
                ) : (
                  <>
                    <FaEnvelope aria-hidden="true" />
                    COPY EMAIL ADDRESS
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="footer-bottom flex flex-col items-center gap-5 border-t border-border pt-8 text-center sm:flex-row sm:justify-between sm:gap-6 sm:text-left">
          <p className="w-full text-[10px] leading-6 tracking-[0.12em] text-muted sm:w-auto sm:text-xs">
            © {new Date().getFullYear()} FARHAN UDDIN.
            <span className="block sm:inline"> ALL RIGHTS RESERVED.</span>
          </p>

          <p className="w-full text-[10px] leading-6 tracking-[0.12em] text-muted sm:w-auto sm:text-xs">
            DESIGNED WITH INTENTION.
            <span className="block sm:inline"> BUILT WITH CODE.</span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-full py-2 text-[10px] leading-6 tracking-[0.12em] text-muted transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:w-auto sm:text-xs"
          >
            BACK TO THE BEGINNING ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
