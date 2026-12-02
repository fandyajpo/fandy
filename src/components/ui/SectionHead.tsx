import Reveal from "@/components/ui/Reveal";
import Veil from "@/components/ui/Veil";

interface SectionHeadProps {
  num: string;
  crumb: string;
  title: string;
  note?: string;
}

export default function SectionHead({
  num,
  crumb,
  title,
  note,
}: SectionHeadProps) {
  return (
    <div className="border-b border-cream/15 pb-6">
      <Reveal>
        <div className="row">
          <span className="label text-peach">Chapter {num}</span>
          <span className="row-fill" />
          <span className="label text-cream/45">{crumb}</span>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Veil>
          <h2
            className="display mt-5 text-cream"
            style={{ fontSize: "clamp(38px, 6vw, 84px)" }}
          >
            {title}
          </h2>
        </Veil>
      </Reveal>

      {note && (
        <Reveal delay={0.1}>
          <p className="serif-italic mt-3 max-w-[52ch] text-lg text-cream/60">
            {note}
          </p>
        </Reveal>
      )}
    </div>
  );
}
