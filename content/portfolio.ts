/**
 * All copy, links and image paths for the home page live here, so small
 * wording changes never require touching layout code.
 */

export const profile = {
  name: "Aditya Ujawane",
  email: "aditrius222@gmail.com",
  resumeHref: "/resume.pdf",
  location: ["Located in", "San Diego,", "California"],
  timeZone: "America/Los_Angeles",
} as const;

export const socials: {
  label: string;
  href: string | null; // null hides the icon until a link is added
  icon: "email" | "linkedin" | "github" | "instagram";
}[] = [
  { label: "Email", href: `mailto:${profile.email}`, icon: "email" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aditya-ujawane", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/aujawane", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/__aditrius__/", icon: "instagram" },
];

export const nav = [
  // "Work" covers both the projects and the Experience list right below them.
  { label: "Work", href: "#work" },
  { label: "Education", href: "#education" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: profile.resumeHref },
];

export const hero = {
  greeting: "Hi, I'm Aditya.",
  headline: "I build AI products end to end.",
  paragraphs: [
    "I'm a software engineer and Computer Science student at San Diego State, graduating in May 2027. I specialize in full stack development and applied AI, working directly with customers to turn real problems into production-ready products.",
    "Currently building Parfait and engineering AI solutions for startup founders at ZIP Launchpad, SDSU's startup incubator.",
  ],
  portrait: { src: "/images/hero-portrait.webp", alt: "Aditya Ujawane" },
};

/** Each line is split into plain and highlighted parts. */
export const about: { text: string; highlight?: boolean }[][] = [
  [
    { text: "I enjoy working through " },
    { text: "ambiguity", highlight: true },
    { text: ", turning scattered ideas into " },
    { text: "clear direction", highlight: true },
    { text: "." },
  ],
  [{ text: "I listen closely, ask the right questions, and build fast." }],
  [
    { text: "I turn customer feedback into " },
    { text: "meaningful improvements.", highlight: true },
  ],
];

export const impact = [
  "Founder of Parfait",
  "5 products built",
  "Built a 6-agent AI orchestrator",
  "50+ students mentored",
  "3 internships",
];

export type Project = {
  name: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    fit: "cover" | "contain";
    background: string;
  };
  /** Live link. Leave null until the product is ready to share. */
  url: string | null;
  urlLabel?: string;
  /** Tech-stack tags that slide up over the screenshot on hover. */
  stack?: string[];
};

export const featuredProject: Project = {
  name: "Parfait",
  description:
      "Parfait is an AI-powered meeting intelligence tool that helps you stay on top of everything you commit to. I built a multilayer AI extraction pipeline that identifies commitments, decisions and open questions from conversations, verifies them against the original transcript and organizes them into actionable work. Spend less time revisiting meeting notes and more time following through on what matters.",
  image: {
    src: "/images/parfait.webp",
    alt: "Parfait home page: the headline Turn meetings into action, beside an example card of a commitment, a decision and an open question pulled from a meeting",
    width: 1733,
    height: 907,
    fit: "cover",
    background: "#F4FAF7",
  },
  // Parfait's live URL. Set to null to hide the "Visit Parfait" button.
  url: "https://parfait-app.com",
  stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Recall.ai", "OpenAI API", "Vercel"],
  urlLabel: "Visit Parfait",
};

