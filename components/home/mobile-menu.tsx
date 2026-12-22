"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

import { nav } from "@/content/portfolio";

import { CloseIcon } from "./icons";

/** Phone-only menu: a burger button that slides a panel in from the right. */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const id = useId();

  const unlock = () => {
    document.documentElement.style.overflow = "";
  };

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setClosing(false);
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  /** Slide the panel out, then close the dialog. */
  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing) return;
    unlock();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    setClosing(true);
    window.setTimeout(() => {
      dialog.close();
      setClosing(false);
    }, 280);
  };

  // If the window grows past phone size while the menu is open, close it.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 761px)");
    const onChange = () => {
      if (mq.matches && dialogRef.current?.open) {
        dialogRef.current.close();
        unlock();
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        className="burger"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={open}
      >
        <span />
        <span />
      </button>

      <dialog
        ref={dialogRef}
        id={id}
        className={`menu-dialog${closing ? " closing" : ""}`}
        aria-label="Menu"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={unlock}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="menu">
          <div className="menu-top">
            <button type="button" className="x-close" aria-label="Close menu" onClick={close}>
              <CloseIcon />
            </button>
          </div>

          <ul className="menu-links">
            {nav.map((link, i) => (
              <li key={link.label} style={{ animationDelay: `${0.12 + i * 0.05}s` }}>
                <a
                  href={link.href}
                  onClick={() => {
                    unlock();
                    dialogRef.current?.close();
                  }}
                >
                  {link.label}
                  <span className="menu-dot" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="menu-brand">
            <Image src="/images/logo-full-light.png" alt="</Aditya>" width={98} height={32} />
          </div>
        </div>
      </dialog>
    </>
  );
}
