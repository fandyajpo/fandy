import Reveal from "@/components/ui/Reveal";
import Veil from "@/components/ui/Veil";

interface SectionHeadProps {
  num: string;
  crumb: string;
  title: string;
  note?: string;
  accent?: string;
}

export default function SectionHead({
  num,
  crumb,
  title,
  note,
  accent = "text-terracotta",
}: SectionHeadProps) {
  return (
    <div className="border-b border-cream/15 pb-6">
      <Reveal>
        <div className="row">
          <span className={`label ${accent}`}>{num}</span>
          <span className="row-fill" />
          <span className="label text-cream/40">{crumb}</span>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Veil>
          <h2
            className="display mt-5 text-cream"
            style={{ fontSize: "clamp(36px, 5.6vw, 76px)" }}
          >
            {title}
          </h2>
        </Veil>
      </Reveal>

      {note && (
        <Reveal delay={0.1}>
          <p className="serif-italic mt-3 max-w-[54ch] text-lg text-cream/60">
            {note}
          </p>
        </Reveal>
      )}
    </div>
  );
}
