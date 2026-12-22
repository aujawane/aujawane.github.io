import Image from "next/image";

import {
  about,
  education,
  experience,
  featuredProject,
  impact,
  leadership,
  profile,
  projects,
  stack,
  type Project,
} from "@/content/portfolio";

import { GradCap } from "./icons";
import { RevealCard, TiltCard } from "./tilt-card";

export function About() {
  return (
    <section id="about" className="about section" aria-label="About">
      <div className="wrap about-grid">
        <div className="about-text">
          {about.map((line, i) => (
            <p key={i}>
              {line.map((part, j) =>
                part.highlight ? (
                  <span key={j} className="hl">
                    {part.text}
                  </span>
                ) : (
                  part.text
                ),
              )}
            </p>
          ))}
        </div>
        <div className="about-side">
          <a
            className="resume-peek"
            href={profile.resumeHref}
            target="_blank"
            rel="noopener"
            aria-label="Resume (PDF, opens in a new tab)"
          >
            <span className="resume-pocket" aria-hidden="true">
              <span className="resume-paper">
                <span className="rp-name" />
                <span className="rp-accent" />
                <span />
                <span />
                <span className="rp-short" />
                <span />
                <span className="rp-short" />
              </span>
            </span>
            <span className="resume-pill">
              Resume <span className="resume-arrow">↗</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function ImpactBand() {
  const run = (hidden: boolean) =>
    impact.map((item) => [
      <span key={`${item}-t-${hidden}`} aria-hidden={hidden || undefined}>
        {item}
      </span>,
      <i key={`${item}-d-${hidden}`} aria-hidden="true" />,
    ]);
  return (
    <section className="impact" aria-label="Highlights">
      <div className="impact-track">
        {run(false)}
        {run(true)}
      </div>
    </section>
  );
}

function Shot({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  const { image } = project;
  return (
    <div className="proj-media">
      <div className="shot" style={{ background: image.background }}>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          unoptimized={image.src.endsWith(".svg")}
          style={{ objectFit: image.fit, objectPosition: image.fit === "cover" ? "top" : "center" }}
        />
      </div>
      {project.stack && project.stack.length > 0 && (
        <ul className="proj-stack" aria-label="Tech stack">
          {project.stack.map((tag, i) => (
            <li key={tag} style={{ transitionDelay: `${0.12 + i * 0.05}s` }}>
              {tag}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProjectLink({ project }: { project: Project }) {
  if (!project.url) return null;
  return (
    <a className="proj-link" href={project.url} target="_blank" rel="noopener">
      {project.urlLabel ?? `Visit ${project.name}`} <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Work() {
  return (
    <section id="work" className="work section" aria-label="Work">
      <div className="wrap">
        <div className="tilt-stage">
          <TiltCard className="proj proj-featured">
            <Shot project={featuredProject} sizes="(max-width: 1336px) 100vw, 1240px" />
            <div className="proj-body">
              <h2>{featuredProject.name}</h2>
              <p>{featuredProject.description}</p>
              <ProjectLink project={featuredProject} />
            </div>
          </TiltCard>
        </div>

        <div className="proj-grid">
          {projects.map((project) => (
            <RevealCard key={project.name} className="proj proj-card">
              <Shot project={project} sizes="(max-width: 1100px) 100vw, 620px" />
              <div className="proj-body">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ProjectLink project={project} />
              </div>
            </RevealCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="experience section" aria-label="Experience">
      <div className="wrap">
        <h2 className="sec-title">Experience</h2>
        <div className="rows">
          {experience.map((job) => (
            <article key={job.company} className="row">
              <p className="row-dates mono">{job.dates}</p>
              <div className="row-main">
                <h3>{job.company}</h3>
                <p>{job.summary}</p>
              </div>
              <p className="row-role">{job.role}</p>
            </article>
          ))}
        </div>

        <div className="lead-grid">
          {leadership.map((item) => (
            <div key={item.title} className="lead-card">
              <p className="mono">{item.dates}</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </div>
          ))}
        </div>

        <p className="stack">{stack}</p>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="education section" aria-label="Education">
      <div className="wrap edu-grid">
        <div className="edu-text">
          <h2>{education.school}</h2>
          <p className="edu-degree">{education.degree}</p>
          <p className="edu-honors">{education.honors}</p>
          <p className="edu-summary">{education.summary}</p>
        </div>
        <div className="edu-side">
          <div className="badge-wrap">
            <svg className="badge-ring" viewBox="0 0 200 200" width="240" height="240" aria-hidden="true">
              <defs>
                <path id="ring" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
              </defs>
              <text fontSize="15" letterSpacing="3" fill="#141517" style={{ fontFamily: "var(--font-sans)" }}>
                <textPath href="#ring" textLength="484" lengthAdjust="spacing">
                  {education.badgeText}
                </textPath>
              </text>
            </svg>
            <div className="badge-core">
              <GradCap />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
