import Image from "next/image";

import { hero, nav, profile } from "@/content/portfolio";

import { ArrowDownRight, Globe, LogoIcon } from "./icons";
import { MobileMenu } from "./mobile-menu";

export function Hero() {
  return (
    <section id="top" className="hero" aria-label="Intro">
      <div className="hero-marq" aria-hidden="true">
        <div className="hero-name">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>
              {profile.name}
              <span className="name-dot" />
            </span>
          ))}
        </div>
      </div>

      <Image
        className="hero-photo"
        src={hero.portrait.src}
        alt={hero.portrait.alt}
        width={1024}
        height={1024}
        priority
        sizes="(max-width: 760px) 360px, (max-width: 1100px) 480px, 680px"
      />

      <header className="site-head">
        <a className="logo" href="#top" aria-label={`${profile.name}, home`}>
          <LogoIcon />
        </a>
        <nav className="site-nav" aria-label="Primary">
          {nav.map((link) => (
            <a key={link.label} className="nl" href={link.href}>
              <span className="roll" data-t={link.label}>
                <span>{link.label}</span>
              </span>
            </a>
          ))}
        </nav>
        <MobileMenu />
      </header>

      <div className="hero-role">
        <ArrowDownRight />
        {profile.roleLines[0]}
        <br />
        {profile.roleLines[1]}
      </div>

      <div className="hero-intro">
        <div className="locator">
          <p>
            {profile.location.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
          <div className="locator-globe">
            <Globe />
          </div>
        </div>
        <h1 className="hero-h1 rise1">
          {hero.greeting}
          <br />
          <span>{hero.headline}</span>
        </h1>
        <p className="hero-p rise2">{hero.paragraphs[0]}</p>
        <p className="hero-p rise3">{hero.paragraphs[1]}</p>
      </div>
    </section>
  );
}
