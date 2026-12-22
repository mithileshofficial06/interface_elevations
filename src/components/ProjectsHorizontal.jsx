'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PROJECTS, { CATEGORIES } from '@/data/projects';
import { BUILDINGS, CONSTRUCTION_PROJECTS } from '@/data/construction';
import ProjectLightbox, { encodePath } from './ProjectLightbox';

gsap.registerPlugin(ScrollTrigger);

const GALLERY = [
  ...PROJECTS,
  ...BUILDINGS.map(({ image, title }) => ({ image, title, category: 'CONSTRUCTION' })),
  ...CONSTRUCTION_PROJECTS,
];

const ROW_SIZE = Math.ceil(PROJECTS.length / 3);
const ROWS = [
  { projects: PROJECTS.slice(0, ROW_SIZE), direction: 'left', speed: 45 },
  { projects: PROJECTS.slice(ROW_SIZE, ROW_SIZE * 2), direction: 'right', speed: 50 },
  { projects: PROJECTS.slice(ROW_SIZE * 2), direction: 'left', speed: 42 },
  { projects: CONSTRUCTION_PROJECTS, direction: 'right', speed: 65 },
];

/* ─── Single Project Card (#15 hover) ─── */
function ProjectCard({ project, onOpen, near, wide = false, copy = false }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      tabIndex={copy ? -1 : undefined}
      aria-label={`View photo: ${project.title}`}
      className={`project-card group relative block h-[220px] overflow-hidden rounded-lg text-left ${wide ? 'w-full' : 'w-[320px] flex-shrink-0'}`}
      style={{ border: '1px solid rgba(244,161,3,0.15)' }}
    >
      <Image
        src={encodePath(project.image)}
        alt=""
        fill
        sizes={wide ? '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw' : '(max-width: 767px) 213px, 320px'}
        quality={65}
        loading={near ? 'eager' : 'lazy'}
        className="project-image object-cover"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Hover and focus: enlarge hint */}
      <span className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9 text-primary" aria-hidden="true">
          <polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" /><line x1="21" y1="3" x2="14" y2="10" /><line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      </span>

      {/* Category tag (#15 pulse) */}
      <span
        className="project-tag absolute top-3 right-3 z-10 px-2.5 py-1 font-heading font-semibold text-[10px] tracking-[0.15em] uppercase rounded-sm"
        style={{ background: 'rgba(244,161,3,0.9)', color: '#0B0B0B' }}
      >
        {project.category}
      </span>

      <span className="absolute bottom-0 left-0 right-0 p-3 z-10">
        <span className="block font-heading font-bold text-sm text-white leading-tight truncate">{project.title}</span>
        {project.location && <span className="block font-body text-[11px] text-text-secondary mt-0.5 truncate">{project.location}</span>}
      </span>
    </button>
  );
}

/* ─── Scrolling Row ─── */
function ScrollRow({ projects, direction, speed, paused, near, onOpen }) {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    // With reduced motion the row stays still and can be scrolled by hand
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const track = trackRef.current;
    const GAP = 16; // gap-4
    const totalWidth = (track.scrollWidth + GAP) / 2; // the cards are listed twice for a seamless loop
    const tween = gsap.to(track, {
      x: direction === 'left' ? -totalWidth : totalWidth,
      ease: 'none',
      repeat: -1,
      duration: speed,
      modifiers: {
        x: gsap.utils.unitize((x) => {
          const val = parseFloat(x) % totalWidth;
          return direction === 'left' ? val : val - totalWidth;
        }),
      },
    });
    tweenRef.current = tween;
    return () => { tween.kill(); };
  }, [direction, speed]);

  useEffect(() => {
    if (tweenRef.current) gsap.to(tweenRef.current, { timeScale: paused || held ? 0 : 1, duration: 0.4, overwrite: true });
  }, [paused, held]);

  return (
    <div
      className="overflow-hidden motion-reduce:overflow-x-auto w-full"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true); }}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => { setHeld(false); e.currentTarget.scrollLeft = 0; }}
    >
      <div ref={trackRef} className="flex gap-4 w-max">
        {projects.map((project) => <ProjectCard key={project.image} project={project} onOpen={onOpen} near={near} />)}
        <div className="flex gap-4 motion-reduce:hidden" aria-hidden="true">
          {projects.map((project) => <ProjectCard key={project.image} project={project} onOpen={onOpen} near={near} copy />)}
        </div>
      </div>
    </div>
  );
}

