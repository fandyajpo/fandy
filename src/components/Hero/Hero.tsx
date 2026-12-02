"use client";

import Button, { SecondaryLink } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useLocalTime } from "@/hooks/useLocalTime";
import { navItems, profile } from "@/data/portfolio";

const tones = ["text-forest", "text-terracotta", "text-indigo", "text-plum"];

export default function Hero() {
  const time = useLocalTime(profile.timeZone);

  return (
    <section
      id="top"
      className="relative px-6 pb-16 pt-24 md:px-10 md:pb-20 md:pt-32"
    >
      <div className="mx-auto max-w-[1080px]">
        <div className="palette-bar" aria-hidden="true" />

        <div className="row mt-6 border-b border-cream/15 pb-4">
          <span className="label text-cream/55">
            {profile.fullName} · Portfolio
          </span>
          <span className="row-fill" />
          <span className="label text-cream/40">
            {profile.city}, {profile.country}
          </span>
        </div>

        <Reveal>
          <h1
            className="display mt-12 text-cream"
            style={{ fontSize: "clamp(48px, 8.6vw, 124px)" }}
          >
            {profile.fullName}
            <span className="text-terracotta">.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="serif-italic mt-4 text-xl text-forest md:text-2xl">
            Frontend developer, five years shipping web products.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-14">
          <Reveal delay={0.08}>
            <p className="max-w-[52ch] whitespace-pre-line text-[15px] leading-[1.85] text-cream/75 md:text-base">
              {profile.pitch}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button href="#work">See the work</Button>
              <SecondaryLink href="/cv.pdf" download>
                Download CV
              </SecondaryLink>
            </div>

            <p className="label mt-8 text-cream/40">
              <span className="text-mustard">Open to work</span> ·{" "}
              {time || "--:--"} in {profile.city}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-l border-cream/15 pl-6">
              {profile.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label text-cream/40">{fact.label}</dt>
                  <dd className="mt-1 text-sm leading-snug text-cream/80">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <nav
          aria-label="Sections"
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-cream/15 pt-6 sm:grid-cols-4"
        >
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor
              className="group"
            >
              <span className={`label ${tones[i] ?? "text-terracotta"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-1 block">
                <span className="display text-xl text-cream underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-300 group-hover:decoration-cream md:text-2xl">
                  {item.label}
                </span>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
