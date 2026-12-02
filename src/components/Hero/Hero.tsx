"use client";

import Button, { SecondaryLink } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useLocalTime } from "@/hooks/useLocalTime";
import { navItems, profile } from "@/data/portfolio";

const contents = [
  { note: "Origin", href: "#about" },
  { note: "Selected work", href: "#work" },
  { note: "Record", href: "#resume" },
  { note: "Correspondence", href: "#contact" },
];

export default function Hero() {
  const time = useLocalTime(profile.timeZone);

  return (
    <section
      id="top"
      className="relative px-6 pb-16 pt-28 md:px-10 md:pb-24 md:pt-36"
    >
      <div className="mx-auto max-w-[1080px]">
        <div className="row border-b border-cream/15 pb-4">
          <span className="label text-cream/55">Portfolio · File 001</span>
          <span className="row-fill" />
          <span className="label text-cream/40">
            {profile.city}, {profile.country}
          </span>
        </div>

        <Reveal>
          <p className="label mt-14 text-peach">{profile.eyebrow}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h1
            className="display mt-6 text-cream"
            style={{ fontSize: "clamp(50px, 9vw, 132px)" }}
          >
            {profile.fullName}
            <span className="text-cream/35">.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="serif-italic text-xl text-cream/75 md:text-2xl">
              {profile.role} — {profile.city}, {profile.country}
            </p>
            <span className="stamp label">Open to work</span>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-12 border-t border-cream/15 pt-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <Reveal delay={0.12}>
            <p className="max-w-[48ch] whitespace-pre-line text-[15px] leading-[1.85] text-cream/75 md:text-base">
              {profile.pitch}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button href="#work">Read the work</Button>
              <SecondaryLink href="/cv.pdf" download>
                Download résumé
              </SecondaryLink>
            </div>

            <p className="label mt-10 text-cream/40">
              Local time {time || "--:--"} · {profile.timeZone}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="label text-cream/45">The file</p>
            <dl className="mt-4 border-t border-cream/15">
              {profile.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-cream/10 py-4 last:border-0"
                >
                  <dt className="label text-cream/40">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-cream/80">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-20 border-t border-cream/15 pt-6">
          <p className="label text-cream/45">Contents</p>
          <nav aria-label="Sections" className="mt-4">
            {navItems.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor
                className="row group border-b border-cream/10 py-4 last:border-0"
              >
                <span className="label w-8 text-peach">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-2xl text-cream transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                  {item.label}
                </span>
                <span className="row-fill" />
                <span className="label hidden text-cream/35 transition-colors duration-300 group-hover:text-peach sm:inline">
                  {contents[i]?.note}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
