"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import * as SimpleIcons from "simple-icons";
import * as LobeHub from "@lobehub/icons";
import type { ComponentType, SVGProps } from "react";
import type { IconType } from "react-icons";
import {
  DiJava,
  DiCss3,
  DiAws,
  DiPython,
  DiMysql,
  DiMongodb,
  DiReact,
  DiJavascript,
} from "react-icons/di";

import { FaJava, FaCss3Alt, FaAws, FaPython, FaReact } from "react-icons/fa6";
gsap.registerPlugin(ScrollTrigger, useGSAP);

type BrandIcon = {
  title: string;
  hex: string;
  path: string;
};

type SvgIcon = ComponentType<
  SVGProps<SVGSVGElement> & { size?: string | number }
>;

type LobeIconExport = SvgIcon & {
  Color?: SvgIcon;
};

type Skill = {
  name: string;
  icon?: string;
  abbreviation?: string;
  lobeIcon?: string;
  image?: string;
};

const skill = (
  name: string,
  icon?: string,
  abbreviation?: string,
  lobeIcon?: string,
  image?: string,
): Skill => ({
  name,
  icon,
  abbreviation,
  lobeIcon,
  image,
});

const deviconLogos: Record<string, IconType> = {
  siJava: DiJava,
  siCss3: DiCss3,
  siAmazonaws: DiAws,
  siPython: DiPython,
  siMysql: DiMysql,
  siMongodb: DiMongodb,
  siReact: DiReact,
  siJavascript: DiJavascript,
};

const fallbackLogos: Record<string, IconType> = {
  siJava: FaJava,
  siCss: FaCss3Alt,
  siAmazonaws: FaAws,
  siPython: FaPython,
  siReact: FaReact,
};

const lobeIcons = LobeHub as unknown as Record<string, LobeIconExport>;

