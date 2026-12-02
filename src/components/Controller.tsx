"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MenuIcon } from "@/components/ui/Icons";
import { navItems } from "@/data/portfolio";

const stops = [{ label: "Top", href: "#top" }, ...navItems];

function findStop(href: string) {
  return stops.findIndex((stop) => stop.href === href);
}

export default function Controller() {
  const [active, setActive] = useState("#top");

  const goTo = (direction: number) => {
    const index = findStop(active);
    const start = index < 0 ? 0 : index;
    const next = (start + direction + stops.length) % stops.length;
    const node = document.querySelector(stops[next].href);
    node?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = stops
      .map((stop) => document.querySelector(stop.href))
      .filter((node): node is Element => node !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Keyboard controller: up and down step through the page from any device
  // with a keyboard, without taking over the native arrow scroll elsewhere.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      if (document.querySelector("dialog[open]")) return;

      const index = findStop(active);
      const start = index < 0 ? 0 : index;
      const next =
        event.key === "ArrowDown"
          ? (start + 1) % stops.length
          : (start - 1 + stops.length) % stops.length;

      const node = document.querySelector(stops[next].href);
      if (!node) return;
      event.preventDefault();
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <div
      className="controller no-print"
      role="group"
      aria-label="Page controller"
    >
      <button
        type="button"
        aria-label="Previous section"
        onClick={() => goTo(-1)}
        className="controller-key"
      >
        <ChevronLeft className="size-4 rotate-90" />
      </button>

      <div className="controller-dots">
        {stops.map((stop) => (
          <a
            key={stop.href}
            href={stop.href}
            aria-label={stop.label}
            aria-current={active === stop.href ? "true" : undefined}
            className={`controller-dot ${
              active === stop.href ? "is-active" : ""
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        aria-label="Next section"
        onClick={() => goTo(1)}
        className="controller-key"
      >
        <ChevronRight className="size-4 rotate-90" />
      </button>

      <span className="controller-divider" aria-hidden="true" />

      <button
        type="button"
        aria-label="Open menu"
        onClick={() => window.dispatchEvent(new CustomEvent("open-menu"))}
        className="controller-key"
      >
        <MenuIcon className="size-4" />
      </button>
    </div>
  );
}
