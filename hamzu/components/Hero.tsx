export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-ink">
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-8 sm:px-10">
        <span className="font-display text-lg tracking-widest2 uppercase">
          Hamzu
        </span>
        <div className="hidden gap-8 text-sm uppercase tracking-widest2 text-parchment/70 sm:flex">
          <a href="#collection" className="transition hover:text-brass-soft">
            Collection
          </a>
          <a href="#notes" className="transition hover:text-brass-soft">
            The Pyramid
          </a>
          <a href="#join" className="transition hover:text-brass-soft">
            Join
          </a>
        </div>
        <a
          href="#join"
          className="rounded-full border border-brass/50 px-5 py-2 text-xs uppercase tracking-widest2 text-parchment transition hover:border-brass hover:bg-brass/10"
        >
          Get early access
        </a>
      </nav>

      <div className="relative flex min-h-[86vh] flex-col items-center justify-center px-6 text-center">
        {/* diffusing droplet, the first characteristic image of the brand */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2"
        >
          <span className="absolute inset-0 rounded-full border border-brass/30 animate-ripple1" />
          <span className="absolute inset-0 rounded-full border border-brass/25 animate-ripple2" />
          <span className="absolute inset-0 rounded-full border border-brass/20 animate-ripple3" />
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass-soft shadow-[0_0_40px_10px_rgba(212,169,106,0.35)] animate-drift" />
        </div>

        <div className="absolute inset-0 -z-10 bg-vignette" />

        <p className="relative mb-6 text-xs uppercase tracking-widest2 text-brass-soft">
          A fragrance house, distilled in three layers
        </p>
        <h1 className="relative font-display text-[15vw] italic leading-[0.9] tracking-tight sm:text-[9rem]">
          Hamzu
        </h1>
        <p className="relative mt-8 max-w-md text-balance font-body text-base text-parchment/70">
          One drop opens into three. Top, heart, and base notes, released the
          way memory is, slowly and out of order.
        </p>
        <a
          href="#collection"
          className="relative mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-widest2 text-parchment/80 transition hover:text-brass-soft"
        >
          <span className="hairline w-8" />
          Enter the collection
          <span className="hairline w-8" />
        </a>
      </div>
    </header>
  );
}
