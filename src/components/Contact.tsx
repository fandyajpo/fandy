"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHead from "@/components/ui/SectionHead";
import { toast } from "@/components/ui/Toast";
import {
  ArrowUpRight,
  CopyIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MediumIcon,
} from "@/components/ui/Icons";
import { useLocalTime } from "@/hooks/useLocalTime";
import { contact, profile } from "@/data/portfolio";
import type { IconName } from "@/data/portfolio";

const iconMap: Record<
  IconName,
  React.ComponentType<{ className?: string }>
> = {
  mail: MailIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
  medium: MediumIcon,
};

interface FormValues {
  name: string;
  email: string;
  message: string;
}

const initialValues: FormValues = { name: "", email: "", message: "" };

function validate(values: FormValues) {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "That email doesn't look right.";
  if (values.message.trim().length < 10)
    errors.message = "A few more words, please, at least 10 characters.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormValues, string>>
  >({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const time = useLocalTime(profile.timeZone);

  const setField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("error");
      return;
    }

    try {
      const subject = encodeURIComponent(
        `Portfolio enquiry from ${values.name.trim()}`,
      );
      const body = encodeURIComponent(
        `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`,
      );
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      toast("Copied!");
    } catch {
      toast("Copy failed");
    }
  };

  const fieldClass =
    "w-full border-b border-cream/25 bg-transparent py-3 text-[15px] text-cream placeholder:text-cream/30 transition-colors duration-300 focus:border-peach focus:outline-none";

  return (
    <section
      id="contact"
      className="relative border-t border-cream/15 px-6 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1080px]">
        <SectionHead
          num="04"
          crumb="Contact"
          title="Contact."
          note="Email or the form below. I usually reply within a day."
          accent="text-plum"
        />

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* the letter */}
          <Reveal>
            <form onSubmit={onSubmit} noValidate>
              <div className="row border-b border-cream/15 pb-3">
                <span className="label text-cream/45">Enquiry form</span>
                <span className="row-fill" />
                <span className="label text-cream/30">File 04-A</span>
              </div>

              <div className="mt-6 space-y-7">
                <div>
                  <label htmlFor="contact-name" className="label text-cream/50">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={values.name}
                    onChange={(event) => setField("name", event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className={fieldClass}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="label mt-2 text-rust">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="label text-cream/50"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@studio.com"
                    value={values.email}
                    onChange={(event) => setField("email", event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className={fieldClass}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="label mt-2 text-rust">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="label text-cream/50"
                  >
                    What are we building?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="A little about the project, timeline, and budget range..."
                    value={values.message}
                    onChange={(event) =>
                      setField("message", event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={`${fieldClass} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="label mt-2 text-rust"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="submit"
                    data-cursor
                    className="group label inline-flex items-center gap-3 border border-plum bg-plum px-5 py-3 text-ink transition-colors duration-300 hover:bg-transparent hover:text-plum"
                  >
                    Send the note
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>

                {status === "success" && (
                  <p className="label text-green" role="status">
                    Your mail app should be opening. Thank you!
                  </p>
                )}
                {status === "error" && (
                  <p className="label text-rust" role="status">
                    Mind the fields above?
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          {/* the register */}
          <Reveal delay={0.1}>
            <div className="border border-cream/15 p-6 md:p-7">
              <div className="row border-b border-cream/15 pb-3">
                <span className="label text-plum">Local time</span>
                <span className="row-fill" />
                <span className="label text-cream/35">{profile.city}</span>
              </div>

              <p
                className="display mt-4 tabular-nums text-plum"
                style={{ fontSize: "clamp(34px, 5vw, 52px)" }}
              >
                {time || "--:--:--"}
              </p>
              <p className="label mt-2 text-cream/35">{profile.timeZone}</p>
              <p className="mt-4 text-sm leading-relaxed text-cream/70">
                {contact.availability}
              </p>
            </div>

            <ul className="mt-6 border-t border-cream/15">
              {contact.socials.map((social) => {
                const Icon = iconMap[social.icon];

                if (social.icon === "mail") {
                  return (
                    <li
                      key={social.label}
                      className="flex items-center gap-4 border-b border-cream/10 py-4"
                    >
                      <Icon className="size-4 shrink-0 text-plum" />
                      <div className="min-w-0">
                        <p className="label text-cream/40">{social.label}</p>
                        <p className="truncate text-sm text-cream/85">
                          {social.display}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={copyEmail}
                        data-cursor
                        className="label ml-auto inline-flex shrink-0 items-center gap-2 border border-cream/25 px-2.5 py-1.5 text-cream/70 transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-ink"
                        aria-label="Copy email address"
                      >
                        <CopyIcon className="size-3.5" />
                        Copy
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor
                      className="group flex items-center gap-4 border-b border-cream/10 py-4 transition-colors duration-300 hover:bg-cream/[0.035]"
                    >
                      <Icon className="size-4 shrink-0 text-plum" />
                      <div className="min-w-0">
                        <p className="label text-cream/40">{social.label}</p>
                        <p className="truncate text-sm text-cream/85">
                          {social.display}
                        </p>
                      </div>
                      <ArrowUpRight className="ml-auto size-4 shrink-0 text-cream/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-peach" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
