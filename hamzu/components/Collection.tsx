import Reveal from "./Reveal";
import BottleGlyph from "./BottleGlyph";

const fragrances = [
  {
    no: "No. 01",
    name: "Amber Oud",
    tint: "#B8843C",
    top: "Pink pepper, bergamot",
    heart: "Rose, oud wood",
    base: "Amber, labdanum",
    blurb:
      "The house signature. Opens sharp and citrus-lit, settles into a warm, resinous dark.",
  },
  {
    no: "No. 02",
    name: "Fig & Vetiver",
    tint: "#7C9A78",
    top: "Green fig leaf, cassis",
    heart: "Fig milk, iris",
    base: "Vetiver, cedar",
    blurb:
      "Shade under a fig tree in late summer. Milky, green, and quietly earthbound.",
  },
  {
    no: "No. 03",
    name: "Saffron Bloom",
    tint: "#C9666B",
    top: "Saffron, blood orange",
    heart: "Tuberose, cardamom",
    base: "Leather, tonka",
    blurb:
      "Spiced and floral at once, worn like a coat left too close to a fire.",
  },
];

export default function Collection() {
  return (
    <section id="collection" className="bg-ink-panel px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-widest2 text-brass-soft">
            The Collection
          </p>
          <h2 className="mt-4 max-w-xl font-display text-3xl italic sm:text-4xl">
            Three fragrances, each built the same way and nothing alike.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {fragrances.map((f, i) => (
            <Reveal key={f.name} delay={i * 120}>
              <article className="group flex h-full flex-col rounded-2xl border border-sage/60 bg-ink-deep/40 p-8 transition duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-[0_20px_60px_-20px_rgba(184,132,60,0.25)]">
                <div className="flex items-start justify-between">
                  <BottleGlyph tint={f.tint} />
                  <span className="text-xs uppercase tracking-widest2 text-parchment/40">
                    {f.no}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl italic">{f.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-parchment/60">
                  {f.blurb}
                </p>
                <div className="mt-6 space-y-2 border-t border-sage/40 pt-5 text-xs text-parchment/50">
                  <p>
                    <span className="uppercase tracking-widest2 text-parchment/35">
                      Top{" "}
                    </span>
                    {f.top}
                  </p>
                  <p>
                    <span className="uppercase tracking-widest2 text-parchment/35">
                      Heart{" "}
                    </span>
                    {f.heart}
                  </p>
                  <p>
                    <span className="uppercase tracking-widest2 text-parchment/35">
                      Base{" "}
                    </span>
                    {f.base}
                  </p>
                </div>
                <a
                  href="#join"
                  className="mt-8 text-xs uppercase tracking-widest2 text-brass-soft transition group-hover:tracking-[0.4em]"
                >
                  Request a sample →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
