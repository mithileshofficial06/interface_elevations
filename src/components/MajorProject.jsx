'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_PHOTOS, DAY, NEELANKARAI_PHOTOS, NIGHT, PALLIKARANAI_PHOTOS } from '@/data/majorProject';
import DayNightSlider from './DayNightSlider';
import ProjectLightbox from './ProjectLightbox';

gsap.registerPlugin(ScrollTrigger);

function PhotoButton({ photo, onOpen, sizes, className }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      aria-label={`View photo: ${photo.title}`}
      className={`major-reveal group relative block overflow-hidden text-left border border-primary/20 ${className}`}
    >
      <Image src={photo.image} alt="" fill sizes={sizes} style={{ objectPosition: photo.position }} className="object-cover transition-transform duration-700 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/90 to-transparent" />
      <span className="absolute left-4 right-4 bottom-3 font-body text-xs md:text-sm text-white">{photo.caption}</span>
    </button>
  );
}

function Place({ name, children }) {
  return (
    <div className="border-l-[3px] border-primary pl-4">
      <h3 className="font-heading font-bold text-lg md:text-xl text-white">{name}</h3>
      <p className="mt-1 font-body text-sm md:text-base text-text-secondary">{children}</p>
    </div>
  );
}

export default function MajorProject() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const open = (photo) => setOpenIndex(ALL_PHOTOS.indexOf(photo));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.major-reveal').forEach((el) => {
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
    <section ref={sectionRef} id="major-project" className="relative py-20 md:py-28 overflow-hidden" style={{ backgroundColor: '#0B0B0B' }}>
      <div className="absolute top-0 left-0 right-0 z-10">
        <div className="section-divider" />
      </div>

      <div className="relative z-10 max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          <div className="md:order-2 flex flex-col">
            <div className="major-reveal">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-10 h-[2px] bg-primary" />
                <span className="text-primary font-heading font-bold text-sm md:text-base tracking-[0.25em] uppercase">Major Project</span>
              </div>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
                Thangamayil, <span className="text-primary whitespace-nowrap">Day and Night</span>
              </h2>
              <p className="mt-6 mb-8 font-body text-base md:text-lg text-text-secondary leading-relaxed">
                Two showroom fronts in Chennai. By day you see white leaf-pattern panels in a gold-coloured frame. After dark the panels glow, along with the roof edge, the logo and the name.
              </p>
              <Place name="Neelankarai, Chennai">Drag the line across the photo to go from day to night.</Place>
            </div>
            <div className="hidden md:grid flex-1 grid-cols-2 gap-4 mt-8 min-h-[240px]">
              {NEELANKARAI_PHOTOS.map((photo) => <PhotoButton key={photo.image} photo={photo} onOpen={open} sizes="280px" className="h-full" />)}
            </div>
          </div>
          <div className="major-reveal">
            <DayNightSlider day={DAY} night={NIGHT} />
          </div>
          <div className="md:hidden grid grid-cols-2 gap-4 -mt-4">
            {NEELANKARAI_PHOTOS.map((photo) => <PhotoButton key={photo.image} photo={photo} onOpen={open} sizes="50vw" className="h-[220px]" />)}
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          <div className="major-reveal">
            <Place name="Pallikaranai, Chennai">The lights switched on while the scaffolding is still up.</Place>
          </div>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {PALLIKARANAI_PHOTOS.map((photo, i) => (
              <PhotoButton
                key={photo.image}
                photo={photo}
                onOpen={open}
                sizes={i ? '(min-width: 768px) 280px, 50vw' : '(min-width: 768px) 568px, 100vw'}
                className={i ? 'h-[220px] md:h-[440px]' : 'col-span-2 h-[300px] md:h-[440px]'}
              />
            ))}
          </div>
          <a href="/services/facade-cladding" className="mt-8 inline-block font-heading font-semibold text-primary underline underline-offset-8 hover:text-primary-light">More about facade and cladding work</a>
        </div>
      </div>

      {openIndex !== null && (
        <ProjectLightbox projects={ALL_PHOTOS} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
