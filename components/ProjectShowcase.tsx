"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { ProjectPreview } from "@/components/ProjectPreview";
import { moreProjects, projects } from "@/lib/portfolio";

export function ProjectShowcase() {
  // Only one live site runs at a time, so the page stays light.
  const [liveId, setLiveId] = useState<string | null>(null);
  const [showMore, setShowMore] = useState(false);

  return <>
    <div className="project-grid">
      {projects.map((project, index) => <ProjectPreview key={project.id} project={project} featured={index === 0}
        live={liveId === project.id} onOpen={() => setLiveId(project.id)} onClose={() => setLiveId(null)} />)}
    </div>
    <button className="more-toggle" type="button" aria-expanded={showMore} aria-controls="more-projects" onClick={() => setShowMore(open => !open)}>
      {showMore ? "Show fewer projects" : "Show more projects"} <ChevronDown size={16} aria-hidden="true" />
    </button>
    <div id="more-projects" className="more-projects" hidden={!showMore}>
      <h3 className="more-title">More projects by me</h3>
      <ul>{moreProjects.map(project => <li key={project.id}>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
        <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="more-links">
          {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${project.title} website (opens in a new tab)`}>Open website <ArrowUpRight size={14} /></a>}
          {project.code && <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} code on GitHub (opens in a new tab)`}><FaGithub size={14} /> {project.href ? "Code" : "View on GitHub"}</a>}
        </div>
      </li>)}</ul>
    </div>
  </>;
}
