'use client';

import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SacredAnchorScene } from '@/components/sacred-anchor-scene';
import { SpinningGlobe } from '@/components/spinning-globe';

gsap.registerPlugin(ScrollTrigger);

const leadership = [
  { role: 'Senior Minister', name: 'Haramain Official (HO)' },
  { role: 'Prime Minister', name: 'Abdurrehman' },
  { role: 'Deputy Prime Minister', name: 'Farhan' },
  { role: 'Minister of Interior', name: 'Ibrahim' }
];

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [scrollDepth, setScrollDepth] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      smoothWheel: true,
      wheelMultiplier: 0.82,
      duration: 1.25,
      touchMultiplier: 0.9
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    lenis.on('scroll', ({ progress }: { progress: number }) => {
      setScrollDepth(progress);
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el, index) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            delay: index * 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              scrub: 0.5
            }
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMove = (event: MouseEvent) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.25,
        ease: 'power3.out'
      });
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <main ref={rootRef} className="film-grain relative min-h-screen overflow-hidden bg-nightBlack">
      <div ref={cursorRef} className="liquid-cursor" />

      <section className="relative grid min-h-screen grid-cols-1 items-end px-6 pb-10 pt-28 md:px-12 lg:grid-cols-2 lg:gap-16 lg:pb-20">
        <div data-parallax className="z-10 space-y-8">
          <p className="admin-caption text-metallicGold/80">Haramain Central · Central Jurisdiction · Makkah Al-Mukarramah</p>
          <h1 className="hero-title max-w-3xl text-[clamp(4rem,13vw,11rem)] text-white">
            Jurisdiction
            <span className="-mt-5 block text-metallicGold/90">Portal</span>
          </h1>
          <p className="max-w-xl text-sm uppercase tracking-[0.3em] text-white/55">
            Location · 21.4225° N · 39.8262° E · Administrative Continuity Interface
          </p>
        </div>

        <div data-parallax className="h-[50vh] min-h-[360px] rounded-3xl border border-metallicGold/25 bg-nightBlack/60 shadow-glow backdrop-blur-xs lg:h-[72vh]">
          <SacredAnchorScene scrollDepth={scrollDepth} />
        </div>
      </section>

      <section className="relative z-10 px-6 pb-20 md:px-12">
        <div className="grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-5 lg:grid-cols-12">
          <article data-parallax className="col-span-1 rounded-3xl border border-emerald-700/50 bg-gradient-to-b from-emeraldDeep/85 to-nightBlack/90 p-7 lg:col-span-4">
            <p className="admin-caption text-metallicGold/70">Sanctuary</p>
            <h2 className="mt-3 text-3xl italic tracking-tight text-white">Live Stream Interface</h2>
            <div className="mt-8 rounded-2xl border border-white/15 bg-black/50 p-4">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-white/60">Central Feed / Masjid Axis</span>
                <span className="rounded-full border border-emerald-400/60 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-300 shadow-emerald">Active</span>
              </div>
              <div className="aspect-video rounded-xl border border-emerald-300/20 bg-[radial-gradient(circle_at_45%_20%,rgba(0,168,107,0.33),rgba(1,5,4,0.9)_75%)]" />
            </div>
          </article>

          <article data-parallax className="col-span-1 rounded-3xl border border-metallicGold/25 bg-white/[0.04] p-7 backdrop-blur-sm lg:col-span-5">
            <p className="admin-caption text-metallicGold/70">The Shura Council</p>
            <ul className="mt-8 space-y-4">
              {leadership.map((member) => (
                <li key={member.role} className="group rounded-xl border border-white/10 px-4 py-3 transition duration-500 hover:border-metallicGold/70 hover:bg-metallicGold/5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/45">{member.role}</p>
                  <p className="mt-1 text-xl italic text-white transition-colors duration-300 group-hover:text-metallicGold">{member.name}</p>
                </li>
              ))}
            </ul>
          </article>

          <article data-parallax className="col-span-1 rounded-3xl border border-white/15 bg-black/45 p-7 lg:col-span-3">
            <p className="admin-caption text-metallicGold/70">Real-time Makkah</p>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-white/60">21.4225° N / 39.8262° E</p>
            <div className="mt-5 h-52 overflow-hidden rounded-2xl border border-metallicGold/25">
              <SpinningGlobe />
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
