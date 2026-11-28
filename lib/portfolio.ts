export const contactEmail = "shubhsamaiya7@gmail.com";

// The round avatar beside the name in the hero.
export const heroMedia = {
  src: "/avatar.png",
  type: "image" as "image" | "video",
  alt: "Shubh's memoji giving a thumbs up",
  isDemo: false,
};

export const projects = [
  {
    id: "cipher",
    title: "Cipher",
    subtitle: "Campus conversations, without the follower counts.",
    href: "https://cipher-sooty.vercel.app/",
    destination: "Open website",
    // Recorded from the live site; the ?v= tag makes browsers drop the old cached clip.
    video: "/demo/cipher.mp4?v=2",
    poster: "/demo/cipher.jpg?v=2",
    tags: ["Next.js", "WebSockets", "PostgreSQL"],
  },
  {
    id: "second-brain",
    title: "Second Brain",
    subtitle: "For all those “I know I saved this somewhere” moments.",
    href: "https://second-brain-frontend-rose.vercel.app/",
    destination: "Open website",
    video: "/demo/second-brain.mp4?v=2",
    poster: "/demo/second-brain.jpg?v=2",
    tags: ["AI", "Embeddings", "Knowledge graph"],
  },
  {
    id: "visitor-management",
    title: "Visitor Management",
    subtitle: "A simpler hello at the campus gate.",
    href: "https://vms-tau-gray.vercel.app/",
    destination: "Open website",
    video: "/demo/visitor-management.mp4?v=2",
    poster: "/demo/visitor-management.jpg?v=2",
    tags: ["React", "QR passes", "Campus tools"],
  },
];

export type Project = (typeof projects)[number];

export const linkedinUrl = "https://www.linkedin.com/in/shubh-samaiya-9a3aa527b/";

// Dates are "YYYY" or "YYYY-MM"; leave `end` out for a current role. A role with no `start` shows just "Present".
export type Timeline = {
  name: string;
  role: string;
  url?: string;
  mark: string;
  markColor: string;
  /** Path under /public; shown inside the circle instead of `mark` when set. */
  logo?: string;
  start?: string;
  end?: string;
};

export const experience: Timeline[] = [
  // TODO: add the month you started at Habuild as start: "YYYY-MM".
  { name: "Habuild", role: "Software Engineering Intern", url: "https://habuild.in", mark: "h.", markColor: "#4d4cdb", logo: "/logos/habuild-mark.png" },
];

export const education: Timeline[] = [
  { name: "IIIT Nagpur", role: "B.Tech in Computer Science & Engineering", url: "https://iiitn.ac.in", mark: "I", markColor: "#1f3b8f", logo: "/logos/iiitn.png", start: "2022", end: "2026" },
];

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatDate(value: string) {
  const [year, month] = value.split("-");
  return month ? `${monthNames[Number(month) - 1]} ${year}` : year;
}

export function formatRange(item: Timeline) {
  if (!item.start) return "Present";
  return `${formatDate(item.start)} - ${item.end ? formatDate(item.end) : "Present"}`;
}

// "1 yr 1 mo" when both ends have months, otherwise whole years ("4 yrs").
export function formatDuration(item: Timeline, today = new Date()) {
  if (!item.start) return "";
  const end = item.end ?? `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const [startYear, startMonth] = item.start.split("-").map(Number);
  const [endYear, endMonth] = end.split("-").map(Number);
  const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`;
  if (!startMonth || (item.end && !endMonth)) return plural(Math.max(1, endYear - startYear), "yr");
  const months = Math.max(1, (endYear - startYear) * 12 + (endMonth - startMonth) + 1);
  const years = Math.floor(months / 12), rest = months % 12;
  return [years && plural(years, "yr"), rest && `${rest} mo`].filter(Boolean).join(" ");
}

export const skills = [
  { id: "languages", label: "languages", tools: [{ name: "TypeScript", icon: "typescript" }, { name: "JavaScript", icon: "javascript" }] },
  { id: "frontend", label: "frontend & mobile", tools: [{ name: "React", icon: "react" }, { name: "Next.js", icon: "next" }, { name: "React Native", icon: "react" }] },
  { id: "backend", label: "backend", tools: [{ name: "Node.js", icon: "node" }] },
  { id: "data", label: "database & services", tools: [{ name: "PostgreSQL", icon: "postgres" }, { name: "Firebase", icon: "firebase" }] },
] as const;

export const reading = [
  { initials: "jv.", name: "Julia Evans", domain: "jvns.ca", url: "https://jvns.ca/", description: "Linux, networking, Git, and clear explanations of how computers work.", category: "SYSTEMS & FUNDAMENTALS", color: "violet" },
  { initials: "dl.", name: "Dan Luu", domain: "danluu.com", url: "https://danluu.com/", description: "Performance, engineering tradeoffs, and a closer look at the evidence.", category: "PERFORMANCE & ENGINEERING", color: "amber" },
  { initials: "mk.", name: "Martin Kleppmann", domain: "martin.kleppmann.com", url: "https://martin.kleppmann.com/", description: "Distributed systems, databases, and the ideas behind reliable software.", category: "DATABASES & DISTRIBUTED SYSTEMS", color: "green" },
];

export function composeContactDraft(name: string, email: string, message: string) {
  const sender = name.trim() || "a visitor to your portfolio";
  const body = `Hey Shubh,\n\n${message.trim()}\n\n— ${sender}${email.trim() ? `\nReply to: ${email.trim()}` : ""}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(`A hello from ${sender}`)}&body=${encodeURIComponent(body)}`;
}
