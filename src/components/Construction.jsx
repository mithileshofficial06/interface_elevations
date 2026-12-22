'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BUILDINGS, STAGES, WORK_TYPES } from '@/data/construction';

gsap.registerPlugin(ScrollTrigger);

export default function Construction() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.build-reveal').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="construction" className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: '#121212' }}>
      <div className="absolute top-0 left-0 right-0 z-10">
        <div className="section-divider" />
      </div>

      <div className="relative z-10 max-w-container mx-auto px-6">
        {/* Heading and intro */}
        <div className="build-reveal grid grid-cols-1 md:grid-cols-12 gap-8 md:items-end mb-10">
          <div className="md:col-span-7">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-[2px] bg-primary" />
              <span className="text-primary font-heading font-bold text-sm md:text-base tracking-[0.25em] uppercase">Construction</span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
              Built from the <span className="text-primary">Ground Up</span>
            </h2>
            <div className="mt-6 h-[3px] w-24 bg-gradient-to-r from-primary to-primary-light" />
          </div>
          <p className="md:col-span-5 font-body text-base text-text-secondary leading-relaxed">
            We carry out all types of construction work. Our experience covers concrete roads, houses and industrial facilities.
          </p>
        </div>

        {/* Types of work */}
        <ul className="build-reveal grid grid-cols-1 sm:grid-cols-3 mb-10 border-y border-primary/25">
          {WORK_TYPES.map((type, i) => (
            <li
              key={type}
              className={`py-5 font-heading font-bold text-base md:text-lg text-white ${i ? 'border-t sm:border-t-0 sm:border-l border-primary/25 sm:pl-6' : ''}`}
            >
              {type}
            </li>
          ))}
        </ul>

        {/* Buildings */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16">
          {BUILDINGS.map((building) => (
            <figure
              key={building.title}
              className={`build-reveal group relative overflow-hidden h-[240px] md:h-[330px] ${building.wide ? 'md:col-span-7' : 'md:col-span-5'}`}
            >
              <Image
                src={building.image}
                alt={`${building.title}: ${building.detail}`}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <figcaption className="absolute left-5 right-5 bottom-4">
                <span className="block font-heading font-bold text-base md:text-lg text-white">{building.title}</span>
                <span className="block mt-1 font-body text-xs md:text-sm text-white/80">{building.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Stages of work, swipeable on phones */}
        <div className="build-reveal mb-6">
          <h3 className="font-heading font-bold text-xl md:text-2xl text-white">
            On Site, <span className="text-primary">Stage by Stage</span>
          </h3>
          <p className="mt-2 font-body text-sm text-text-secondary">Work in progress from different sites.</p>
        </div>
        <ol className="flex md:grid md:grid-cols-5 gap-4 overflow-x-auto md:overflow-visible snap-x scroll-px-6 -mx-6 px-6 md:mx-0 md:px-0 pb-2">
          {STAGES.map((stage, i) => (
            <li key={stage.title} className="build-reveal flex-shrink-0 w-[62vw] sm:w-[40vw] md:w-auto snap-start">
              <div className="relative h-[240px] overflow-hidden border-t-[3px] border-primary">
                <Image src={stage.image} alt={`${stage.title}: ${stage.detail}`} fill sizes="(min-width: 768px) 20vw, 62vw" className="object-cover" />
              </div>
              <p className="mt-3 font-heading font-semibold text-sm text-white">
                <span className="text-primary mr-2">{i + 1}</span>{stage.title}
              </p>
              <p className="mt-1 font-body text-xs text-text-secondary leading-relaxed">{stage.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
