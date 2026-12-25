import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { Braces, Brain, Plug } from "lucide-react";
import {
  SiAmazonsqs, SiApachecassandra, SiCplusplus, SiDocker, SiExpress, SiFastapi, SiGithubactions, SiHuggingface, SiJavascript, SiLangchain, SiLinux,
  SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiNumpy, SiOpenjdk, SiPandas, SiPostgresql, SiPostman, SiPrisma, SiPython,
  SiPytorch, SiReact, SiRedis, SiScikitlearn, SiSocketdotio, SiTailwindcss, SiTensorflow, SiTypescript, SiVercel, SiZod,
} from "react-icons/si";
import { skills } from "@/lib/portfolio";

const icons: Record<string, IconType> = {
  typescript: SiTypescript, javascript: SiJavascript, python: SiPython, cpp: SiCplusplus, java: SiOpenjdk, sql: SiMysql,
  node: SiNodedotjs, express: SiExpress, fastapi: SiFastapi, next: SiNextdotjs, react: SiReact, api: SiPostman, socket: SiSocketdotio,
  prisma: SiPrisma, zod: SiZod, tailwind: SiTailwindcss, postgres: SiPostgresql, cassandra: SiApachecassandra,
  mongo: SiMongodb, redis: SiRedis, sqs: SiAmazonsqs, docker: SiDocker, actions: SiGithubactions, vercel: SiVercel, linux: SiLinux,
  pytorch: SiPytorch, tensorflow: SiTensorflow, sklearn: SiScikitlearn, huggingface: SiHuggingface,
  langchain: SiLangchain, llama: Brain as IconType, mcp: Plug as IconType, pandas: SiPandas, numpy: SiNumpy,
};

export function Skills() {
  return <section id="tools" className="skills-section" aria-labelledby="skills-heading">
    <div className="section-heading">
      <h2 id="skills-heading"><span className="section-number">04 /</span>Skills</h2>
      <span className="section-note">THE EVERYDAY TOOLBOX</span>
    </div>
    <div className="skills-grid">
      {skills.map(group => <div className={`skill-group skill-group-${group.id}`} key={group.id}>
        <h3>{group.label}</h3>
        <ul className="skill-tools" aria-label={group.label}>
          {group.tools.map(tool => {
            const Icon = tool.icon ? icons[tool.icon] ?? Braces : null;
            const style = { "--mark": tool.color, "--mark-light": tool.light ?? tool.color } as CSSProperties;
            return <li className={`tech-badge${Icon ? "" : " concept-badge"}`} key={tool.name}>
              {Icon && <span className={`tech-mark tech-mark-${tool.icon}`} style={style} aria-hidden="true"><Icon focusable="false" /></span>}
              <span>{tool.name}</span>
            </li>;
          })}
        </ul>
      </div>)}
    </div>
  </section>;
}