const expertise = [
  {
    number: "01",
    title: "Programming Languages",
    description:
      "Languages and foundations for building software and solving problems.",
    skills: [
      skill("C", "siC"),
      skill("C++", "siCplusplus"),
      skill(
        "C#",
        undefined,
        undefined,
        undefined,
        "/images/technology/csharp.svg",
      ),
      skill("Java", "siJava"),
      skill("Python", "siPython"),
      skill("JavaScript", "siJavascript"),
      skill("TypeScript", "siTypescript"),
      skill("R", "siR"),
      skill("SQL", undefined, "SQL"),
      skill("PHP", "siPhp"),
      skill("Rust", "siRust"),
      skill("Kotlin", "siKotlin"),
    ],
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description:
      "Building responsive interfaces, applications, APIs and real-time experiences.",
    skills: [
      skill("HTML5", "siHtml5"),
      skill("CSS3", "siCss3"),
      skill("React.js", "siReact"),
      skill("Next.js", "siNextdotjs"),
      skill("Tailwind CSS", "siTailwindcss"),
      skill("Bootstrap", "siBootstrap"),
      skill("Vue.js", "siVuedotjs"),
      skill("GSAP", "siGreensock"),
      skill("Node.js", "siNodedotjs"),
      skill("Express.js", "siExpress"),
      skill("NestJS", "siNestjs"),
      skill("Django", "siDjango"),
      skill("FastAPI", "siFastapi"),
      skill("Spring Boot", "siSpringboot"),
      skill("REST APIs", undefined, "API"),
      skill("GraphQL", "siGraphql"),
      skill("JWT", undefined, "JWT"),
      skill("OAuth 2.0", undefined, "OAuth"),
      skill("WebSockets", undefined, "WS"),
      skill("Socket.IO", "siSocketdotio"),
    ],
  },
  {
    number: "03",
    title: "Databases",
    description:
      "Working with relational, document-based and in-memory data systems.",
    skills: [
      skill("MongoDB", "siMongodb"),
      skill("PostgreSQL", "siPostgresql"),
      skill("MySQL", "siMysql"),
      skill("Redis", "siRedis"),
      skill("Firebase", "siFirebase"),
      skill("Supabase", "siSupabase"),
      skill("Prisma", "siPrisma"),
    ],
  },
  {
    number: "04",
    title: "Data Analytics",
    description:
      "Exploring, processing, analysing and communicating data insights.",
    skills: [
      skill("NumPy", "siNumpy"),
      skill("Pandas", "siPandas"),
      skill("Polars", "siPolars"),
      skill(
        "Matplotlib",
        undefined,
        undefined,
        undefined,
        "/images/technology/matplotlib.svg",
      ),
      skill(
        "Seaborn",
        undefined,
        undefined,
        undefined,
        "/images/technology/seaborn.svg",
      ),
      skill("Plotly", "siPlotly"),
      skill(
        "Power BI",
        undefined,
        undefined,
        undefined,
        "/images/technology/powerbi.svg",
      ),
      skill(
        "Tableau",
        undefined,
        undefined,
        undefined,
        "/images/technology/tableau.svg",
      ),
      skill(
        "Excel",
        undefined,
        undefined,
        undefined,
        "/images/technology/excel.svg",
      ),
      skill("Jupyter Notebook", "siJupyter"),
      skill("SciPy", "siScipy"),
      skill(
        "Statsmodels",
        undefined,
        undefined,
        undefined,
        "/images/technology/statsmodels.svg",
      ),
      skill("Statistics", undefined, "Σ"),
    ],
  },
  {
    number: "05",
    title: "Data Science & AI",
    description:
      "Machine learning, intelligent systems and data-driven applications.",
    skills: [
      skill("Scikit-learn", "siScikitlearn"),
      skill("PyTorch", "siPytorch"),
      skill("TensorFlow", "siTensorflow"),
      skill("Keras", "siKeras"),
      skill(
        "XGBoost",
        undefined,
        undefined,
        undefined,
        "/images/technology/xgboost.svg",
      ),
      skill("OpenCV", "siOpencv"),
      skill("NLTK", undefined, "NLTK"),
      skill("spaCy", "siSpacy"),
      skill("Hugging Face", "siHuggingface"),
      skill("LangChain", "siLangchain"),
    ],
  },
  {
    number: "06",
    title: "Developer Tools & DevOps",
    description:
      "Development workflows, cloud platforms, version control and deployment.",
    skills: [
      skill("Git", "siGit"),
      skill("GitHub", "siGithub"),
      skill("GitLab", "siGitlab"),
      skill(
        "VS Code",
        undefined,
        undefined,
        undefined,
        "/images/technology/vscode.svg",
      ),
      skill("Postman", "siPostman"),
      skill("Docker", "siDocker"),
      skill("Kubernetes", "siKubernetes"),
      skill("GitHub Actions", "siGithubactions"),
      skill("GitLab CI/CD", "siGitlab"),
      skill("AWS", "siAmazonaws"),
      skill(
        "Microsoft Azure",
        undefined,
        undefined,
        undefined,
        "/images/technology/azure.svg",
      ),
      skill("Google Cloud", "siGooglecloud"),
      skill("Linux", "siLinux"),
      skill("Vercel", "siVercel"),
      skill("Netlify", "siNetlify"),
      skill("Cloudflare", "siCloudflare"),
    ],
  },
  {
    number: "07",
    title: "AI Tools & Assistants",
    description:
      "AI assistants, coding agents, creative platforms and automation tools.",
    skills: [
      skill("ChatGPT", undefined, undefined, "OpenAI"),
      skill("Claude", undefined, undefined, "Claude"),
      skill("Gemini", undefined, undefined, "Gemini"),
      skill("Perplexity", undefined, undefined, "Perplexity"),
      skill("Codex", undefined, undefined, "Codex"),
      skill("Microsoft Copilot", undefined, undefined, "Copilot"),
      skill("Cursor", undefined, undefined, "Cursor"),
      skill("GitHub Copilot", undefined, undefined, "GithubCopilot"),
      skill("Antigravity", undefined, undefined, "Antigravity"),
      skill("Figma", undefined, undefined, "Figma"),
      skill("Lovable", undefined, undefined, "Lovable"),
      skill(
        "Canva",
        undefined,
        undefined,
        undefined,
        "/images/technology/canva.svg",
      ),
      skill("OpenAI API", undefined, undefined, "OpenAI"),
      skill("LangChain", undefined, undefined, "LangChain"),
      skill("Kaggle", "siKaggle"),
      skill("Google Colab", undefined, undefined, "Colab"),
      skill("n8n", "siN8n"),
      skill(
        "Gamma",
        undefined,
        undefined,
        undefined,
        "/images/technology/gamma.svg",
      ),
      skill("Notion AI", undefined, undefined, "Notion"),
      skill(
        "Power Automate",
        undefined,
        undefined,
        undefined,
        "/images/technology/power-automate.svg",
      ),
      skill("NotebookLM", undefined, undefined, "NotebookLM"),
    ],
  },
];

