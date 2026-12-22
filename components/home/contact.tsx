"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import { contact, profile, socials } from "@/content/portfolio";

import { ContactPanel } from "./contact-panel";
import { SocialIcon } from "./icons";

function useLocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: profile.timeZone,
        }),
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Contact() {
  const [open, setOpen] = useState(false);
  const [pull, setPull] = useState({ x: 0, y: 0 });
  const reduced = useRef(false);
  const time = useLocalTime();

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (reduced.current || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setPull({
      x: Math.round((e.clientX - r.left - r.width / 2) * 0.35),
      y: Math.round((e.clientY - r.top - r.height / 2) * 0.35),
    });
  };

  return (
    <section id="contact" className="contact section" aria-label="Contact">
      <div className="wrap">
        <h2>
          {contact.headingLines[0]}
          <br />
          {contact.headingLines[1]}
        </h2>
        <p className="contact-pitch">{contact.pitch}</p>

        <div className="contact-rule">
          <button
            type="button"
            className="blob touch-blob"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            onPointerMove={onMove}
            onPointerLeave={() => setPull({ x: 0, y: 0 })}
            style={{ translate: `${pull.x}px ${pull.y}px` }}
          >
            Get in touch
          </button>
        </div>

        <div className="soc-row">
          {socials
            .filter((s) => s.href)
            .map((s) => {
              const external = s.href!.startsWith("http");
              return (
                <a
                  key={s.label}
                  className="soc"
                  href={s.href!}
                  aria-label={s.label}
                  title={s.label}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                >
                  <SocialIcon name={s.icon} />
                </a>
              );
            })}
        </div>

        <footer className="site-foot">
          <p>
            <strong suppressHydrationWarning>{time ?? "\u00a0"}</strong> in San Diego
          </p>
          <div className="foot-brand">
            <Image src="/images/logo-full-light.png" alt="</Aditya>" width={110} height={36} style={{ height: 36, width: "auto" }} />
            <p suppressHydrationWarning>© {new Date().getFullYear()}</p>
          </div>
        </footer>
      </div>

      <ContactPanel open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
