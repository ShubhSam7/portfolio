import { SiFirebase, SiJavascript, SiNextdotjs, SiNodedotjs, SiPostgresql, SiReact, SiTypescript } from "react-icons/si";
import { skills } from "@/lib/portfolio";

const icons = {
  typescript: SiTypescript,
  javascript: SiJavascript,
  react: SiReact,
  next: SiNextdotjs,
  node: SiNodedotjs,
  postgres: SiPostgresql,
  firebase: SiFirebase,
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
            const Icon = icons[tool.icon];
            return <li className="tech-badge" key={tool.name}>
              <span className={`tech-mark tech-mark-${tool.icon}`} aria-hidden="true"><Icon focusable="false" /></span>
              <span>{tool.name}</span>
            </li>;
          })}
        </ul>
      </div>)}
    </div>
  </section>;
}
