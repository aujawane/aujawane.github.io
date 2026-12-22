"use client";

import { useEffect, useRef, useState } from "react";

import { offTheClock } from "@/content/portfolio";

type Variant = "desk" | "phone";

const rooms: Record<Variant, { src: string; width: number; height: number; alt: string }> = {
  desk: {
    src: "/images/off-the-clock-room.svg",
    width: 1200,
    height: 672,
    alt: "Illustrated living room with a kitchen counter and chef's knife, an orange couch, framed prints, badminton rackets and pickleball paddles on the wall, a surfboard, dumbbells and running shoes",
  },
  phone: {
    src: "/images/off-the-clock-room-phone.svg",
    width: 600,
    height: 1190,
    alt: "Two-story illustrated home. Upstairs: an orange couch, framed prints, badminton rackets and a pickleball paddle, a surfboard, running shoes and weights. Downstairs: a kitchen with a chef's knife, a frying pan, hanging utensils and a fridge.",
  },
};

/**
 * Illustrated room with invisible hotspots. Hovering (or focusing) an object
 * spotlights it and shows a short note; on touch screens a tap does the same.
 * Phones get a taller two-story version of the room (switched in CSS).
 */
export function OffTheClock() {
  const [open, setOpen] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open === null) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const renderRoom = (variant: Variant) => {
    const room = rooms[variant];
    return (
      <div className={`room room-${variant}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG must load as-is */}
        <img src={room.src} alt={room.alt} width={room.width} height={room.height} loading="lazy" />
        {offTheClock.map((spot, i) => {
          const { box, placement } = variant === "phone" ? spot.phone : spot;
          return (
            <button
              key={spot.label}
              type="button"
              className="hit"
              aria-label={spot.label}
              aria-expanded={open === i}
              data-open={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                left: `${box.left}%`,
                top: `${box.top}%`,
                width: `${box.width}%`,
                height: `${box.height}%`,
              }}
            >
              <span className={["note", ...placement].join(" ")} role="tooltip">
                <strong>{spot.label}</strong>
                {spot.note}
              </span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <section className="otc section" aria-label="Off the clock">
      <div className="wrap">
        <h2 className="sec-title">Off the clock</h2>
        <p className="otc-hint">
          <span className="hint-hover">Hover over anything in the room to see what I get up to.</span>
          <span className="hint-tap">Tap anything in the room to see what I get up to.</span>
        </p>
        <div className="room-scroll" ref={wrapRef}>
          {renderRoom("desk")}
          {renderRoom("phone")}
        </div>
      </div>
    </section>
  );
}
