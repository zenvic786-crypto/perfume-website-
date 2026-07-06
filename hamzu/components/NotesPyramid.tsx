"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const layers = [
  {
    key: "top",
    label: "Top notes",
    duration: "First 0–15 minutes",
    width: 34,
    y: 20,
    height: 46,
    color: "#D4A96A",
    description:
      "The introduction. Light, volatile molecules like citrus and pepper that evaporate fastest, gone before you've left the house.",
    chips: ["Bergamot", "Pink pepper", "Blood orange", "Cassis"],
  },
  {
    key: "heart",
    label: "Heart notes",
    duration: "15 minutes to 3 hours",
    width: 56,
    y: 70,
    height: 60,
    color: "#B8843C",
    description:
      "The body of the fragrance. Florals and spices that emerge as the top fades, and define how Hamzu is recognised on skin.",
    chips: ["Rose", "Iris", "Tuberose", "Cardamom"],
  },
  {
    key: "base",
    label: "Base notes",
    duration: "3 hours and beyond",
    width: 80,
    y: 134,
    height: 66,
    color: "#8C5A32",
    description:
      "What lingers. Heavy, low-volatility materials, amber, wood, leather, that anchor the scent and outlast the day.",
    chips: ["Oud wood", "Vetiver", "Amber", "Tonka bean"],
  },
];

export default function NotesPyramid() {
  const [active, setActive] = useState<string>("heart");
  const activeLayer = layers.find((l) => l.key === active) ?? layers[1];

  return (
    <section id="notes" className="bg-ink px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-widest2 text-brass-soft">
            Anatomy of a scent
          </p>
          <h2 className="mt-4 max-w-xl font-display text-3xl italic sm:text-4xl">
            Every Hamzu fragrance unfolds in the same three movements.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-parchment/60">
            Tap a layer to see what happens at that stage.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.1fr] md:items-center">
          <Reveal>
            <svg
              viewBox="0 0 200 220"
              className="mx-auto w-full max-w-sm"
              role="img"
              aria-label="Fragrance pyramid diagram with top, heart, and base note layers"
            >
              {layers.map((layer) => {
                const x = 100 - layer.width / 2;
                const isActive = active === layer.key;
                return (
                  <g
                    key={layer.key}
                    onClick={() => setActive(layer.key)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setActive(layer.key);
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <rect
                      x={x}
                      y={layer.y}
                      width={layer.width}
                      height={layer.height}
                      rx="6"
                      fill={layer.color}
                      opacity={isActive ? 0.9 : 0.35}
                      className="transition-all duration-300"
                    />
                    <rect
                      x={x}
                      y={layer.y}
                      width={layer.width}
                      height={layer.height}
                      rx="6"
                      fill="none"
                      stroke={isActive ? "#EDE6D6" : "transparent"}
                      strokeWidth="1"
                      className="transition-all duration-300"
                    />
                    <text
                      x="100"
                      y={layer.y + layer.height / 2 + 4}
                      textAnchor="middle"
                      fontSize="9"
                      letterSpacing="1.5"
                      fill={isActive ? "#0E1B16" : "#EDE6D6"}
                      className="pointer-events-none select-none uppercase transition-colors duration-300"
                    >
                      {layer.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Reveal>

          <Reveal delay={150}>
            <div
              key={activeLayer.key}
              className="reveal in-view rounded-2xl border border-sage/50 bg-ink-deep/40 p-8"
            >
              <p className="text-xs uppercase tracking-widest2 text-brass-soft">
                {activeLayer.duration}
              </p>
              <h3 className="mt-3 font-display text-2xl italic">
                {activeLayer.label}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-parchment/65">
                {activeLayer.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {activeLayer.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-sage/60 px-3 py-1 text-xs text-parchment/60"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
