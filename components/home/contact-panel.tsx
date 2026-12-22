"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { contact, profile } from "@/content/portfolio";

import { CloseIcon, PixelHeart } from "./icons";

type Fields = { name: string; email: string; company: string; message: string; website: string };
const empty: Fields = { name: "", email: "", company: "", message: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [fields, setFields] = useState<Fields>(empty);
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(id);
  }, [copied]);

  const handleClose = () => {
    document.documentElement.style.overflow = "";
    if (status === "sent") {
      setFields(empty);
      setTried(false);
      setStatus("idle");
    }
    onClose();
  };

  const nameOk = fields.name.trim().length > 0;
  const emailOk = EMAIL_RE.test(fields.email.trim());
  const messageOk = fields.message.trim().length > 0;

  const set = (key: keyof Fields) => (e: { target: { value: string } }) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!nameOk || !emailOk || !messageOk) {
      setTried(true);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setFields(empty);
    setTried(false);
    setStatus("idle");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      /* clipboard can be blocked; the address is still visible */
    }
    setCopied(true);
  };

  const firstName = fields.name.trim().split(/\s+/)[0] || "friend";

  return (
    <dialog
      ref={dialogRef}
      className="panel-dialog"
      aria-labelledby="contact-title"
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
    >
      <div className="panel">
        <div className="panel-top">
          <button type="button" className="x-close" aria-label="Close" onClick={() => dialogRef.current?.close()}>
            <CloseIcon />
          </button>
        </div>

        {status !== "sent" ? (
          <form noValidate onSubmit={submit}>
            <h2 id="contact-title" className="p-title">
              {contact.panel.title}
            </h2>
            <p className="p-intro">{contact.panel.intro}</p>

            <div className="field-grid">
              <div>
                <label htmlFor="c-name">Your name</label>
                <input
                  id="c-name"
                  className="field"
                  type="text"
                  autoComplete="name"
                  placeholder="Jordan Lee"
                  value={fields.name}
                  onChange={set("name")}
                  aria-invalid={tried && !nameOk}
                  aria-describedby={tried && !nameOk ? "c-name-err" : undefined}
                />
                {tried && !nameOk && (
                  <p id="c-name-err" className="field-error">
                    Add your name so I know who to reply to.
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  className="field"
                  type="email"
                  autoComplete="email"
                  placeholder="jordan@company.com"
                  value={fields.email}
                  onChange={set("email")}
                  aria-invalid={tried && !emailOk}
                  aria-describedby={tried && !emailOk ? "c-email-err" : undefined}
                />
                {tried && !emailOk && (
                  <p id="c-email-err" className="field-error">
                    That email doesn&apos;t look quite right.
                  </p>
                )}
              </div>
            </div>

            <div className="field-block">
              <label htmlFor="c-company">
                Company <span>(optional)</span>
              </label>
              <input
                id="c-company"
                className="field"
                type="text"
                autoComplete="organization"
                placeholder="Where you work"
                value={fields.company}
                onChange={set("company")}
              />
            </div>

            <div className="field-block">
              <label htmlFor="c-msg">Message</label>
              <textarea
                id="c-msg"
                className="field"
                rows={4}
                placeholder="A role, a project, a question, anything."
                value={fields.message}
                onChange={set("message")}
                aria-invalid={tried && !messageOk}
                aria-describedby={tried && !messageOk ? "c-msg-err" : undefined}
              />
              {tried && !messageOk && (
                <p id="c-msg-err" className="field-error">
                  Write a line or two so I have some context.
                </p>
              )}
            </div>

            {/* Hidden from people; bots that fill every field get ignored. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="c-website">Website</label>
              <input id="c-website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={set("website")} />
            </div>

            {status === "error" && (
              <p className="send-error" role="alert">
                That didn&apos;t go through. Please try again, or email me directly at {profile.email}.
              </p>
            )}

            <div className="panel-foot">
              <div className="panel-email">
                Prefer email?
                <br />
                <span>
                  {profile.email}
                  <button type="button" className="copy-btn" onClick={copyEmail}>
                    {copied ? "Copied" : "Copy"}
                  </button>
                </span>
              </div>
              <button type="submit" className="send" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"}{" "}
                <span className="arr" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </form>
        ) : (
          <div className="sent" role="status">
            <div className="sent-icon">
              <div>
                <PixelHeart />
              </div>
            </div>
            <h2 id="contact-title" className="p-title sent-title fade">
              {contact.panel.sentTitle(firstName)}
            </h2>
            <p className="fade">
              {contact.panel.sentReply} <strong>{fields.email.trim()}</strong> {contact.panel.sentReplyEnd}
            </p>
            <p className="fade">{contact.panel.sentAside}</p>
            <div className="sent-actions fade">
              <button type="button" className="pill pill-dark" onClick={() => dialogRef.current?.close()}>
                Back to the site
              </button>
              <button type="button" className="pill pill-line" onClick={reset}>
                Send another
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
