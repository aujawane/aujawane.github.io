const HEART = [".XXX.XXX.", "XXXXXXXXX", "XXXXXXXXX", "XXXXXXXXX", ".XXXXXXX.", "..XXXXX..", "...XXX...", "....X...."];

function heartCells(size: number, x0: number, y0: number) {
  return HEART.flatMap((row, j) =>
    [...row].map((ch, i) =>
      ch === "X" ? (
        <rect key={`${i}-${j}`} x={x0 + i * size} y={y0 + j * size} width={size} height={size} />
      ) : null,
    ),
  );
}

/* The computer body is drawn as two pieces so the band and the slot are real
   gaps that show whatever background the logo sits on. */
const BODY_TOP =
  "M0 1.6Q0 0 1.6 0H48.4Q50 0 50 1.6V49H42.8V48.8Q42.8 47.4 41.4 47.4H24.2Q22.8 47.4 22.8 48.8V49H0Z";
const BODY_BOTTOM =
  "M0 52.2H22.8V52.4Q22.8 53.8 24.2 53.8H41.4Q42.8 53.8 42.8 52.4V52.2H50V62.4Q50 64 48.4 64H1.6Q0 64 0 62.4Z";

/** The computer-with-a-heart mark used in the header. */
export function LogoIcon() {
  return (
    <svg viewBox="0 0 50 64" width="50" height="64" aria-hidden="true">
      <path d={BODY_TOP} fill="#141517" />
      <path d={BODY_BOTTOM} fill="#141517" />
      <rect x="7" y="7" width="36" height="31" rx="1.6" fill="#FFFFFF" />
      <g className="logo-heart">
        <g className="logo-heart-cells" shapeRendering="crispEdges">
          {heartCells(2.4, 14.2, 12.9)}
        </g>
        <rect x="16.6" y="15.3" width="2.4" height="4.8" fill="#FFFFFF" shapeRendering="crispEdges" />
      </g>
    </svg>
  );
}

export function PixelHeart() {
  return (
    <svg viewBox="0 0 90 80" width="72" height="64" aria-hidden="true" shapeRendering="crispEdges">
      <g fill="#FF6B3D">{heartCells(10, 0, 0)}</g>
      <rect x="10" y="10" width="10" height="20" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Wireframe globe that spins. Each meridian is the front half of a great
 * circle; squashing it horizontally with sin(longitude) makes it sweep from
 * the left edge to the right edge, then it hides while it is on the back.
 */
const MERIDIANS = 6;

export function Globe() {
  return (
    <svg className="globe" viewBox="0 0 48 48" fill="none" stroke="#FFFFFF" strokeWidth="1.6" aria-hidden="true">
      <circle cx="24" cy="24" r="20" />
      <path d="M4 24h40M8.7 11.1h30.6M8.7 36.9h30.6" />
      {Array.from({ length: MERIDIANS }, (_, i) => (
        <path
          key={i}
          className="meridian"
          d="M24 4A20 20 0 0 1 24 44"
          style={{ animationDelay: `${(-i * 6) / MERIDIANS}s` }}
        />
      ))}
    </svg>
  );
}

export function GradCap() {
  return (
    <svg width="60" height="60" viewBox="0 0 64 64" role="img" aria-label="Graduation cap">
      <path d="M32 12 4 24l28 12 28-12Z" fill="#141517" />
      <path d="M16 30v12c0 5 7.5 9 16 9s16-4 16-9V30L32 37Z" fill="#141517" />
      <path d="M32 24 52 28V44" stroke="#F4F2EE" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="52" cy="46" r="3.5" fill="#F4F2EE" />
      <path d="M50 48l-2 8h8l-2-8Z" fill="#F4F2EE" />
      <circle cx="32" cy="24" r="2.5" fill="#F4F2EE" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

const socialPaths = {
  email: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  github: (
    <>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </>
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
};

export function SocialIcon({ name }: { name: keyof typeof socialPaths }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {socialPaths[name]}
    </svg>
  );
}
