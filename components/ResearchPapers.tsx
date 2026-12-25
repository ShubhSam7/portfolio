"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Download } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { papers } from "@/lib/portfolio";

export function ResearchPapers() {
  const [openId, setOpenId] = useState<string | null>(null);

  return <div className="paper-list">{papers.map(paper => {
    const open = openId === paper.id;
    const pdf = `/papers/${paper.id}.pdf`;
    return <article className="paper" key={paper.id}>
      <h3><button className="paper-toggle" type="button" aria-expanded={open} aria-controls={`paper-${paper.id}`} onClick={() => setOpenId(open ? null : paper.id)}>
        <Image className="paper-cover" src={`/papers/${paper.id}-cover.webp`} alt="" width={160} height={207} unoptimized />
        <span className="paper-heading"><span className="paper-title">{paper.title}</span><span className="paper-meta">{paper.topic} · {paper.pages} pages</span></span>
        <span className="paper-action">{open ? "Close" : "Preview"} <ChevronDown size={16} aria-hidden="true" /></span>
      </button></h3>
      <div id={`paper-${paper.id}`} hidden={!open}>
        {open && <>
          {/* Page images instead of an embedded PDF: many phone browsers can't show a PDF inside a page. */}
          <div className="paper-pages" tabIndex={0} role="region" aria-label={`${paper.title}, page preview`}>
            {Array.from({ length: paper.pages }, (_, index) => <Image key={index} src={`/papers/${paper.id}-${index + 1}.webp`}
              alt={`Page ${index + 1} of ${paper.pages}`} width={1445} height={1870} loading={index ? "lazy" : "eager"} unoptimized />)}
          </div>
          <p className="paper-description">{paper.description}</p>
          <p className="paper-authors">By {paper.authors}</p>
          <div className="project-tags">{paper.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="more-links">
            <a href={pdf} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${paper.title} PDF in a new tab`}>Open PDF <ArrowUpRight size={14} /></a>
            <a href={pdf} download aria-label={`Download the ${paper.title} PDF`}>Download <Download size={14} /></a>
            {paper.code && <a href={paper.code} target="_blank" rel="noopener noreferrer" aria-label={`${paper.title} code on GitHub (opens in a new tab)`}><FaGithub size={14} /> Code</a>}
          </div>
        </>}
      </div>
    </article>;
  })}</div>;
}
