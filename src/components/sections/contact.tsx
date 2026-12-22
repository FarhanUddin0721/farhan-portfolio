"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { MdEmail } from "react-icons/md";

import {
  FaPhoneAlt,
  FaWhatsapp,
  FaTelegramPlane,
  FaGithub,
  FaGitlab,
  FaCodepen,
  FaLinkedin,
  FaInstagram,
  FaSnapchatGhost,
  FaFacebook,
  FaDiscord,
} from "react-icons/fa";

import { SiX, SiLeetcode, SiKaggle, SiHackerrank, SiDevdotto, SiThreads} from "react-icons/si";


gsap.registerPlugin(ScrollTrigger, useGSAP);

const platforms = [
  {
    name: "Email",
    icon: MdEmail,
    url: "mailto:farhaanu851@gmail.com",
    detail: "Send me an email",
  },
  {
  name: "Phone",
  icon: FaPhoneAlt,
  url: "mailto:farhaanu851@gmail.com",
  detail: "+91 ••••• ••155 · Available upon request",
},
  {
  name: "WhatsApp",
  icon: FaWhatsapp,
  url: "mailto:farhaanu851@gmail.com",
  detail: "+91 ••••• ••155 · Available upon request",
},
  {
    name: "Telegram",
    icon: FaTelegramPlane,
    url: "https://t.me/FarhanUddin0721",
    detail: "@FarhanUddin0721",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/FarhanUddin0721",
    detail: "Explore my repositories",
  },
  {
    name: "GitLab",
    icon: FaGitlab,
    url: "https://gitlab.com/FarhanUddin0721",
    detail: "Explore my GitLab projects",
  },
  {
  name: "LeetCode",
  icon: SiLeetcode,
  url: "https://leetcode.com/u/FarhanUddin0721/",
  detail: "Explore my coding profile",
},
{
  name: "HackerRank",
  icon: SiHackerrank,
  url: "https://www.hackerrank.com/profile/farhaanu851",
  detail: "Explore my coding achievements",
},
{
  name: "CodePen",
  icon: FaCodepen,
  url: "https://codepen.io/FarhanUddin0721",
  detail: "Explore my frontend experiments",
},
{
  name: "DEV Community",
  icon: SiDevdotto,
  url: "https://dev.to/farhanuddin0721",
  detail: "Explore my developer articles",
},
{
  name: "Kaggle",
  icon: SiKaggle,
  url: "https://www.kaggle.com/farhanuddin7",
  detail: "Explore my Data Science profile",
},
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: "https://linkedin.com/in/farhanuddin0721",
    detail: "Connect professionally",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://instagram.com/_.farhan__7._",
    detail: "Follow my journey",
  },
  {
    name: "Snapchat",
    icon: FaSnapchatGhost,
    url: "https://www.snapchat.com/add/farhanuddin_7",
    detail: "Connect on Snapchat",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    url: "https://facebook.com/farhaan.uddin.5473",
    detail: "Find me on Facebook",
  },
  {
    name: "Twitter / X",
    icon: SiX,
    url: "https://twitter.com/FarhanUddin_7",
    detail: "Follow my updates",
  },
  {
  name: "Threads",
  icon: SiThreads,
  url: "https://www.threads.com/@_.farhan__7._",
  detail: "Connect with me on Threads",
},
  {
    name: "Discord",
    icon: FaDiscord,
    url: "https://discordapp.com/users/farhanuddin851",
    detail: "Connect on Discord",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formStatus === "sending") return;

    setFormStatus("sending");
    setFormMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message.");
      }

      setFormStatus("success");
      setFormMessage("Your message has been sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setFormStatus("error");
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [formMessage, setFormMessage] = useState("");

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) return;

      // Heading entrance animation
      gsap.fromTo(
        ".contact-heading",
        { autoAlpha: 0, y: 30 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-heading",
            start: "top 85%",
            once: true,
          },
        },
      );

      // Social card entrance animation
      gsap.fromTo(
        ".contact-card",
        { autoAlpha: 0, y: 25 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-grid",
            start: "top 85%",
            once: true,
          },
        },
      );

      // Social icon hover animations
const iconCleanups: (() => void)[] = [];

const cards =
  sectionRef.current?.querySelectorAll<HTMLElement>(".contact-card");

