import Reveal from "./Reveal";

export default function Story() {
  return (
    <section className="bg-ink px-6 py-28 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="md:sticky md:top-24">
            <svg
              viewBox="0 0 240 320"
              className="h-auto w-full max-w-xs text-brass/70"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M120 8c10 22 10 34 0 46s-10 24 0 46"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.4"
              />
              <rect x="96" y="54" width="48" height="20" rx="4" stroke="currentColor" strokeWidth="1.2" />
              <path
                d="M96 74h48l10 20v190a14 14 0 0 1-14 14h-40a14 14 0 0 1-14-14V94z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <line x1="82" y1="150" x2="158" y2="150" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
              <line x1="82" y1="200" x2="158" y2="200" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
              <line x1="82" y1="250" x2="158" y2="250" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
              <path
                d="M104 130c6 8 6 16 0 24s-6 16 0 24 6 16 0 24"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.6"
              />
            </svg>
          </div>
        </Reveal>

        <div className="space-y-10 text-parchment/80">
          <Reveal>
            <p className="text-xs uppercase tracking-widest2 text-brass-soft">
              Origin
            </p>
            <h2 className="mt-4 font-display text-3xl italic sm:text-4xl">
              Named for the hush between a struck match and the smoke.
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <p className="max-w-xl leading-relaxed">
              Hamzu began with a single amber accord, mixed on a kitchen
              counter and left to sit for six weeks longer than patience
              allowed. What came back wasn&apos;t stronger. It was layered:
              a top that left in minutes, a heart that stayed for hours, and
              a base that lived in the fabric of a coat for days.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <p className="max-w-xl leading-relaxed">
              We still work that way. Every Hamzu fragrance is built as a
              pyramid, not a blend: three distinct movements, sourced in
              small lots from growers we return to by name, bottled at a
              concentration high enough to last, low enough to still smell
              like skin.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="hairline max-w-xl" />
          </Reveal>

          <Reveal delay={350}>
            <div className="grid max-w-xl grid-cols-3 gap-6 text-center">
              <div>
                <p className="font-display text-2xl italic text-brass-soft">6</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest2 text-parchment/50">
                  weeks macerated
                </p>
              </div>
              <div>
                <p className="font-display text-2xl italic text-brass-soft">3</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest2 text-parchment/50">
                  note layers
                </p>
              </div>
              <div>
                <p className="font-display text-2xl italic text-brass-soft">200</p>
                <p className="mt-1 text-[11px] uppercase tracking-widest2 text-parchment/50">
                  bottles per batch
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
