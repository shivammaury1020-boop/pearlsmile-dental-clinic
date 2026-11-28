'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ImageSequenceCanvas from './ImageSequenceCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
}

/* ─── Stat definitions (edit values here) ─────────────────── */
const STATS = [
  { target: 12,   suffix: '+', label: 'Years of Excellence' },
  { target: 5000, suffix: '+', label: 'Happy Patients' },
  { target: 8,    suffix: '',  label: 'Expert Dentists' },
  { target: 15,   suffix: '+', label: 'Awards Won' },
];

/* ─── Animated counter hook ───────────────────────────────── */
function useCounter(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;

    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [start, target, duration]);

  return count;
}

/* ─── Single stat card with its own counter ────────────────── */
function StatCard({
  target, suffix, label, start, delay,
}: {
  target: number; suffix: string; label: string; start: boolean; delay: number;
}) {
  // Stagger start by delay (ms)
  const [delayedStart, setDelayedStart] = useState(false);
  useEffect(() => {
    if (!start) return;
    const t = setTimeout(() => setDelayedStart(true), delay);
    return () => clearTimeout(t);
  }, [start, delay]);

  const count = useCounter(target, 1600, delayedStart);

  /* Format large numbers: 5000 → 5,000 */
  const display = target >= 1000
    ? count.toLocaleString()
    : count.toString();

  return (
    <div style={{ textAlign: 'center', minWidth: '110px' }}>
      {/* Number */}
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
        fontWeight: 300,
        color: 'var(--white)',
        lineHeight: 1,
        letterSpacing: '-0.01em',
      }}>
        {display}{suffix}
      </div>
      {/* Divider */}
      <div style={{
        width: '24px', height: '1px',
        background: 'var(--teal)',
        margin: '0.5rem auto',
        opacity: 0.7,
      }} />
      {/* Label */}
      <div style={{
        fontSize: '0.65rem',
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: 'var(--teal-light)',
        lineHeight: 1.4,
      }}>
        {label}
      </div>
    </div>
  );
}

