export type TechnicalFocusArea = {
  id: string;
  title: string;
  description: string;
  /** Quiet supporting text -- names only, no icons/badges/levels. */
  technologies: string;
};

export const technicalFocusIntro =
  "The systems and tools I keep coming back to when building products.";

export const technicalFocus: TechnicalFocusArea[] = [
  {
    id: "full-stack-product-engineering",
    title: "Full-Stack Product Engineering",
    description:
      "I build complete product experiences - from interface and application logic through the APIs and infrastructure behind them.",
    technologies: "Next.js · React · TypeScript",
  },
  {
    id: "backend-data-systems",
    title: "Backend & Data Systems",
    description:
      "I design APIs, data pipelines, and relational models that stay reliable as they scale - from ETL jobs to async processing and permission boundaries.",
    technologies: "Python · FastAPI · PostgreSQL · Supabase",
  },
  {
    id: "applied-ai-systems",
    title: "Applied AI Systems",
    description:
      "I build AI into real product workflows - with structured outputs, evaluation, and a human in the loop, not just a prompt in a text box.",
    technologies: "LLM workflows · structured outputs · evaluation · human-in-the-loop",
  },
  {
    id: "deployment-reliability",
    title: "Deployment & Reliability",
    description:
      "I make sure software works outside local development - with containerized builds, CI/CD, and background workflows that keep running when nothing's watching.",
    technologies: "Docker · GitHub Actions · Vercel",
  },
];