export const projects: Project[] = [
  {
    name: "Side Eye Studio",
    description:
      "Creating a character video should be as simple as describing what you imagined. Working directly with a founder, I built an automated production pipeline that connects generative AI models for scriptwriting, voice synthesis, lip sync and video compositing. I also experimented with visual blending techniques to make characters feel more natural within their environments. More time imagining, less time producing.",
    image: {
      src: "/images/side-eye-studio.webp",
      alt: "Side Eye Studio create screen: a prompt box with script, voice, lip sync and edit toggles, recent renders and a row of characters",
      width: 1736,
      height: 906,
      fit: "contain",
      background: "#110E0F",
    },
    url: null,
    stack: ["Next.js", "TypeScript", "Generative AI APIs", "Video compositing"],
  },
  {
    name: "GradeFlow Agent Orchestrator",
    description:
      "Building software takes more than writing code. At GradeFlow, I built an orchestration system that brings together six specialized AI agents across project management, architecture, sprint planning, development, testing and monitoring. Using FastAPI, structured JSON handoffs and shared project context, the agents work together and automatically route failed quality checks back for revision.",
    image: {
      src: "/images/gradeflow-orchestrator.svg",
      alt: "Diagram: a FastAPI orchestrator connected to six agents for project management, system architecture, sprint planning, development, QA and monitoring, with a revision loop from QA back to development",
      width: 600,
      height: 375,
      fit: "contain",
      background: "#1A1C1F",
    },
    url: null,
    stack: ["Python", "FastAPI", "LLM orchestration", "Structured JSON"],
  },
  {
    name: "Mac mini Cluster",
    description:
      "A collection of Mac minis with a bigger purpose. I'm building private AI infrastructure that gives founders and developers access to locally hosted models, coding assistants and AI agents. Using Ollama, MLX and Open WebUI, the goal is to make AI accessible without recurring API costs or external data processing. Currently developing a RAG pipeline to give the system a knowledge base of its own.",
    image: {
      src: "/images/mac-cluster.webp",
      alt: "Architecture diagram: ZIP Idea Lab users reach local inference on an M5 Mac cluster running two open-weight models, with a RAG pipeline in progress and no cloud inference",
      width: 1774,
      height: 887,
      fit: "contain",
      background: "#121418",
    },
    url: null,
    stack: ["Ollama", "MLX", "Open WebUI", "RAG"],
  },
  {
    name: "Neviva",
    description:
      "An idea rooted in Peru, with ambitions far beyond it. Neviva is reimagining everyday nutrition through Peruvian plant protein. Working directly with the founder, I translated their vision, brand identity and product positioning into a responsive website, taking it from initial design discussions through development and deployment.",
    image: {
      src: "/images/neviva.webp",
      alt: "Neviva website home page: the headline Protein, Reimagined, four product benefits and a blueberry protein bar",
      width: 1774,
      height: 887,
      fit: "contain",
      background: "linear-gradient(#5C3176 50%, #EEE5E6 50%)",
    },
    url: null,
    stack: ["React", "Web design", "Responsive"],
  },
];

export const experience = [
  {
    company: "ZIP Launchpad",
    role: "AI & Software Engineering Intern",
    dates: "May 2026 – now",
    summary:
      "Partnering with startup founders at SDSU's startup incubator to understand their needs, define product requirements and bring their ideas to life. I've worked on AI video generation, automated market research and digital products for early-stage startups. Currently, I'm building private AI infrastructure using a Mac mini cluster to give founders access to locally hosted AI models and agents.",
  },
  {
    company: "GradeFlow",
    role: "Software Engineering Intern",
    dates: "Feb – Aug 2026",
    summary:
      "Helped expand an educational technology platform by building a marketplace where users could discover, purchase and customize projects. Designed a system of specialized AI agents that work together to plan, develop and test software, and built an AI tool that generates personalized marketing content.",
  },
  {
    company: "Pares AI",
    role: "Software Development Intern",
    dates: "Jul – Oct 2025",
    summary:
      "Enhanced a customer relationship management platform by developing new features, improving application speed and automating how business data is collected, processed and stored. Worked across frontend and backend systems to simplify daily operations and reduce repetitive manual work.",
  },
];

export const leadership = [
  {
    title: "President, eLeet Coders Club",
    dates: "Feb 2026 – now",
    summary:
      "Building a community of aspiring engineers through technical workshops, mock interviews and hackathons.",
  },
  {
    title: "Supplemental Instruction Leader, SDSU",
    dates: "Jan 2024 – now",
    summary:
      "Making calculus more approachable through collaborative learning, helping students build confidence and develop a deeper understanding of mathematics.",
  },
];

export const stack =
  "My go-to stack is TypeScript, Python, React, Next.js, FastAPI and PostgreSQL. I work across the entire stack, from designing interfaces and backend systems to orchestrating AI agents, building data pipelines, testing and deploying production applications.";

export const education = {
  school: "San Diego State University",
  degree: "B.S. Computer Science · Graduating May 2027",
  honors: "3.5 GPA · Dean's List",
  summary:
    "Some of my favorite courses have been Artificial Intelligence, Operating Systems, Database Systems and Data Structures. I've always been curious about what happens under the hood, from how an operating system manages memory to how intelligent systems reason and make decisions.",
  badgeText: "CLASS OF 2027 • SDSU AZTECS • COMPUTER SCIENCE •",
};

