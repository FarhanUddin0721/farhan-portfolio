
export default function ClosingStatement() {
  return (
    <section
      id="closing-statement"
      aria-label="The journey continues"
      className="relative z-[3] overflow-hidden border-t border-border bg-transparent py-28 text-foreground sm:py-36 lg:py-40"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <div className="relative mt-0 overflow-hidden border-t border-border pt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-10 h-52 w-52 rounded-full border border-border/50"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-8 top-16 h-36 w-36 rounded-full border border-dashed border-border/50"
          />

          <p className="font-mono text-[10px] tracking-[0.2em] text-muted">
            05 | THE JOURNEY CONTINUES
          </p>

          <div className="relative z-10 mt-9 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <h3 className="text-[clamp(3rem,7vw,6.5rem)] font-medium leading-[0.95] tracking-[-0.08em]">
              Still learning.
              <span className="block text-muted">Still building.</span>
              Always moving forward.
            </h3>

            <a
              href="#work"
              className="group inline-flex w-fit items-center gap-5 border-b border-foreground pb-3 text-xs tracking-[0.12em] transition-opacity hover:opacity-60"
            >
              EXPLORE SELECTED WORK
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </div>
        </div>

        <div className="mt-24 flex items-center justify-between border-t border-border pt-5">
          <span className="font-mono text-[9px] tracking-[0.16em] text-muted">
            FARHAN UDDIN
          </span>

          <span className="font-mono text-[9px] tracking-[0.16em] text-muted">
            END OF SECTION | 05
          </span>
        </div>
      </div>
    </section>
  );
}
