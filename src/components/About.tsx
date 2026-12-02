"use client";

import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { useCountUp } from "@/hooks/useCountUp";
import { useInView } from "@/hooks/useInView";
import { profile } from "@/data/portfolio";
import type { Profile } from "@/data/portfolio";

const statTones = ["text-forest", "text-indigo", "text-mustard"];

function Stat({
  stat,
  active,
  tone,
}: {
  stat: Profile["stats"][number];
  active: boolean;
  tone: string;
}) {
  const value = useCountUp(stat.value, active);

  return (
    <div className="row border-b border-cream/10 py-4 last:border-0">
      <span className={`label ${tone}`}>
        {value}
        {stat.suffix}
      </span>
      <span className="row-fill" />
      <span className="label text-right text-cream/50">{stat.label}</span>
    </div>
  );
}

export default function About() {
  const [statsRef, statsInView] = useInView<HTMLDivElement>();

  return (
    <section
      id="about"
      className="relative border-t border-cream/15 px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1080px]">
        <SectionHead
          num="01"
          crumb="About"
          title="About me."
          note="Frontend developer in Denpasar, Bali. Five years shipping production web."
          accent="text-forest"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="dropcap max-w-[56ch] text-[15px] leading-[1.9] text-cream/80 md:text-base">
                {profile.bio[0]}
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-6 max-w-[56ch] text-[15px] leading-[1.9] text-cream/75 md:text-base">
                {profile.bio[1]}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <blockquote className="mt-10 border-l-2 border-forest/50 pl-6">
                <p className="serif-italic text-xl leading-[1.5] text-cream/85 md:text-2xl">
                  {profile.bio[2]}
                </p>
                <footer className="label mt-4 text-cream/40">Note</footer>
              </blockquote>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 border-t border-cream/15 pt-6">
                <p className="label text-forest">Work style</p>
                <p className="mt-3 max-w-[58ch] text-sm leading-[1.85] text-cream/75 md:text-base">
                  {profile.workStyle}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.12}>
              <div
                ref={statsRef}
                className="border border-cream/15 p-6 md:p-7"
              >
                <div className="row border-b border-cream/15 pb-3">
                  <span className="label text-cream/45">In numbers</span>
                  <span className="row-fill" />
                  <span className="label text-cream/30">To date</span>
                </div>

                <div className="mt-3">
                  {profile.stats.map((stat, i) => (
                    <Stat
                      key={stat.label}
                      stat={stat}
                      active={statsInView}
                      tone={statTones[i] ?? "text-forest"}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-6 flex items-end justify-between gap-4 border border-dashed border-cream/25 p-6">
                <div>
                  <p className="label text-cream/40">Signed</p>
                  <p className="serif-italic mt-2 text-3xl text-cream">
                    Fandy Ahmad
                  </p>
                </div>
                <span className="stamp label">Bali</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
