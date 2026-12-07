"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, FileText, Mail, SquareArrowOutUpRight } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { contactEmail, resumeFile, education, experience, formatDuration, formatRange, heroMedia, projects, socialLinks, reading, type Timeline } from "@/lib/portfolio";
import { githubUser, type Contributions } from "@/lib/github";
import { ContributionGraph } from "@/components/ContributionGraph";
import { ProjectPreview } from "@/components/ProjectPreview";
import { MessageBox } from "@/components/MessageBox";
import { RockPaperScissors } from "@/components/RockPaperScissors";

const socialIcons = { linkedin: FaLinkedinIn, github: FaGithub, x: FaXTwitter, instagram: FaInstagram, email: Mail };
import { Skills } from "@/components/Skills";

function SectionHeading({ number, title, note }: { number: string; title: string; note: string }) {
  return <div className="section-heading"><h2><span className="section-number">{number} /</span>{title}</h2><span className="section-note">{note}</span></div>;
}

function TimelineRow({ item }: { item: Timeline }) {
  const duration = formatDuration(item);
  return <li className="timeline-row">
    <span className="timeline-mark" style={{ color: item.markColor }} aria-hidden="true">
      {item.logo ? <Image src={item.logo} alt="" width={96} height={96} unoptimized /> : item.mark}
    </span>
    <div className="timeline-main">
      <h3>{item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.name}<SquareArrowOutUpRight size={18} aria-label="(opens in a new tab)" /></a> : item.name}</h3>
      <p>{item.role}</p>
    </div>
    <div className="timeline-dates"><span>{formatRange(item)}</span>{duration && <small>{duration}</small>}</div>
  </li>;
}

export function Portfolio({ contributions }: { contributions: Contributions | null }) {
  const lenis = useLenis();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const emailFallback = useRef<HTMLInputElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  useEffect(() => {
    if (copyState === "error") { emailFallback.current?.focus(); emailFallback.current?.select(); }
  }, [copyState]);

  async function copyEmail() {
    if (copyTimer.current) clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyState("copied");
      copyTimer.current = setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      setCopyState("error"); emailFallback.current?.focus(); emailFallback.current?.select();
    }
  }

  return <>
    <RockPaperScissors />
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="shell">
      <main id="main" tabIndex={-1}>
        <section className="hero">
          <div className="hero-copy">
            <h1>Hi, I’m Shubh <span className="wave" role="img" aria-label="waving hand">👋</span></h1>
            <p>I get curious, build something, and keep tweaking it until it feels right. Right now, I’m doing that at <a href="#experience">Habuild</a>—and with the side projects below.</p>
            <nav className="hero-social" aria-label="Elsewhere">
              {socialLinks.map(link => {
                const Icon = socialIcons[link.id];
                const external = link.id !== "email";
                return <a key={link.id} className="social-icon" href={link.href} aria-label={external ? `${link.label} (opens in a new tab)` : link.label} title={link.label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Icon aria-hidden="true" /></a>;
              })}
              <a className="resume-button" href={resumeFile.href} download={resumeFile.name}><FileText size={17} aria-hidden="true" />Resume<Download size={14} aria-hidden="true" /></a>
            </nav>
          </div>
          <div className="hero-avatar">
            {heroMedia.type === "video" ? <video src={heroMedia.src} muted loop autoPlay playsInline aria-label={heroMedia.alt} /> : <Image src={heroMedia.src} alt={heroMedia.alt} width={260} height={260} priority unoptimized />}
          </div>
          {contributions && <ContributionGraph data={contributions} user={githubUser} />}
        </section>

        <section id="about" className="about-section">
          <SectionHeading number="01" title="A little about me" note="BEHIND THE TABS" />
          <div className="about-grid">
            <div className="about-copy"><p className="about-lead">I like the part where an idea<br />finally starts working.</p><p>I work across the frontend and backend at Habuild. Some days that means getting an interface to feel right. Other days, it’s figuring out why an API has other plans.</p><p>I’m learning more about system design, experimenting with AI, and collecting plenty of “oh, that’s how it works” moments along the way.</p></div>
            <figure className="workspace is-portrait"><Image src="/me.jpg" width={1200} height={1600} sizes="(max-width: 600px) 90vw, 360px" alt="Shubh smiling on a beach at sunset" unoptimized /><figcaption>THAT’S ME</figcaption></figure>
          </div>
        </section>

        <section id="work" className="work-section">
          <SectionHeading number="02" title="Things I’ve been making" note="A FEW SIDE QUESTS ↙" />
          <p className="section-intro">A few ideas that made it out of my notes app. Preview a little, then take a look around.</p>
          <div className="project-grid">{projects.map((project, index) => <ProjectPreview key={project.id} project={project} featured={index === 0} />)}</div>
        </section>

        <section id="experience" className="experience-section">
          <h2 className="timeline-title">Work Experience</h2>
          <ul className="timeline">{experience.map(item => <TimelineRow key={item.name} item={item} />)}</ul>
          <h2 className="timeline-title">Education</h2>
          <ul className="timeline">{education.map(item => <TimelineRow key={item.name} item={item} />)}</ul>
        </section>

        <Skills />

        <section id="blogs" className="blogs-section">
          <SectionHeading number="05" title="Good reads, saved for later" note="THE READING SHELF" />
          <p className="reading-intro">A few corners of the internet worth getting lost in.</p>
          <div className="reading-list">{reading.map(item => <a className="reading-link" href={item.url} key={item.name} target="_blank" rel="noopener noreferrer"><span className={`reading-monogram ${item.color}`}>{item.initials}</span><div className="reading-copy"><h3>{item.name}<span>{item.domain}</span></h3><p>{item.description}</p><span className="reading-category">{item.category}</span></div><ArrowUpRight size={20} /></a>)}</div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-intro"><span className="contact-eyebrow">NO PERFECT PITCH NEEDED</span><h2>Got a thought?<br /><em>Drop it here.</em></h2><p>A half-formed idea, something you’re stuck on, or just a hey. I’m all ears.</p>
            <div className="contact-actions"><a href={`mailto:${contactEmail}`} className="contact-email-link">Email me directly <ArrowUpRight size={15} /></a><a className="copy-button" href={resumeFile.href} download={resumeFile.name}>Download resume <Download size={14} /></a><button className="copy-button" type="button" onClick={copyEmail}>{copyState === "copied" ? "Copied!" : "Copy email"}{copyState === "copied" ? <Check size={14} /> : <Copy size={14} />}</button></div>
            {copyState === "error" && <div className="email-fallback"><label htmlFor="contact-email">Copy this email address:</label><input ref={emailFallback} id="contact-email" type="text" value={contactEmail} readOnly onFocus={event => event.currentTarget.select()} /></div>}
            <span className="copy-feedback" role="status">{copyState === "error" ? "Clipboard unavailable. Select the email address to copy it." : copyState === "copied" ? "Email copied to clipboard" : ""}</span>
          </div>
          <MessageBox />
        </section>
      </main>
      <footer className="footer"><p>© {new Date().getFullYear()} Shubh Samaiya <span>· Always a work in progress.</span></p><button type="button" aria-label="Back to top" onClick={() => lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}><ArrowUp size={17} /></button></footer>
    </div>
  </>;
}
