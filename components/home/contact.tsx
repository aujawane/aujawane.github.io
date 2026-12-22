"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

import { contact, nav, profile, socials } from "@/content/portfolio";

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
          <div className="foot-cols">
            <nav className="foot-col" aria-label="Footer">
              <h3>Menu</h3>
              <ul>
                {nav
                  .filter((n) => n.href.startsWith("#"))
                  .map((n) => (
                    <li key={n.label}>
                      <a className="foot-link" href={n.href}>
                        {n.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
            <div className="foot-col">
              <h3>Socials</h3>
              <ul>
                {socials
                  .filter((s) => s.href?.startsWith("http"))
                  .map((s) => (
                    <li key={s.label}>
                      <a className="foot-link" href={s.href!} target="_blank" rel="noopener">
                        {s.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="foot-col foot-col-contact">
              <h3>Contact</h3>
              <ul>
                <li>
                  <button type="button" className="foot-link" aria-haspopup="dialog" onClick={() => setOpen(true)}>
                    Send a message
                  </button>
                </li>
                <li>
                  <a className="foot-link" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a className="foot-link" href={profile.resumeHref} target="_blank" rel="noopener">
                    Resume ↗
                  </a>
                </li>
              </ul>
            </div>
            <div className="foot-col">
              <h3>Local time</h3>
              <p className="foot-time">
                <strong suppressHydrationWarning>{time ?? "\u00a0"}</strong>
                <br />
                San Diego, California
              </p>
            </div>
          </div>

          <div className="foot-bottom">
            <div className="foot-brand">
              <Image src="/images/logo-full-light.png" alt="</Aditya>" width={110} height={36} style={{ height: 36, width: "auto" }} />
              <p suppressHydrationWarning>© {new Date().getFullYear()} {profile.name}</p>
            </div>
            <a className="to-top" href="#top" aria-label="Back to top">
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </footer>
      </div>

      <ContactPanel open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
