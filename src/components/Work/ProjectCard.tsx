import { ArrowUpRight } from "@/components/ui/Icons";
import type { Category, Project } from "@/data/portfolio";

const tone: Record<Category, string> = {
  Company: "text-indigo",
  Freelance: "text-terracotta",
  Personal: "text-forest",
};

const dot: Record<Category, string> = {
  Company: "bg-indigo",
  Freelance: "bg-terracotta",
  Personal: "bg-forest",
};

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor
      aria-label={`${project.title}, opens the live site in a new tab`}
      className="group grid gap-3 border-b border-cream/10 py-6 transition-colors duration-300 hover:bg-cream/[0.035] md:grid-cols-[3.2rem_minmax(0,1.55fr)_minmax(0,1fr)_1rem] md:items-start md:gap-6 md:py-7"
    >
      <span className="flex items-center gap-2 md:pt-1">
        <span className={`size-1.5 ${dot[project.category]}`} aria-hidden="true" />
        <span className={`label ${tone[project.category]}`}>{project.num}</span>
      </span>

      <span className="block">
        <span className="display block text-[22px] leading-tight text-cream md:text-[26px]">
          {project.title}
        </span>
        <span className="mt-1.5 block max-w-[48ch] text-sm leading-relaxed text-cream/60">
          {project.summary}
        </span>
      </span>

      <span className="flex flex-col gap-1.5 md:pt-1">
        <span className="label text-cream/50">{project.context}</span>
        {project.stack.length > 0 && (
          <span className="label normal-case tracking-[0.02em] text-cream/35">
            {project.stack.join(" · ")}
          </span>
        )}
      </span>

      <ArrowUpRight className="size-4 shrink-0 text-cream/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-peach md:mt-1" />
    </a>
  );
}
