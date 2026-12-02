import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import Skills from "./Skills";
import Timeline from "./Timeline";
import Button from "@/components/ui/Button";
import {
  certifications,
  contact,
  education,
  profile,
} from "@/data/portfolio";

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative border-t border-cream/15 px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1080px]">
        {/* print-only header for the downloaded CV */}
        <div className="print-only mb-8 border-b border-black pb-4">
          <p className="display" style={{ fontSize: 30 }}>
            {profile.fullName} · {profile.role}
          </p>
          <p style={{ fontSize: 13, marginTop: 8 }}>
            {contact.email} · {profile.city}, {profile.country} ·{" "}
            {profile.coordinates}
          </p>
        </div>

        <div className="no-print">
          <SectionHead
            num="03"
            crumb="Resume"
            title="Experience."
            note="Where I've worked, what I studied, and what I use."
            accent="text-indigo"
          />

          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-cream/15 pb-6">
              <p className="label max-w-[42ch] leading-relaxed text-cream/45">
                Full record below · one page CV available as a PDF
              </p>
              <Button href="/cv.pdf" download ariaLabel="Download CV as PDF">
                Download CV
              </Button>
            </div>
          </Reveal>
        </div>

        <Timeline />

        <div className="mt-14">
          <div className="row border-b border-cream/20 pb-3">
            <p className="label text-peach">Education</p>
            <span className="row-fill" />
            <p className="label text-cream/35">
              {education.length} entries
            </p>
          </div>

          {education.map((item) => (
            <Reveal key={item.school}>
              <article className="grid gap-2 border-b border-cream/10 py-5 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
                <p className="label text-cream/50 md:pt-1">{item.period}</p>
                <div>
                  <h4 className="display text-xl text-cream md:text-2xl">
                    {item.school}
                  </h4>
                  {item.degree && (
                    <p className="mt-1 text-sm leading-relaxed text-cream/70">
                      {item.degree}
                    </p>
                  )}
                  {item.note && (
                    <p className="label mt-2 text-peach">{item.note}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Skills />

        {certifications.length > 0 && (
          <div className="mt-14">
            <div className="row border-b border-cream/20 pb-3">
              <p className="label text-peach">Certifications</p>
              <span className="row-fill" />
              <p className="label text-cream/35">{certifications.length}</p>
            </div>

            {certifications.map((item) => (
              <Reveal key={item.title}>
                <article className="grid gap-2 border-b border-cream/10 py-4 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
                  <p className="label text-cream/50">{item.year}</p>
                  <div>
                    <h4 className="display text-xl text-cream">
                      {item.title}
                    </h4>
                    <p className="label mt-1 text-cream/45">{item.issuer}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <p className="label mt-10 text-cream/30">
          End of record · {profile.fullName} · {profile.city}, {profile.country}
        </p>
      </div>
    </section>
  );
}
