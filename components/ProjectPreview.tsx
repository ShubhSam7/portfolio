"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MousePointerClick, Pause, Play, X } from "lucide-react";
import type { Project } from "@/lib/portfolio";

type Props = { project: Project; featured?: boolean; live: boolean; onOpen: () => void; onClose: () => void };

export function ProjectPreview({ project, featured, live, onOpen, onClose }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const wasLive = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // Keep keyboard focus with the visitor when the clip and the live site swap places.
  useEffect(() => {
    if (live) closeButton.current?.focus({ preventScroll: true });
    else if (wasLive.current && document.activeElement === document.body) openButton.current?.focus({ preventScroll: true });
    wasLive.current = live;
  }, [live]);

  useEffect(() => {
    if (live) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const player = video.current;
    const stop = () => {
      if (reducedMotion.matches) player?.pause();
    };
    const onVisibilityChange = () => { if (document.hidden) player?.pause(); };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => !entry.isIntersecting)) player?.pause();
    });
    if (player) observer.observe(player);
    reducedMotion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [live]);

  function openLive() {
    setLoaded(false);
    setPlaying(false);
    onOpen();
  }

  function playPreview(automatic = false) {
    if (failed || (automatic && (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches))) return;
    // Browsers can decline autoplay; the explicit preview control remains available.
    void video.current?.play().catch(() => setPlaying(false));
  }

  return (
    <article className={`project-card ${featured ? "featured" : ""} ${live ? "is-live" : ""}`}>
      {live ? <div className="live-site">
        <div className="live-bar">
          <span className="live-address">{new URL(project.href).host}</span>
          <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} in a new tab`}>Open in new tab <ArrowUpRight size={14} /></a>
          <button ref={closeButton} type="button" onClick={onClose} aria-label={`Close the live ${project.title} site`}><X size={14} /> Close</button>
        </div>
        <div className="live-frame">
          {!loaded && <p role="status">Loading {project.title}…</p>}
          <iframe src={project.href} title={`${project.title}, live site`} onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" />
        </div>
        <p className="live-note">This is the real site. To sign in, open it in a new tab.</p>
      </div> : <div className="project-media" onMouseLeave={() => video.current?.pause()}>
        <button ref={openButton} className="project-video-link" type="button" onClick={openLive}
          aria-label={`Try ${project.title} live on this page`}
          onMouseEnter={() => playPreview(true)} onFocus={() => playPreview(true)} onBlur={() => video.current?.pause()}>
          <video ref={video} className="project-video" poster={project.poster} muted loop playsInline preload="none"
            aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}>
            <source src={project.video} type="video/mp4" />
          </video>
          <span className="project-visit">Try it live <MousePointerClick size={15} /></span>
        </button>
        {!failed && <button className="preview-control" type="button" aria-label={`${playing ? "Pause" : "Play"} ${project.title} preview`}
          aria-pressed={playing} onClick={() => playing ? video.current?.pause() : playPreview()}>
          {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? "Pause" : "Preview"}
        </button>}
      </div>}
      <a className="project-info" href={project.href} target="_blank" rel="noopener noreferrer">
        <div><h3>{project.title}</h3><p>{project.subtitle}</p></div>
        <span className="project-arrow"><ArrowUpRight size={19} /></span>
      </a>
      <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    </article>
  );
}
