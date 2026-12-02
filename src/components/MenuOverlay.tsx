"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, CloseIcon } from "@/components/ui/Icons";
import { contact, navItems, profile } from "@/data/portfolio";

const notes = ["Origin", "Selected work", "Record", "Correspondence"];
const tones = ["text-forest", "text-terracotta", "text-indigo", "text-plum"];

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
}

export default function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site index"
      aria-hidden={!open}
      className={`fixed inset-0 z-50 bg-ocean transition-opacity duration-300 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="flex h-full flex-col px-6 py-6 md:px-10 md:py-8">
        <div className="mx-auto flex w-full max-w-[1080px] items-center justify-between">
          <span className="display text-lg text-cream md:text-xl">
            {profile.fullName}
            <span className="text-terracotta">.</span>
          </span>
          <button
            ref={closeRef}
            type="button"
            aria-label="Close index"
            onClick={onClose}
            className="label inline-flex items-center gap-2 border border-cream/20 px-3 py-2 text-cream/70 transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
          >
            <CloseIcon className="size-4" />
            Close
          </button>
        </div>

        <div className="mx-auto flex w-full max-w-[1080px] flex-1 flex-col justify-center">
          <p className="label text-cream/35">Index</p>

          <nav aria-label="Index" className="mt-5 border-t border-cream/20">
            {navItems.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
                data-cursor
                className={`group row border-b border-cream/10 py-5 transition-all duration-500 ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${0.08 + i * 0.06}s` : "0s" }}
              >
                <span className={`label w-8 ${tones[i] ?? "text-terracotta"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className="display text-cream transition-transform duration-300 group-hover:translate-x-1"
                  style={{ fontSize: "clamp(34px, 6vw, 64px)" }}
                >
                  {item.label}
                </span>
                <span className="row-fill" />
                <span className="label hidden text-cream/35 transition-colors duration-300 group-hover:text-terracotta sm:inline">
                  {notes[i]}
                </span>
                <ArrowUpRight className="ml-3 size-5 shrink-0 text-cream/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-terracotta" />
              </a>
            ))}
          </nav>
        </div>

        <div className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-4 border-t border-cream/20 pt-5">
          <a
            href={`mailto:${contact.email}`}
            tabIndex={open ? 0 : -1}
            className="label text-cream/60 transition-colors hover:text-terracotta"
          >
            {contact.email}
          </a>
          <span className="label text-cream/35">
            {profile.city}, {profile.country}
          </span>
        </div>

        <div className="mx-auto w-full max-w-[1080px]">
          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            data-cursor
            className="label mt-5 inline-flex w-fit items-center gap-3 border border-cream/25 px-4 py-2.5 text-cream/60 transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
          >
            <CloseIcon className="size-3.5" />
            Exit index
            <span className="text-cream/30">Esc</span>
          </button>
        </div>
      </div>
    </div>
  );
}