function TechnologyLogo({ item }: { item: Skill }) {
  // 1. Locally downloaded SVG brand assets
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt={`${item.name} logo`}
        width={36}
        height={36}
        className={`expertise-image-logo ${
          item.name === "C#" ? "expertise-csharp-logo" : ""
        }`}
      />
    );
  }

  // 2. Devicon logos
  const Devicon = item.icon ? deviconLogos[item.icon] : undefined;

  if (Devicon) {
    return (
      <Devicon
        className="expertise-react-logo"
        aria-label={`${item.name} logo`}
        title={`${item.name} logo`}
      />
    );
  }

  // 3. Font Awesome brand logos
  const FontAwesome = item.icon ? fallbackLogos[item.icon] : undefined;

  if (FontAwesome) {
    return (
      <FontAwesome
        className="expertise-react-logo"
        aria-label={`${item.name} logo`}
        title={`${item.name} logo`}
      />
    );
  }

  // 4. LobeHub brand logos
  if (item.lobeIcon) {
    const LobeIcon = lobeIcons[item.lobeIcon];
    const Logo = LobeIcon?.Color ?? LobeIcon;

    if (Logo) {
      return (
        <Logo
          className="expertise-lobehub-logo"
          width={36}
          height={36}
          role="img"
          aria-label={`${item.name} logo`}
        />
      );
    }
  }

  // 5. Simple Icons logos
  const icon = item.icon
    ? (SimpleIcons as unknown as Record<string, BrandIcon>)[item.icon]
    : undefined;

  if (icon) {
    return (
      <svg
        className="expertise-logo"
        viewBox="0 0 24 24"
        role="img"
        aria-label={`${item.name} logo`}
        style={{ color: `#${icon.hex}` }}
      >
        <path d={icon.path} fill="currentColor" />
      </svg>
    );
  }

  // 6. Typographic marks for technologies without a dedicated logo
  return (
    <span className="expertise-logo-fallback" aria-hidden="true">
      {item.abbreviation ?? item.name.slice(0, 2)}
    </span>
  );
}