/* ─── Main Section ─── */
export default function Projects() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const gridBgRef = useRef(null);
  const labelRef = useRef(null);
  const [filter, setFilter] = useState('ALL');
  const [paused, setPaused] = useState(false);
  const [near, setNear] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const showAll = filter === 'ALL';
  const shown = showAll ? GALLERY : GALLERY.filter((project) => project.category === filter);
  const openProject = (project) => setOpenIndex(shown.findIndex((p) => p.image === project.image));

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading (#3) — y:60, duration:1s
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true } }
      );

      // Section label (#3) — letter-spacing
      if (labelRef.current) {
        gsap.fromTo(labelRef.current,
          { opacity: 0, letterSpacing: '8px' },
          { opacity: 1, letterSpacing: '0.25em', duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true } }
        );
      }

      if (gridBgRef.current) {
        gsap.to(gridBgRef.current, { yPercent: -15, ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Load the photos shortly before the section is reached. All at once, because the moving rows
  // would otherwise slide cards into view before the browser had started loading them.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, { rootMargin: '1200px 0px' });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // The section changes height, so the animations further down need new positions
  useEffect(() => { ScrollTrigger.refresh(); }, [filter]);

  return (
    <section ref={sectionRef} id="projects" className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: '#0B0B0B' }}>
      <div ref={gridBgRef} className="absolute inset-0 industrial-grid will-change-transform" aria-hidden="true" />
      <div className="vignette" />
      {/* Section divider (#29) */}
      <div className="absolute top-0 left-0 right-0 z-10">
        <div className="section-divider" />
      </div>

      <div className="relative z-10 max-w-container mx-auto px-6">
        {/* Heading */}
        <div ref={headingRef} className="mb-12" style={{ opacity: 0 }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-[2px] bg-primary" />
            <span ref={labelRef} className="text-primary font-heading font-bold text-sm md:text-base tracking-[0.25em] uppercase" style={{ opacity: 0 }}>Our Projects</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
            Crafted with <span className="text-primary">Precision</span>
          </h2>
          <div className="mt-4 h-[3px] w-24 bg-gradient-to-r from-primary to-primary-light origin-left" />
        </div>
      </div>

      <div className="relative z-10 max-w-container mx-auto px-6 mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={`min-h-[44px] px-4 font-heading font-semibold text-xs tracking-[0.1em] uppercase border transition-colors duration-200 ${filter === category ? 'bg-primary border-primary text-black' : 'border-primary/30 text-white hover:border-primary hover:text-primary'}`}
          >
            {category}
          </button>
        ))}
        {showAll && (
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="motion-reduce:hidden min-h-[44px] px-4 ml-auto font-body text-sm text-text-secondary underline underline-offset-4 hover:text-primary transition-colors duration-200"
          >
            {paused ? 'Resume movement' : 'Pause movement'}
          </button>
        )}
      </div>

      {showAll ? (
        <div className="relative z-10 flex flex-col gap-5">
          {ROWS.map((row, i) => <ScrollRow key={i} {...row} near={near} paused={paused || openIndex !== null} onOpen={openProject} />)}
        </div>
      ) : (
        <div className="relative z-10 max-w-container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shown.map((project) => <ProjectCard key={project.image} project={project} onOpen={openProject} near={near} wide />)}
        </div>
      )}

      {openIndex !== null && (
        <ProjectLightbox projects={shown} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
