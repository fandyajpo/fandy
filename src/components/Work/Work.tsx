"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { projects } from "@/data/portfolio";
import type { Category } from "@/data/portfolio";

const filters: ("All" | Category)[] = [
  "All",
  "Company",
  "Freelance",
  "Personal",
];

const activeTone: Record<"All" | Category, string> = {
  All: "border-cream text-cream",
  Company: "border-indigo text-indigo",
  Freelance: "border-terracotta text-terracotta",
  Personal: "border-forest text-forest",
};

function countOf(filter: "All" | Category) {
  if (filter === "All") return projects.length;
  return projects.filter((project) => project.category === filter).length;
}

export default function Work() {
  const [filter, setFilter] = useState<"All" | Category>("All");

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      className="relative border-t border-cream/15 px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1080px]">
        <SectionHead
          num="02"
          crumb="Work"
          title="Selected work."
          note="Eighteen live projects. Open any row to visit the site."
          accent="text-terracotta"
        />

        <Reveal delay={0.05}>
          <div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                data-cursor
                className={`label border-b pb-1 transition-colors duration-300 ${
                  filter === item
                    ? activeTone[item]
                    : "border-transparent text-cream/50 hover:border-cream/30 hover:text-cream"
                }`}
              >
                {item}
                <span className="ml-1.5 text-cream/30">{countOf(item)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 border-t border-cream/20">
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {visible.length === 0 && (
          <div className="mt-10 border border-dashed border-cream/25 p-10 text-center">
            <p className="serif-italic text-lg text-cream/60">
              Nothing filed under {filter} yet.
            </p>
            <button
              type="button"
              onClick={() => setFilter("All")}
              data-cursor
              className="label mt-4 border-b border-cream/50 pb-1 text-cream transition-colors hover:border-peach hover:text-peach"
            >
              Show every project
            </button>
          </div>
        )}

        <p className="label mt-8 text-cream/35">
          {visible.length} of {projects.length} projects · all links open live
          sites
        </p>
      </div>
    </section>
  );
}
