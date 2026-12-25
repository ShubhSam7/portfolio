export const contactEmail = "shubhsamaiya7@gmail.com";

// Replace the file in /public to update the resume everywhere it is linked.
export const resumeFile = { href: "/Shubh-Samaiya-Resume.pdf", name: "Shubh-Samaiya-Resume.pdf" };

// The round avatar beside the name in the hero.
export const heroMedia = {
  src: "/avatar.png",
  type: "image" as "image" | "video",
  alt: "Shubh's memoji giving a thumbs up",
  isDemo: false,
};

// The projects shown as cards, in display order; the first one is the wide card.
// Clips are recorded from the live sites by scripts/record-demo-previews.mjs. The ?v= tag makes browsers drop an old cached clip.
export const projects = [
  {
    id: "bolenglish",
    title: "BolEnglish",
    subtitle: "An AI tutor you talk to out loud. It keeps the conversation going, then explains your mistakes in Hinglish.",
    href: "https://bolenglish-snowy.vercel.app/",
    video: "/demo/bolenglish.mp4?v=1",
    poster: "/demo/bolenglish.jpg?v=1",
    tags: ["Voice AI", "WebRTC", "FastAPI", "Next.js"],
  },
  {
    id: "cipher",
    title: "Cipher",
    subtitle: "Campus conversations, without the follower counts.",
    href: "https://cipher-sooty.vercel.app/",
    video: "/demo/cipher.mp4?v=3",
    poster: "/demo/cipher.jpg?v=3",
    tags: ["Next.js", "PostgreSQL", "Redis"],
  },
  {
    id: "ai-travel-agent",
    title: "AI Travel Agent",
    subtitle: "Say where in India you want to go. It works out routes, stays and weather.",
    href: "https://tripplanner-sand-six.vercel.app/",
    video: "/demo/ai-travel-agent.mp4?v=1",
    poster: "/demo/ai-travel-agent.jpg?v=1",
    tags: ["LangGraph", "MCP", "FastAPI"],
  },
];

// Listed as text rows behind the "Show more projects" button. Leave out `href` when there is no live site.
export const moreProjects: { id: string; title: string; description: string; href?: string; code?: string; tags: string[] }[] = [
  {
    id: "leukemia-classification",
    title: "Leukemia Classification",
    description: "Spots leukemia in microscope images of single blood cells. Healthy cells were under-represented in the data, so a latent diffusion model draws extra ones, then EfficientNetV2 and a Vision Transformer classify each cell together.",
    code: "https://github.com/ShubhSam7/Leukemia-Classification",
    tags: ["PyTorch", "Latent diffusion", "Vision Transformer"],
  },
  {
    id: "second-brain",
    title: "Second Brain",
    description: "For all those “I know I saved this somewhere” moments. Save links and notes in one place, then find them by meaning instead of exact words, with AI summaries along the way.",
    href: "https://second-brain-frontend-rose.vercel.app/",
    code: "https://github.com/ShubhSam7/second-brain",
    tags: ["AI", "Embeddings", "TypeScript"],
  },
  {
    id: "visitor-management",
    title: "Visitor Management",
    description: "A simpler hello at the campus gate. Visitors get QR passes, entries are logged with photos, and professors approve meetings before anyone walks in.",
    href: "https://vms-tau-gray.vercel.app/",
    tags: ["React", "QR passes", "Campus tools"],
  },
];

export type Project = (typeof projects)[number];

export const linkedinUrl = "https://www.linkedin.com/in/shubh-samaiya-9a3aa527b/";

// The icon row under the hero intro, in display order.
export const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: linkedinUrl },
  { id: "github", label: "GitHub", href: "https://github.com/ShubhSam7" },
  { id: "x", label: "X (Twitter)", href: "https://x.com/shubhsam_" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/shubhs.7124/" },
  { id: "email", label: "Email", href: `mailto:${contactEmail}` },
] as const;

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
  { name: "Habuild", role: "Backend Developer Intern", url: "https://habuild.in", mark: "h.", markColor: "#4d4cdb", logo: "/logos/habuild-mark.png", start: "2026-06", end: "2026-12" },
];

