
const semesterResults = [
  { semester: "Semester 01", sgpa: 9.31 },
  { semester: "Semester 02", sgpa: 9.71 },
  { semester: "Semester 03", sgpa: 9.18 },
  { semester: "Semester 04", sgpa: 9.38 },
  { semester: "Semester 05", sgpa: 9.29 },
  { semester: "Semester 06", sgpa: 9.18 },
];

const academicRecords = [
  {
    number: "01",
    category: "SCHOOL",
    qualification: "Class 10",
    result: "10.0",
    suffix: "/10",
    institution: "Mount Mercy School",
  },
  {
    number: "02",
    category: "INTERMEDIATE",
    qualification: "Intermediate",
    result: "98.3",
    suffix: "%",
    institution: "MS Junior College",
  },
  {
    number: "03",
    category: "UNDERGRADUATE",
    qualification: "Overall average",
    result: "9.34",
    suffix: "/10",
    institution: "MJCET · Computer Science",
  },
];

const profileDetails = [
  { label: "DEGREE", value: "B.E. Computer Science and Engineering" },
  {
    label: "INSTITUTION",
    value: "Muffakham Jah College of Engineering and Technology",
  },
  { label: "YEAR", value: "Fourth Year" },
  { label: "LOCATION", value: "Hyderabad, India" },
];

