import Reveal from "@/components/ui/Reveal";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <div className="mt-14">
      <div className="row border-b border-cream/20 pb-3">
        <p className="label text-peach">Core skills</p>
        <span className="row-fill" />
        <p className="label text-cream/35">
          {skillGroups.length} groups
        </p>
      </div>

      <div>
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.03}>
            <div className="grid gap-2 border-b border-cream/10 py-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8">
              <h4 className="label text-cream/45">{group.title}</h4>
              <p className="text-sm leading-relaxed text-cream/80">
                {group.skills.join(" · ")}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