export const education: Timeline[] = [
  { name: "IIIT Nagpur", role: "B.Tech in Computer Science & Engineering", url: "https://iiitn.ac.in", mark: "I", markColor: "#1f3b8f", logo: "/logos/iiitn.png", start: "2023", end: "2027" },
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

// Mirrors "Technical Skills" on the resume. `color` tints the icon; `light` overrides it on the light theme.
export type SkillTool = { name: string; icon?: string; color?: string; light?: string };
export type SkillGroup = { id: string; label: string; note?: string; tools: SkillTool[] };

export const skills: SkillGroup[] = [
  { id: "languages", label: "languages", tools: [
    { name: "TypeScript", icon: "typescript", color: "#3178c6" },
    { name: "JavaScript", icon: "javascript", color: "#f7df1e", light: "#c9a800" },
    { name: "Python", icon: "python", color: "#4b8bbe" },
    { name: "C/C++", icon: "cpp", color: "#659ad2", light: "#00599c" },
    { name: "Java", icon: "java", color: "#ed8b00" },
    { name: "SQL", icon: "sql", color: "#5e9bd3", light: "#336791" },
  ] },
  { id: "backend", label: "backend & web", tools: [
    { name: "Node.js", icon: "node", color: "#6eaf50" },
    { name: "Express.js", icon: "express" },
    { name: "FastAPI", icon: "fastapi", color: "#1fb8a6", light: "#009688" },
    { name: "Next.js", icon: "next" },
    { name: "React", icon: "react", color: "#61dafb", light: "#087fa3" },
    { name: "REST APIs", icon: "api", color: "#ff6c37" },
    { name: "WebSockets", icon: "socket" },
    { name: "Prisma ORM", icon: "prisma" },
    { name: "Zod", icon: "zod", color: "#3e67b1" },
    { name: "Tailwind CSS", icon: "tailwind", color: "#38bdf8", light: "#0e8fc7" },
  ] },
  { id: "data", label: "databases & cloud", tools: [
    { name: "PostgreSQL", icon: "postgres", color: "#5e9bd3", light: "#336791" },
    { name: "Apache Cassandra", icon: "cassandra", color: "#4fa8d8", light: "#1287b1" },
    { name: "MongoDB", icon: "mongo", color: "#47a248" },
    { name: "Redis", icon: "redis", color: "#ff4438" },
    { name: "AWS SQS", icon: "sqs", color: "#ff9900", light: "#d97f00" },
    { name: "Docker", icon: "docker", color: "#2496ed" },
    { name: "GitHub Actions", icon: "actions", color: "#2088ff" },
    { name: "Vercel", icon: "vercel" },
    { name: "Linux", icon: "linux", color: "#fcc624", light: "#b58b00" },
  ] },
  { id: "ml", label: "machine learning & AI", tools: [
    { name: "PyTorch", icon: "pytorch", color: "#ee4c2c" },
    { name: "TensorFlow", icon: "tensorflow", color: "#ff8f00" },
    { name: "Scikit-learn", icon: "sklearn", color: "#f7931e" },
    { name: "Transformers", icon: "huggingface", color: "#ffd21e", light: "#d4a800" },
    { name: "LangChain", icon: "langchain", color: "#3ecf8e", light: "#1c7c54" },
    { name: "LangGraph", icon: "langchain", color: "#3ecf8e", light: "#1c7c54" },
    { name: "LlamaIndex", icon: "llama", color: "#a78bfa", light: "#7c3aed" },
    { name: "MCP", icon: "mcp" },
    { name: "Pandas", icon: "pandas", color: "#a99cf0", light: "#150458" },
    { name: "NumPy", icon: "numpy", color: "#4dabcf", light: "#013243" },
  ] },
  { id: "concepts", label: "core concepts", note: "the fundamentals underneath", tools: [
    { name: "Data Structures & Algorithms" }, { name: "OOP" }, { name: "DBMS" }, { name: "Operating Systems" },
    { name: "Computer Networks" }, { name: "API Design" }, { name: "Distributed Systems" },
  ] },
];

// PDFs live in /public/papers, next to one image per page (<id>-1.webp, <id>-2.webp, ...) and a small <id>-cover.webp.
export const papers = [
  {
    id: "leukodiff",
    title: "Leukemia Detection Using LeukoDiff",
    topic: "Medical imaging",
    pages: 7,
    authors: "Snehal B. Shinde, Akhilendra Pratap Singh, Mohammad Danish Ahmad, Shubh Samaiya",
    description: "Labelled blood-cell images are scarce and uneven, which makes leukemia hard for a model to learn. We used a latent diffusion model to generate extra training images, then classified cells with EfficientNetV2-S and a Vision Transformer working together. It reached 95.78% accuracy and 98.17% recall on the public C-NMC dataset.",
    tags: ["Diffusion models", "Vision Transformer", "EfficientNetV2"],
  },
  {
    id: "precipitation-u-t-gan",
    title: "Precipitation Image Forecasting using U-T-GAN",
    topic: "Weather forecasting",
    pages: 6,
    authors: "Varsha Kushwah, Shreeyans Arora, Mohammad Danish Ahmad, Shubh Samaiya, Rituraj Negi",
    description: "Can a model draw the next rainfall maps for India from the last four? We combined an attention U-Net, a transformer and a GAN, and trained them on India Meteorological Department data. It’s an early baseline: heavy rain is rare in the data, so the amounts are still well off, and the paper digs into why.",
    tags: ["U-Net", "Transformer", "GAN"],
  },
];

export function composeContactDraft(name: string, email: string, message: string) {
  const sender = name.trim() || "a visitor to your portfolio";
  const body = `Hey Shubh,\n\n${message.trim()}\n\n— ${sender}${email.trim() ? `\nReply to: ${email.trim()}` : ""}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(`A hello from ${sender}`)}&body=${encodeURIComponent(body)}`;
}
