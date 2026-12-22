import Link from "next/link";

import { LogoIcon } from "@/components/home/icons";

export default function NotFound() {
  return (
    <main className="nf">
      <Link className="logo" href="/" aria-label="Aditya Ujawane, home">
        <LogoIcon />
      </Link>
      <h1>This page went off the clock.</h1>
      <p>It might have moved, or it never existed. The good stuff is back on the home page.</p>
      <Link className="pill pill-dark" href="/" style={{ textDecoration: "none" }}>
        Take me home
      </Link>
    </main>
  );
}
