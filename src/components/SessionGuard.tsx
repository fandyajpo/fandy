"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// One session per browser: only one tab is active, the others rest behind a
// lock screen and can take over. State lives in localStorage and syncs across
// tabs through the storage event.
const KEY = "fandy-active-tab";
const STALE_MS = 6000;
const PULSE_MS = 2000;

const TAB_ID = `tab-${Math.random().toString(36).slice(2, 10)}`;

interface SessionRecord {
  id: string;
  ts: number;
}

function readRecord(): SessionRecord | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SessionRecord;
    if (typeof parsed.id !== "string" || typeof parsed.ts !== "number") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeRecord() {
  try {
    window.localStorage.setItem(
      KEY,
      JSON.stringify({ id: TAB_ID, ts: Date.now() }),
    );
  } catch {
    // storage blocked: this tab simply stays independent
  }
}

export default function SessionGuard() {
  const [locked, setLocked] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const claim = useCallback(() => {
    writeRecord();
    setLocked(false);
  }, []);

  useEffect(() => {
    const current = readRecord();
    if (!current || current.id === TAB_ID || Date.now() - current.ts > STALE_MS) {
      writeRecord();
      setLocked(false);
    } else {
      setLocked(true);
    }

    const check = () => {
      const record = readRecord();
      if (!record || record.id === TAB_ID) {
        setLocked(false);
        return;
      }
      if (Date.now() - record.ts > STALE_MS) {
        writeRecord();
        setLocked(false);
        return;
      }
      setLocked(true);
    };

    const pulse = () => {
      const record = readRecord();
      if (!record || record.id === TAB_ID) writeRecord();
    };

    const timer = window.setInterval(() => {
      pulse();
      check();
    }, PULSE_MS);

    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === KEY) check();
    };

    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };

    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  useEffect(() => {
    if (!locked) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    buttonRef.current?.focus();

    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);

  if (!locked) return null;

  return (
    <div
      className="session-lock"
      role="dialog"
      aria-modal="true"
      aria-label="This site is open in another tab"
    >
      <div className="session-card">
        <div className="row">
          <span className="label text-peach">One session</span>
          <span className="row-fill" />
          <span className="label text-cream/40">Sync</span>
        </div>

        <h2
          className="display mt-5 text-cream"
          style={{ fontSize: "clamp(30px, 5vw, 46px)" }}
        >
          Open in
          <br />
          another tab.
        </h2>

        <p className="mt-4 text-sm leading-relaxed text-cream/65">
          This browser already has the portfolio open, so this tab is resting to
          keep one session. Take over here and the other tab will rest instead.
        </p>

        <button
          ref={buttonRef}
          type="button"
          onClick={claim}
          className="label mt-6 inline-flex items-center gap-3 border border-cream bg-cream px-5 py-3 text-ink transition-colors duration-300 hover:bg-transparent hover:text-cream"
        >
          Use this tab
        </button>
      </div>
    </div>
  );
}
