"use client";

import { useState, FormEvent } from "react";
import Reveal from "./Reveal";

type Status = "idle" | "loading" | "success" | "error";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [scent, setScent] = useState("Amber Oud");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, scent }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setMessage(
        data.alreadyJoined
          ? "You're already on the list. We'll be in touch."
          : "You're on the list. Watch your inbox."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="join" className="bg-ink px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-widest2 text-brass-soft">
            Join the atelier
          </p>
          <h2 className="mt-4 font-display text-3xl italic sm:text-4xl">
            Early bottles go to the list first.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-parchment/60">
            Leave your email and tell us which note pulls you in. We'll send
            early access to new batches and a discovery set before public
            release.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row sm:gap-3"
          >
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full flex-1 rounded-full border border-sage/60 bg-ink-deep/50 px-5 py-3 text-sm text-parchment placeholder:text-parchment/30 focus:border-brass"
            />
            <select
              value={scent}
              onChange={(e) => setScent(e.target.value)}
              aria-label="Preferred scent"
              className="rounded-full border border-sage/60 bg-ink-deep/50 px-4 py-3 text-sm text-parchment/70 focus:border-brass"
            >
              <option>Amber Oud</option>
              <option>Fig & Vetiver</option>
              <option>Saffron Bloom</option>
              <option>Not sure yet</option>
            </select>
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-full bg-brass px-6 py-3 text-xs uppercase tracking-widest2 text-ink transition hover:bg-brass-soft disabled:opacity-60"
            >
              {status === "loading" ? "Sending…" : "Join"}
            </button>
          </form>

          <p
            role="status"
            className={`mt-4 text-sm ${
              status === "error" ? "text-red-300" : "text-brass-soft"
            }`}
          >
            {message}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
