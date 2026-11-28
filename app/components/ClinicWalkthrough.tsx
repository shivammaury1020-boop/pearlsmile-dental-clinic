'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ImageSequenceCanvas from './ImageSequenceCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function ClinicWalkthrough() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const overlays = [
    { from: 0,    to: 0.25, text: 'Welcome to PearlSmile Dental',       sub: 'State-of-the-art facilities designed for your comfort.' },
    { from: 0.25, to: 0.50, text: 'Our Modern Treatment Suites',         sub: 'Equipped with the latest dental technology for precise care.' },
    { from: 0.50, to: 0.75, text: 'Advanced Diagnostic Technology',      sub: 'Digital X-rays and 3D imaging for accurate diagnoses.' },
    { from: 0.75, to: 1.00, text: 'A Calm, Welcoming Environment',       sub: 'Every detail designed to put you at ease.' },
  ];

  const activeOverlay = overlays.findIndex(o => progress >= o.from && progress < o.to);
  const current = overlays[activeOverlay >= 0 ? activeOverlay : overlays.length - 1];

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
        onUpdate: self => setProgress(self.progress),
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ height: '400vh', position: 'relative', background: 'var(--navy-dark)' }}>
      {/* Top connector label */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        textAlign: 'center', paddingTop: '6rem', zIndex: 1,
      }}>
        {/* This is behind the sticky, just sets up space */}
      </div>

      <div className="canvas-sticky">
        <ImageSequenceCanvas
          folder="/images/video3"
          frameCount={16}
          progress={progress}
          className="canvas-el"
        />

        {/* Top gradient */}
        <div className="overlay-gradient-top" />
        {/* Bottom gradient */}
        <div className="overlay-gradient-bottom" />

        {/* Section label top */}
        <div style={{
          position: 'absolute', top: '6rem', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center',
        }}>
          <div className="section-label" style={{ color: 'var(--teal-light)' }}>Clinic Tour</div>
        </div>

        {/* Dynamic text overlay – bottom */}
        <div style={{
          position: 'absolute',
          bottom: '8rem', left: '50%', transform: 'translateX(-50%)',
          textAlign: 'center', width: '100%', maxWidth: '700px',
          padding: '0 2rem',
          transition: 'opacity 0.4s',
        }}>
          <h2 key={current?.text} style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
            fontWeight: 400,
            color: 'var(--white)',
            lineHeight: 1.2,
            marginBottom: '0.75rem',
            animation: 'fadeUp 0.6s ease both',
          }}>
            {current?.text}
          </h2>
          <p style={{
            fontSize: '1rem',
            color: 'rgba(255,255,255,0.65)',
            lineHeight: 1.6,
            animation: 'fadeUp 0.6s 0.1s ease both',
          }}>
            {current?.sub}
          </p>
        </div>

        {/* Segment dots */}
        <div style={{
          position: 'absolute', bottom: '4rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: '0.75rem',
        }}>
          {overlays.map((_, i) => {
            const active = activeOverlay === i || (activeOverlay < 0 && i === overlays.length - 1);
            return (
              <div key={i} style={{
                width: active ? '28px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: active ? 'var(--teal)' : 'rgba(255,255,255,0.25)',
                transition: 'width 0.4s, background 0.4s',
              }} />
            );
          })}
        </div>

        {/* Scroll progress fill */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0,
          height: '2px',
          width: `${progress * 100}%`,
          background: 'linear-gradient(90deg, var(--teal), var(--teal-light))',
          transition: 'width 0.1s',
          boxShadow: '0 0 10px var(--teal)',
        }} />
      </div>
    </section>
  );
}