const interests = [
  "Software engineering",
  "Problem solving",
  "Data science",
  "Technology and innovation",
  "Building meaningful solutions",
  "Continuous learning",
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-[3] overflow-hidden border-t border-border bg-transparent py-28 text-foreground sm:py-36 lg:py-40"
    >
      {/* BACKGROUND GEOMETRY */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-border/40" />
        <div className="absolute -right-20 top-40 h-[350px] w-[350px] rounded-full border border-dashed border-border/40" />
        <div className="absolute -left-48 bottom-[20%] h-[420px] w-[420px] rounded-full border border-border/30" />
        <div className="absolute left-0 top-[38%] h-px w-full bg-border/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16">

        {/* SECTION HEADER */}
        <div className="mb-24 flex items-center justify-between border-b border-border pb-5 sm:mb-32">
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-foreground" />
            <p className="font-mono text-[10px] uppercase tracking-[0.22em]">
              02 | About
            </p>
          </div>

          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Personal Profile | 2026
          </p>
        </div>

        {/* INTRODUCTION */}
        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24">
          <div>
            <div className="mb-9 flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-[0.18em] text-muted">
                THE PERSON BEHIND THE WORK
              </span>
              <span className="h-px w-12 bg-border" />
              <span className="font-mono text-[9px] text-muted">
                001
              </span>
            </div>

            <h2
              id="about-heading"
              className="text-[clamp(3.8rem,8.5vw,8rem)] font-medium leading-[0.84] tracking-[-0.09em]"
            >
              More than
              <span className="block text-muted">just code.</span>
            </h2>

            <div className="mt-12 flex items-center gap-4">
              <span className="text-xl">✳</span>
              <p className="font-mono text-[9px] uppercase tracking-[0.19em] text-muted sm:text-[10px]">
                Curiosity | Logic | Engineering
              </p>
            </div>

            {/* PROFESSIONAL SUMMARY */}
            <div className="mt-14 max-w-2xl space-y-6 text-sm leading-8 text-muted sm:text-base sm:leading-9">
              <p>
                I&apos;m Farhan Uddin, a Computer Science and Engineering
                undergraduate at Muffakham Jah College of Engineering and
                Technology, Hyderabad. I&apos;m driven by an interest in
                technology, software development and the process of turning
                complex problems into meaningful digital solutions.
              </p>

              <p>
                My academic journey has strengthened my foundation in
                programming, logical reasoning and analytical thinking.
                I enjoy understanding challenges, exploring different
                approaches and translating ideas into practical solutions.
              </p>

              <p>
                I&apos;m particularly interested in software engineering
                and the broader possibilities of technology. I enjoy
                understanding how ideas evolve into useful products,
                how systems solve real-world problems and how thoughtful
                design can improve everyday experiences.
              </p>

              <p>
                Beyond academics, I&apos;m exploring data science and
                expanding my understanding of data-driven problem solving.
                I believe in continuous learning, practical experimentation
                and approaching every challenge with curiosity and purpose.
              </p>
            </div>

            {/* ACTIONS */}
            <div className="mt-12 flex flex-wrap gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-4 border border-foreground bg-foreground px-6 py-4 text-[10px] tracking-[0.13em] text-background transition-all duration-300 hover:bg-transparent hover:text-foreground"
              >
                EXPLORE MY WORK
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-4 border border-border px-6 py-4 text-[10px] tracking-[0.13em] transition-colors duration-300 hover:border-foreground"
              >
                GET IN TOUCH
                <span>↗</span>
              </a>
            </div>
          </div>

          {/* IDENTITY PANEL */}
          <aside className="relative lg:pt-20">
            <div className="relative border border-border bg-background/40 p-7 backdrop-blur-sm sm:p-9">

              {/* CORNER DETAILS */}
              <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-foreground" />
              <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-foreground" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-foreground" />
              <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-foreground" />

              <div className="mb-12 flex items-center justify-between">
                <span className="font-mono text-[9px] tracking-[0.18em]">
                  PERSONAL | PROFILE
                </span>
                <span className="font-mono text-[9px] text-muted">
                  02.01
                </span>
              </div>

              {/* TYPOGRAPHIC IDENTITY */}
              <div className="relative flex min-h-48 items-center justify-center overflow-hidden border-y border-border py-10">
                <span
                  aria-hidden="true"
                  className="select-none text-[clamp(8rem,17vw,13rem)] font-medium leading-none tracking-[-0.13em] text-foreground/[0.07]"
                >
                  FU.
                </span>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-medium tracking-[-0.1em] sm:text-6xl">
                    F<span className="text-muted">.</span>
                  </span>
                  <span className="mt-3 font-mono text-[9px] tracking-[0.22em] text-muted">
                    FARHAN UDDIN
                  </span>
                </div>

                <span className="absolute right-4 top-4 h-2 w-2 rounded-full bg-foreground" />
                <span className="absolute bottom-4 left-4 h-2 w-2 rounded-full border border-foreground" />
              </div>

              <div className="mb-8 mt-9">
                <p className="text-2xl font-medium tracking-[-0.06em]">
                  Farhan Uddin
                </p>
                <p className="mt-2 font-mono text-[9px] tracking-[0.15em] text-muted">
                  COMPUTER SCIENCE & ENGINEERING
                </p>
              </div>

              <dl>
                {profileDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid grid-cols-[100px_1fr] gap-4 border-t border-border py-5 sm:grid-cols-[115px_1fr]"
                  >
                    <dt className="font-mono text-[9px] tracking-[0.13em] text-muted">
                      {detail.label}
                    </dt>
                    <dd className="text-xs leading-6 sm:text-sm">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                <span className="font-mono text-[9px] tracking-[0.15em] text-muted">
                  HYDERABAD | INDIA
                </span>
                <span className="font-mono text-[9px] text-muted">
                  PROFILE 001
                </span>
              </div>
            </div>

            {/* ACADEMIC HIGHLIGHT */}
            <div className="mt-5 border border-border p-7 sm:p-8">
              <p className="font-mono text-[9px] tracking-[0.16em] text-muted">
                UNDERGRADUATE ACADEMIC PERFORMANCE
              </p>

              <div className="mt-4 flex items-end justify-between">
                <p className="text-6xl font-medium leading-none tracking-[-0.09em] tabular-nums">
                  9.34
                  <span className="ml-1 text-xl text-muted">/10</span>
                </p>
                <span className="pb-1 font-mono text-[9px] text-muted">
                  SIX SEMESTERS
                </span>
              </div>

              <div className="mt-7 h-px w-full bg-border">
                <div className="h-px w-[93.4%] bg-foreground" />
              </div>
            </div>
          </aside>
        </div>

        {/* EDUCATION */}
        <div className="mt-36 border-t border-border pt-10 sm:mt-44">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted">
                02 | EDUCATION
              </p>

              <h3 className="mt-6 text-[clamp(3rem,6.5vw,6rem)] font-medium leading-none tracking-[-0.08em]">
                Built on
                <span className="text-muted"> foundations.</span>
              </h3>
            </div>

            <p className="max-w-xs text-sm leading-7 text-muted">
              Each stage represents a part of my academic journey,
              shaping the knowledge and discipline I bring to engineering.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {academicRecords.map((record, index) => (
              <article
                key={record.number}
                className={`group relative overflow-hidden border p-7 transition-all duration-500 hover:-translate-y-1 sm:p-9 ${
                  index === 2
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-[0.17em] opacity-65">
                    {record.number} | {record.category}
                  </span>
                  <span className="text-sm opacity-50 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </div>

                <div className="mt-16">
                  <p className="text-xs opacity-60">
                    {record.qualification}
                  </p>

                  <p className="mt-3 text-5xl font-medium tracking-[-0.08em] sm:text-6xl">
                    {record.result}
                    <span className="text-2xl opacity-55">
                      {record.suffix}
                    </span>
                  </p>

                  <div className="mt-9 border-t border-current/20 pt-5">
                    <p className="text-sm font-medium">
                      {record.institution}
                    </p>
                    <p className="mt-2 font-mono text-[9px] tracking-[0.13em] opacity-60">
                      HYDERABAD | INDIA
                    </p>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-12 h-40 w-40 rounded-full border border-current/10 transition-transform duration-700 group-hover:scale-125"
                />
              </article>
            ))}
          </div>
        </div>

        {/* SEMESTER PERFORMANCE */}
        <div className="mt-28 border-t border-border pt-10 sm:mt-36">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-muted">
                03 | ACADEMIC PERFORMANCE
              </p>

              <h3 className="mt-5 text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
                Semester by semester.
              </h3>
            </div>

            <span className="font-mono text-[9px] tracking-[0.15em] text-muted">
              BE CSE | 01 — 06
            </span>
          </div>

          <div className="grid gap-x-16 md:grid-cols-2">
            {semesterResults.map((result, index) => (
              <article
                key={result.semester}
                className="group border-b border-border py-7"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-[10px] text-muted">
                      0{index + 1}
                    </span>

                    <span className="text-xs tracking-[0.1em]">
                      {result.semester}
                    </span>
                  </div>

                  <span className="text-2xl font-medium tabular-nums tracking-[-0.06em] transition-transform duration-300 group-hover:-translate-y-1">
                    {result.sgpa.toFixed(2)}
                  </span>
                </div>

                <div
                  className="h-[3px] w-full overflow-hidden bg-border"
                  role="img"
                  aria-label={`${result.semester}: ${result.sgpa} SGPA out of 10`}
                >
                  <div
                    className="h-full bg-foreground transition-all duration-700 group-hover:opacity-60"
                    style={{ width: `${result.sgpa * 10}%` }}
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* PERSONAL INTERESTS */}
        <div className="mt-28 grid gap-12 border-t border-border pt-10 lg:mt-36 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-muted">
              04 | AREAS OF INTEREST
            </p>

            <h3 className="mt-6 text-4xl font-medium leading-[1.05] tracking-[-0.07em] sm:text-5xl">
              What keeps
              <span className="block text-muted">me curious.</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2">
            {interests.map((interest, index) => (
              <div
                key={interest}
                className="group flex items-center gap-5 border-b border-border py-5 transition-colors duration-300 hover:border-foreground"
              >
                <span className="font-mono text-[9px] text-muted">
                  0{index + 1}
                </span>

                <span className="flex-1 text-sm transition-transform duration-300 group-hover:translate-x-1">
                  {interest}
                </span>

                <span className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground">
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
