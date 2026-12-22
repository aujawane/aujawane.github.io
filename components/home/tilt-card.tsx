"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode, type RefObject } from "react";

/** Touch screens have no hover, so mark the card "in-view" once it scrolls
 *  on screen and let CSS play the tag animation then. */
function useTouchInView(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

/** Project card that plays its tag animation on scroll on touch screens. */
export function RevealCard({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useTouchInView(ref);
  return (
    <article ref={ref} className={className}>
      {children}
    </article>
  );
}

/** Card that tilts toward the cursor in 3D. Only mouse/pen pointers tilt it.
 *  On touch screens it plays the tag animation when it scrolls into view. */
export function TiltCard({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);
  useTouchInView(ref);

  const move = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--tx", x.toFixed(3));
      el.style.setProperty("--ty", y.toFixed(3));
      el.classList.add("is-tilting");
    });
  };

  const leave = () => {
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tx", "0");
    el.style.setProperty("--ty", "0");
    el.classList.remove("is-tilting");
  };

  return (
    <article ref={ref} className={className} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </article>
  );
}
