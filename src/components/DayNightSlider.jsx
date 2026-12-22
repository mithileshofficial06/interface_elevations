'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LABEL = 'absolute bottom-4 px-3 py-1.5 bg-black/75 font-heading font-semibold text-xs tracking-[0.1em] uppercase pointer-events-none';
const DRAG_PX = 6; // a finger must move this far sideways, so scrolling past does not move the line
const SIZES = '(min-width: 1200px) 568px, (min-width: 768px) 50vw, 100vw';

/* Two lined-up photos of one building. Dragging the handle uncovers more of the day or the night photo. */
export default function DayNightSlider({ day, night }) {
  const boxRef = useRef(null);
  const tweenRef = useRef(null);
  const dragRef = useRef(null);
  const [split, setSplit] = useState(50); // how much of the width shows the day photo, in percent

  // Sweeps once from day to half and half when it comes into view, to show that it moves
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const value = { split: 100 };
    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(value, {
        split: 50, duration: 1.8, ease: 'power2.inOut',
        onUpdate: () => setSplit(value.split),
        scrollTrigger: { trigger: boxRef.current, start: 'top 60%', once: true },
      });
    });
    return () => ctx.revert();
  }, []);

  const moveTo = (value) => {
    tweenRef.current?.kill();
    setSplit(Math.min(100, Math.max(0, value)));
  };
  const moveToPointer = (e) => {
    const box = boxRef.current.getBoundingClientRect();
    moveTo(((e.clientX - box.left) / box.width) * 100);
  };

  const startDrag = (e) => {
    const isMouse = e.pointerType === 'mouse';
    if (isMouse) e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { x: e.clientX, y: e.clientY, active: isMouse };
  };
  const drag = (e) => {
    const start = dragRef.current;
    if (!start) return;
    const sideways = Math.abs(e.clientX - start.x);
    if (!start.active && sideways > DRAG_PX && sideways > Math.abs(e.clientY - start.y)) start.active = true;
    if (start.active) moveToPointer(e);
  };
  const endDrag = () => { dragRef.current = null; };

  return (
    <div
      ref={boxRef}
      onPointerDown={startDrag}
      onPointerMove={drag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClick={moveToPointer}
      className="relative aspect-[5/6] overflow-hidden select-none cursor-ew-resize touch-pan-y border border-primary/30 focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-primary"
    >
      <Image src={day.image} alt={day.alt} fill sizes={SIZES} draggable={false} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
        <Image src={night.image} alt={night.alt} fill sizes={SIZES} draggable={false} className="object-cover" />
      </div>

      <span className={`${LABEL} left-4 text-white transition-opacity duration-200 ${split < 20 ? 'opacity-0' : ''}`}>Day</span>
      <span className={`${LABEL} right-4 text-primary transition-opacity duration-200 ${split > 80 ? 'opacity-0' : ''}`}>Night</span>

      <div className="absolute inset-y-0 w-[2px] -ml-px bg-primary pointer-events-none" style={{ left: `${split}%` }}>
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-primary text-black">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" className="w-6 h-6" aria-hidden="true">
            <polyline points="8 7 3 12 8 17" /><polyline points="16 7 21 12 16 17" />
          </svg>
        </span>
      </div>

      {/* For the keyboard and screen readers; mouse and touch are handled above */}
      <input
        type="range"
        min="0"
        max="100"
        step="5"
        value={Math.round(split)}
        onChange={(e) => moveTo(Number(e.target.value))}
        aria-label="Compare the showroom by day and at night"
        aria-valuetext={`${Math.round(split)}% day, ${100 - Math.round(split)}% night`}
        className="absolute bottom-0 left-0 w-full opacity-0 pointer-events-none"
      />
    </div>
  );
}