/* ─── Main HeroSection ─────────────────────────────────────── */
export default function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef  = useRef<HTMLDivElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);
  const [progress, setProgress]       = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);

  /* GSAP hero entrance + scroll-driven canvas progress */
  useEffect(() => {
    if (!ready) return;

    const ctx = gsap.context(() => {
      // Text entrance animations
      gsap.from('.hero-label', { opacity: 0, y: 24, duration: 0.9,  delay: 0.3, ease: 'power3.out' });
      gsap.from('.hero-title', { opacity: 0, y: 44, duration: 1.1,  delay: 0.5, ease: 'power3.out' });
      gsap.from('.hero-sub',   { opacity: 0, y: 24, duration: 0.9,  delay: 0.9, ease: 'power3.out' });
      gsap.from('.hero-ctas',  { opacity: 0, y: 24, duration: 0.9,  delay: 1.1, ease: 'power3.out' });
      gsap.from('.hero-stats', { opacity: 0, y: 20, duration: 0.8,  delay: 1.4, ease: 'power3.out',
        onComplete: () => setStatsVisible(true),
      });
      gsap.from('.hero-scroll-hint', { opacity: 0, duration: 0.8, delay: 2.0 });

      // Canvas scroll progress
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: self => setProgress(self.progress),
      });

      // Gentle parallax on the text content block only
      gsap.to(contentRef.current, {
        y: 100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const handleBookClick  = () => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  const handleLearnClick = () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" ref={sectionRef} className="canvas-section" style={{ height: '220vh' }}>
      <div className="canvas-sticky">

        {/* ── Background canvas ── */}
        <ImageSequenceCanvas
          folder="/images/video1"
          frameCount={16}
          progress={progress}
          className="canvas-el"
        />

        {/* ── Gradient overlay ── */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(180deg, rgba(7,24,40,0.60) 0%, rgba(7,24,40,0.25) 35%, rgba(7,24,40,0.55) 70%, rgba(7,24,40,0.85) 100%)',
        }} />

        {/* ── Main content column ── */}
        <div
          ref={contentRef}
          style={{
            position: 'absolute', inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            /* Horizontal padding scales with viewport */
            padding: 'clamp(1rem, 4vw, 3rem)',
            /* Top padding clears navbar */
            paddingTop: 'clamp(5rem, 10vh, 7rem)',
            /* Bottom padding keeps content above stats strip */
            paddingBottom: 'clamp(10rem, 22vh, 14rem)',
            gap: 0,
            boxSizing: 'border-box',
          }}
        >
          {/* Label */}
          <div
            className="hero-label section-label"
            style={{ color: 'var(--teal-light)', marginBottom: 'clamp(0.75rem, 2vh, 1.25rem)' }}
          >
            ✦ &nbsp; Excellence in Dental Care &nbsp; ✦
          </div>

          {/* Headline */}
          <h1
            className="hero-title"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.6rem, 7vw, 6.5rem)',
              fontWeight: 300,
              color: 'var(--white)',
              lineHeight: 1.07,
              letterSpacing: '-0.02em',
              maxWidth: '860px',
              marginBottom: 'clamp(1rem, 2.5vh, 1.75rem)',
            }}
          >
            Your Perfect Smile<br />
            <em style={{ fontStyle: 'italic', color: 'var(--teal-light)' }}>Begins Here</em>
          </h1>

          {/* Sub-headline */}
          <p
            className="hero-sub"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)',
              color: 'rgba(255,255,255,0.72)',
              maxWidth: '520px',
              lineHeight: 1.75,
              marginBottom: 'clamp(1.5rem, 3.5vh, 2.5rem)',
            }}
          >
            World-class dental expertise combined with compassionate care —
            crafting beautiful, healthy smiles for every patient.
          </p>

          {/* CTA Buttons */}
          <div
            className="hero-ctas"
            style={{
              display: 'flex',
              gap: '0.875rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <button className="btn-primary" onClick={handleBookClick}>
              <span>Book Appointment</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn-outline" onClick={handleLearnClick}>
              <span>Explore Services</span>
            </button>
          </div>
        </div>

        {/* ── Stats strip (anchored to bottom, above scroll hint) ── */}
        <div
          className="hero-stats"
          style={{
            position: 'absolute',
            bottom: 'clamp(4rem, 8vh, 5.5rem)',
            left: 0, right: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'clamp(1.5rem, 4vw, 3.5rem)',
            padding: '0 clamp(1rem, 5vw, 3rem)',
          }}
        >
          {/* Vertical separator between stats (hidden on mobile wrap) */}
          {STATS.map((stat, i) => (
            <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: 'clamp(1.5rem, 4vw, 3.5rem)' }}>
              <StatCard
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
                start={statsVisible}
                delay={i * 150}
              />
              {i < STATS.length - 1 && (
                <div style={{
                  width: '1px',
                  height: '40px',
                  background: 'rgba(255,255,255,0.12)',
                  flexShrink: 0,
                }} className="stat-sep" />
              )}
            </div>
          ))}
        </div>

        {/* ── Scroll hint (bottom-most, below stats) ── */}
        <div
          className="hero-scroll-hint"
          style={{
            position: 'absolute',
            bottom: '0.75rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.35rem',
            color: 'rgba(255,255,255,0.35)',
            fontSize: '0.6rem',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            pointerEvents: 'none',
          }}
        >
          <span>Scroll</span>
          <div style={{
            width: '1px', height: '36px',
            background: 'linear-gradient(to bottom, rgba(14,159,159,0.75), transparent)',
            animation: 'scrollPulse 1.8s ease-in-out infinite',
          }} />
        </div>

        {/* ── Frame pip progress ── */}
        <div className="frame-progress">
          {Array.from({ length: 16 }, (_, i) => (
            <div key={i} className={`frame-pip ${Math.round(progress * 15) === i ? 'active' : ''}`} />
          ))}
        </div>
      </div>

      {/* ── Responsive overrides & scroll animation ── */}
      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50%       { opacity: 1;   transform: scaleY(1.15); }
        }

        /* Hide vertical separators when stats wrap to multiple rows */
        @media (max-width: 600px) {
          .stat-sep { display: none !important; }
        }

        /* On very small screens collapse the sub-headline line break */
        @media (max-width: 480px) {
          .hero-title { letter-spacing: -0.015em !important; }
        }
      `}</style>
    </section>
  );
}