cards?.forEach((card) => {
  const icon = card.querySelector<HTMLElement>(".contact-card-icon");
  if (!icon) return;

  const enter = () => {
    gsap.to(icon, {
      rotate: 12,
      scale: 1.18,
      y: -2,
      duration: 0.35,
      ease: "back.out(2)",
      overwrite: "auto",
    });
  };

  const leave = () => {
    gsap.to(icon, {
      rotate: 0,
      scale: 1,
      y: 0,
      duration: 0.4,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  card.addEventListener("mouseenter", enter);
  card.addEventListener("mouseleave", leave);

  iconCleanups.push(() => {
    card.removeEventListener("mouseenter", enter);
    card.removeEventListener("mouseleave", leave);
  });
});

return () => {
  iconCleanups.forEach((cleanup) => cleanup());
};
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-border bg-transparent py-24 text-foreground sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <header className="mb-20 flex items-center justify-between border-b border-border pb-5 sm:mb-28">
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-foreground" />
            <p className="font-mono text-[10px] uppercase tracking-[0.22em]">
              05 | Get In Touch
            </p>
          </div>

          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Contact / 2026
          </p>
        </header>

        <div className="contact-heading mb-16">
          <p className="mb-6 font-mono text-[10px] tracking-[0.2em] text-muted">
            LET&apos;S CONNECT
          </p>

          <h2
            id="contact-heading"
            className="text-[clamp(3.5rem,9vw,8rem)] font-medium leading-[0.86] tracking-[-0.09em]"
          >
            Let&apos;s
            <span className="block text-muted">connect.</span>
          </h2>

          <p className="mt-10 max-w-xl text-sm leading-8 text-muted sm:text-base sm:leading-9">
            Have a project in mind, an opportunity to discuss, or simply want to
            connect? Find me on any of these platforms.
          </p>
        </div>

        {/* Direct Contact Form */}
        <div className="mb-24 border border-border p-6 sm:p-10 lg:p-12">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-4 font-mono text-[9px] tracking-[0.2em] text-muted">
                SEND A MESSAGE
              </p>

              <h3 className="text-3xl font-medium tracking-[-0.06em] sm:text-4xl">
                Have something in mind?
              </h3>
            </div>

            <p className="font-mono text-[9px] tracking-[0.14em] text-muted">
              I&apos;D LOVE TO HEAR FROM YOU
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-3 block font-mono text-[10px] tracking-[0.15em] text-muted"
                >
                  YOUR NAME *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      name: event.target.value,
                    })
                  }
                  placeholder="Enter your name"
                  className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-foreground"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-3 block font-mono text-[10px] tracking-[0.15em] text-muted"
                >
                  EMAIL ADDRESS *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      email: event.target.value,
                    })
                  }
                  placeholder="you@example.com"
                  className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-foreground"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-3 block font-mono text-[10px] tracking-[0.15em] text-muted"
              >
                SUBJECT *
              </label>

              <input
                id="contact-subject"
                type="text"
                required
                minLength={3}
                maxLength={150}
                value={formData.subject}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    subject: event.target.value,
                  })
                }
                placeholder="What would you like to discuss?"
                className="w-full border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-foreground"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-3 block font-mono text-[10px] tracking-[0.15em] text-muted"
              >
                YOUR MESSAGE *
              </label>

              <textarea
                id="contact-message"
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                value={formData.message}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    message: event.target.value,
                  })
                }
                placeholder="Tell me a little about your project, idea or opportunity..."
                className="w-full resize-y border-b border-border bg-transparent py-3 text-sm leading-7 text-foreground outline-none transition-colors placeholder:text-muted/60 focus:border-foreground"
              />
            </div>

            <div className="flex flex-col gap-5 pt-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={formStatus === "sending"}
                className="group flex w-fit items-center gap-5 border border-foreground px-7 py-4 text-xs tracking-[0.12em] transition-colors duration-300 hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-50"
              >
                {formStatus === "sending" ? "SENDING..." : "SEND MESSAGE"}

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>

              <p
                aria-live="polite"
                role="status"
                className={`text-xs ${
                  formStatus === "error"
                    ? "text-red-500"
                    : formStatus === "success"
                      ? "text-green-600"
                      : "text-muted"
                }`}
              >
                {formMessage}
              </p>
            </div>
          </form>
        </div>

        <div className="contact-grid grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

{platforms.map((platform, index) => {
  const Icon = platform.icon;
  const isPrivate =
    platform.name === "Phone" || platform.name === "WhatsApp";

  const cardContent = (
    <>
      <div
        ref={(element) => {
          iconRefs.current[index] = element;
        }}
        className="contact-card-icon flex h-12 w-12 shrink-0 items-center justify-center border border-border transition-colors duration-300 group-hover:border-background/30"
      >
        <Icon size={23} aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-base font-medium tracking-tight">
          {platform.name}
        </h3>

        <p
          className="mt-1 truncate text-xs text-muted transition-colors duration-300 group-hover:text-background/65"
        >
          {platform.detail}
        </p>
      </div>

      {!isPrivate && (
        <span
          aria-hidden="true"
          className="font-mono text-sm transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        >
          ↗
        </span>
      )}
    </>
  );

  const cardClass = `contact-card group flex min-h-[112px] items-center gap-5 border border-border p-5 transition-colors duration-300 sm:p-6 ${
    "hover:bg-foreground hover:text-background"
  }`;

  return isPrivate ? (
    <div
      key={platform.name}
      className={cardClass}
      aria-label={`${platform.name}: ${platform.detail}`}
    >
      {cardContent}
    </div>
  ) : (
    <a
      key={platform.name}
      href={platform.url}
      target={platform.url.startsWith("http") ? "_blank" : undefined}
      rel={
        platform.url.startsWith("http")
          ? "noopener noreferrer"
          : undefined
      }
      aria-label={`Connect via ${platform.name}`}
      className={cardClass}
    >
      {cardContent}
    </a>
  );
})}

        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] tracking-[0.16em] text-muted">
            AVAILABLE FOR CONNECTIONS & OPPORTUNITIES
          </p>

          <a
            href="mailto:farhaanu851@gmail.com"
            className="w-fit border-b border-foreground pb-1 text-sm transition-opacity hover:opacity-60"
          >
            Send an email ↗
          </a>
        </div>
      </div>
    </section>
  );
}
