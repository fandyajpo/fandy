import Reveal from "@/components/ui/Reveal";
import { experience } from "@/data/portfolio";

export default function Timeline() {
  return (
    <div className="mt-10">
      <div className="row border-b border-cream/20 pb-3">
        <p className="label text-peach">Experience</p>
        <span className="row-fill" />
        <p className="label text-cream/35">{experience.length} entries</p>
      </div>

      {experience.map((job, index) => (
        <Reveal key={`${job.company}-${job.period}`} delay={index * 0.04}>
          <article className="grid gap-4 border-b border-cream/10 py-8 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10">
            <div className="md:pt-1">
              <p className="label text-cream/55">{job.period}</p>
              <p className="label mt-2 text-cream/35">{job.location}</p>
            </div>

            <div>
              <h3 className="display text-2xl text-cream md:text-3xl">
                {job.role}
              </h3>
              <p className="serif-italic mt-1 text-lg text-cream/60">
                {job.company}
              </p>

              <ul className="mt-4 space-y-2.5">
                {job.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-sm leading-relaxed text-cream/75 md:text-[15px]"
                  >
                    <span aria-hidden="true" className="text-peach">
                      —
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