export default function Expertise() {
  const expertiseRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categoryFilters = [
    "All",
    ...expertise.map((category) => category.title),
  ];

  useGSAP(
    () => {
      const groups = gsap.utils.toArray<HTMLElement>(".expertise-group");

      groups.forEach((group) => {
        const grid = group.querySelector<HTMLElement>(".expertise-grid");

        const cards = gsap.utils.toArray<HTMLElement>(
          group.querySelectorAll(".expertise-card"),
        );

        if (!grid || cards.length === 0) return;

        const animateCards = () => {
          const gridRect = grid.getBoundingClientRect();

          const centerX = gridRect.left + gridRect.width / 2;
          const centerY = gridRect.top + gridRect.height / 2;

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: group,
              start: "top 82%",
              toggleActions: "play reverse play reverse",
              invalidateOnRefresh: true,
            },
            onComplete: () => {
              gsap.set(cards, {
                clearProps: "transform",
              });
            },
          });

          timeline.fromTo(
            cards,
            {
              x: (index, element) => {
                const rect = element.getBoundingClientRect();
                return centerX - (rect.left + rect.width / 2);
              },

              y: (index, element) => {
                const rect = element.getBoundingClientRect();
                return centerY - (rect.top + rect.height / 2);
              },

              rotation: (index) =>
                index % 2 === 0 ? -12 - (index % 4) * 3 : 12 + (index % 4) * 3,

              scale: 0.35,
              opacity: 0,
              transformOrigin: "center center",
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 1.15,
              stagger: {
                each: 0.045,
                from: "center",
              },
              ease: "back.out(1.35)",
              clearProps: "willChange",
            },
          );
        };

        animateCards();
      });
    },
    {
      scope: expertiseRef,
      dependencies: [activeCategory],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={expertiseRef}
      id="expertise"
      className="expertise-section"
      aria-labelledby="expertise-heading"
    >
      <div className="expertise-container">
        <header className="expertise-heading">
          <span className="expertise-eyebrow font-mono text-[10px] uppercase tracking-[0.22em]">03 | TECHNICAL CAPABILITIES</span>

          <h2 id="expertise-heading">
            Technologies <span>& tools.</span>
          </h2>

          <p className="expertise-intro">
            A collection of programming languages, frameworks, platforms and
            technologies I work with to build software and explore data-driven
            solutions.
          </p>
        </header>

        <nav className="expertise-filters" aria-label="Filter technologies">
          {categoryFilters.map((category) => (
            <button
              key={category}
              type="button"
              className={`expertise-filter ${
                activeCategory === category ? "is-active" : ""
              }`}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>

        <div className="expertise-groups">
          {expertise
            .filter(
              (category) =>
                activeCategory === "All" || category.title === activeCategory,
            )
            .map((category) => (
              <section
                key={category.number}
                className="expertise-group"
                aria-labelledby={`expertise-${category.number}`}
              >
                <div className="expertise-group-heading">
                  <span className="expertise-group-number">
                    {category.number}
                  </span>

                  <div>
                    <h3 id={`expertise-${category.number}`}>
                      {category.title}
                    </h3>

                    <p>{category.description}</p>
                  </div>

                  <span className="expertise-group-count">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="expertise-grid">
                  {category.skills.map((item) => (
                    <article
                      key={item.name}
                      className="expertise-card"
                      title={item.name}
                      onPointerMove={(event) => {
                        const rect =
                          event.currentTarget.getBoundingClientRect();
                        const x = event.clientX - rect.left;
                        const y = event.clientY - rect.top;

                        event.currentTarget.style.setProperty(
                          "--pointer-x",
                          `${x}px`,
                        );
                        event.currentTarget.style.setProperty(
                          "--pointer-y",
                          `${y}px`,
                        );

                        const rotateX = (y / rect.height - 0.5) * -10;
                        const rotateY = (x / rect.width - 0.5) * 10;

                        event.currentTarget.style.setProperty(
                          "--tilt-x",
                          `${rotateX}deg`,
                        );
                        event.currentTarget.style.setProperty(
                          "--tilt-y",
                          `${rotateY}deg`,
                        );
                      }}
                      onPointerLeave={(event) => {
                        event.currentTarget.style.setProperty(
                          "--tilt-x",
                          "0deg",
                        );
                        event.currentTarget.style.setProperty(
                          "--tilt-y",
                          "0deg",
                        );
                      }}
                    >
                      <div className="expertise-card-inner">
                        <div className="expertise-card-logo">
                          <TechnologyLogo item={item} />
                        </div>

                        <span className="expertise-card-name">{item.name}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
        </div>

        <footer className="expertise-footer">
          <span>ALWAYS LEARNING. ALWAYS BUILDING.</span>
          <span>HYDERABAD, INDIA</span>
        </footer>
      </div>
    </section>
  );
}