/**
 * Hotspots on the Off the clock illustration. Positions are percentages of
 * the 1200 × 672 drawing. `placement` decides where the note opens.
 */
export const offTheClock: {
  label: string;
  note: string;
  box: { left: number; top: number; width: number; height: number };
  placement: ("up" | "left" | "right" | "side")[];
  /** Position on the two-story phone illustration (off-the-clock-room-phone.svg). */
  phone: { box: { left: number; top: number; width: number; height: number }; placement: ("up" | "left" | "right" | "side")[] };
}[] = [
  { label: "Couch", note: "I love to yap. AI, conspiracy theories, anything really, but especially movies. Pull up a seat.", box: { left: 28.17, top: 48.51, width: 58.33, height: 34.52 }, placement: ["up"], phone: { box: { left: 3.33, top: 22.35, width: 76.67, height: 16.97 }, placement: [] } },
  { label: "Chef's knife", note: "I can dice peppers with my eyes closed, and I still have all 10 fingers.", box: { left: 7.33, top: 56.55, width: 14.67, height: 7.74 }, placement: ["up", "left"], phone: { box: { left: 18.67, top: 73.05, width: 33.73, height: 5.03 }, placement: [] } },
  { label: "Frying pan", note: "My love language is feeding people. If you come over, you're leaving full.", box: { left: 21.83, top: 54.76, width: 11.33, height: 9.82 }, placement: ["up"], phone: { box: { left: 52.5, top: 71.89, width: 25.5, height: 6.38 }, placement: [] } },
  { label: "Sunset print", note: "Chasing sunsets is my favorite side quest. Always worth the detour.", box: { left: 38.5, top: 18.15, width: 11.5, height: 26.49 }, placement: [], phone: { box: { left: 7.27, top: 8.71, width: 18.4, height: 11.97 }, placement: ["left"] } },
  { label: "Badminton rackets", note: "I played professionally for years. Fair warning: I still chase every shot.", box: { left: 69.83, top: 16.07, width: 10.5, height: 28.57 }, placement: [], phone: { box: { left: 57.22, top: 8.4, width: 17.83, height: 13.7 }, placement: ["right"] } },
  { label: "Pickleball paddle", note: "Every weekend, no exceptions. Come for the game, stay for the trash talk.", box: { left: 80.17, top: 18.15, width: 5.33, height: 24.11 }, placement: ["right"], phone: { box: { left: 75.17, top: 9.4, width: 8.67, height: 11.57 }, placement: ["right"] } },
  { label: "Surfboard", note: "Out early whenever the waves show up. I fall off a lot. Worth it every time.", box: { left: 87.17, top: 10.42, width: 9.67, height: 77.38 }, placement: ["side"], phone: { box: { left: 84, top: 7.73, width: 14.33, height: 34.03 }, placement: ["side"] } },
  { label: "Running shoes", note: "A good run fixes most bad moods. The ocean view helps too.", box: { left: 16, top: 86.61, width: 17.17, height: 10.71 }, placement: ["up", "left"], phone: { box: { left: 6.17, top: 42.44, width: 25.75, height: 4.54 }, placement: ["left"] } },
  { label: "Weights", note: "Morning gym before anything else. Leg day is still not my favorite.", box: { left: 71.17, top: 86.61, width: 21.83, height: 10.71 }, placement: ["up", "right"], phone: { box: { left: 61.33, top: 42.44, width: 32.75, height: 4.54 }, placement: ["right"] } },
];

export const contact = {
  headingLines: ["Let's build", "something real"],
  pitch:
    "I'm looking for new grad engineering opportunities starting in 2027, particularly in software, product, AI, or forward deployed engineering, where I can work closely with customers and build AI products that solve real problems.",
  panel: {
    title: "Let's talk",
    intro: "Tell me a bit about what you have in mind and I'll get back to you soon.",
    sentTitle: (firstName: string) => `Got it, ${firstName}.`,
    sentReply: "Thanks for reaching out. I'll reply to",
    sentReplyEnd: "as soon as I can.",
    sentAside: "If it takes a little longer, I'm probably on a pickleball court.",
  },
};
