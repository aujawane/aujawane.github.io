export type NavLink = {
  label: string;
  href: string;
};

export const site = {
  name: "Aditya Ujawane",
  role: "Software Engineer",
  email: "aujawane222@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/aditya-ujawane",
  githubUrl: "https://github.com/aujawane",
  resumeHref: "/resume.pdf",
} as const;

/**
 * "About" doesn't exist as a page section yet. Its anchor is intentionally
 * left pointing at a future section id per the Portfolio V2 build sequence.
 */
export const navLinks: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Leadership", href: "#leadership" },
  { label: "About", href: "#about" },
];
