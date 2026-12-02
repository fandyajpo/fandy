"use client";

import { useEffect, useRef, useState } from "react";
import MenuOverlay from "./MenuOverlay";
import { MenuIcon } from "@/components/ui/Icons";
import { navItems, profile } from "@/data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The floating controller opens this same menu.
  useEffect(() => {
    const onOpenMenu = () => setOpen(true);
    window.addEventListener("open-menu", onOpenMenu);
    return () => window.removeEventListener("open-menu", onOpenMenu);
  }, []);

  // A hairline that fills as the page is read, drawn without re-rendering.
  useEffect(() => {
    let frame = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const bar = barRef.current;
      if (!bar) return;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const value = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${value.toFixed(4)})`;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((node): node is Element => node !== null);
    if (sections.length === 0) return;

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

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? "border-b border-cream/15 bg-ocean/95 backdrop-blur-sm"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1080px] items-center justify-between gap-4 px-6 py-4 md:px-10">
          <a
            href="#top"
            className="display text-lg text-cream transition-opacity hover:opacity-70 md:text-xl"
            aria-label={`${profile.fullName}, home`}
          >
            {profile.fullName}
            <span className="text-terracotta">.</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href ? "true" : undefined}
                className={`label border-b pb-1 transition-colors duration-300 ${
                  active === item.href
                    ? "border-terracotta text-terracotta"
                    : "border-transparent text-cream/60 hover:text-cream"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <a
              href="#contact"
              className="label hidden border-b border-cream/40 pb-0.5 text-cream/70 transition-colors duration-300 hover:border-terracotta hover:text-terracotta md:inline-flex"
            >
              Let&apos;s talk
            </a>
            <button
              type="button"
              aria-label="Open index"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(true)}
              data-cursor
              className="label inline-flex items-center gap-2 border border-cream/20 px-3 py-2 text-cream/70 transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
            >
              <MenuIcon className="size-4" />
              Index
            </button>
          </div>
        </div>

        <div className="scroll-bar" aria-hidden="true">
          <div ref={barRef} className="scroll-bar-fill" />
        </div>
      </header>

      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
