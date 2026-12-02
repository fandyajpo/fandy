import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-cream/15 px-6 pb-10 md:px-10">
      <div className="palette-bar -mx-6 md:-mx-10" aria-hidden="true" />

      <div className="mx-auto mt-8 flex max-w-[1080px] flex-wrap items-end justify-between gap-6">
        <div>
          <p className="display text-lg text-cream">
            {profile.fullName}
            <span className="text-terracotta">.</span>
          </p>
          <p className="label mt-2 text-cream/40">
            Portfolio · {profile.city}, {profile.country}
          </p>
        </div>

        <p className="serif-italic max-w-[36ch] text-sm leading-relaxed text-cream/55">
          Set in Iowan Old Style and monospace. Built by hand, one page at a
          time.
        </p>

        <div className="flex flex-col items-start gap-2 md:items-end">
          <p className="label text-cream/35">
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <a
            href="#top"
            data-cursor
            className="label border-b border-cream/30 pb-0.5 text-cream/60 transition-colors duration-300 hover:border-terracotta hover:text-terracotta"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
