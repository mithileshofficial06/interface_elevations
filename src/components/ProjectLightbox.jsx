'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const SWIPE_PX = 50;

const NavButton = ({ label, onClick, points, className }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`absolute z-10 w-12 h-12 flex items-center justify-center text-white bg-black/60 border border-primary/50 hover:bg-primary hover:text-black transition-colors duration-200 ${className}`}
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
      {points.map((p) => <polyline key={p} points={p} />)}
    </svg>
  </button>
);

/* Full-size photo viewer. The native dialog handles Escape, focus and the backdrop. */
export default function ProjectLightbox({ projects, index, onChange, onClose }) {
  const dialogRef = useRef(null);
  const touchX = useRef(null);
  const project = projects[index];

  const step = (by) => onChange((index + by + projects.length) % projects.length);
  const close = () => dialogRef.current.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    const overflow = document.body.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = overflow; };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const handleTouchEnd = (e) => {
    if (touchX.current === null) return;
    const moved = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(moved) > SWIPE_PX) step(moved < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={handleTouchEnd}
      aria-label={project.title}
      className="project-lightbox fixed inset-0 w-screen h-[100dvh] max-w-none max-h-none m-0 p-0 bg-black/95 text-white"
    >
      <div className="flex flex-col h-full">
        <div className="relative flex-1 min-h-0" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <p className="absolute inset-0 flex items-center justify-center font-body text-sm text-text-secondary pointer-events-none">Loading photo</p>
          <Image key={project.image} src={encodePath(project.image)} alt={project.title} fill sizes="100vw" className="object-contain p-2 md:p-8 pointer-events-none" />
          <NavButton label="Close photo" onClick={close} points={['18 6 6 18', '6 6 18 18']} className="top-3 right-3" />
          <NavButton label="Previous photo" onClick={() => step(-1)} points={['15 18 9 12 15 6']} className="left-3 top-1/2 -translate-y-1/2" />
          <NavButton label="Next photo" onClick={() => step(1)} points={['9 18 15 12 9 6']} className="right-3 top-1/2 -translate-y-1/2" />
        </div>
        <div className="flex items-end justify-between gap-6 px-5 py-4 md:px-8 border-t border-primary/30 bg-[#0B0B0B]">
          <div aria-live="polite">
            <p className="font-heading font-bold text-base md:text-xl">{project.title}</p>
            {project.location && <p className="mt-1 font-body text-sm text-text-secondary">{project.location}</p>}
          </div>
          <p className="flex-shrink-0 font-body text-sm text-text-secondary">{index + 1} / {projects.length}</p>
        </div>
      </div>
    </dialog>
  );
}

export function encodePath(path) {
  return path.split('/').map(encodeURIComponent).join('/');
}
