'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ImageSequenceCanvas from './ImageSequenceCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function SmileTransform() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const steps = [
    { frame: 1,  title: 'Your Journey Begins',      desc: 'A comprehensive consultation to understand your smile goals and design a personalised treatment plan.' },
    { frame: 5,  title: 'Digital Smile Preview',    desc: 'Using advanced imaging, we show you exactly how your new smile will look — before any procedure begins.' },
    { frame: 10, title: 'Expert Transformation',    desc: 'Our precision-focused dentists apply the finest techniques and materials to craft your perfect smile.' },
    { frame: 16, title: 'Radiant, Lasting Results', desc: 'Walk out with renewed confidence. We ensure long-lasting results with our comprehensive aftercare programme.' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
        onUpdate: self => setProgress(self.progress),
      });

      // Fade in text panels
      gsap.utils.toArray<Element>('.smile-step').forEach((el, i) => {
        gsap.from(el, {
          opacity: 0, x: -40,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `${i * 25}% center`,
            end: `${i * 25 + 15}% center`,
            scrub: 1,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const activeStep = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  return (
    <section ref={sectionRef} style={{ height: '400vh', position: 'relative', background: 'var(--navy-dark)' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', overflow: 'hidden' }}>
        {/* Left Panel */}
        <div style={{
          width: '45%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '4rem',
          background: 'linear-gradient(135deg, var(--navy-dark) 0%, var(--navy) 100%)',
          position: 'relative',
          zIndex: 2,
        }}>
          {/* Accent line */}
          <div style={{ width: '2px', height: '60px', background: 'var(--teal)', marginBottom: '2rem', borderRadius: '1px' }} />

          <div className="section-label" style={{ marginBottom: '1rem' }}>
            Smile Transformation
          </div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            fontWeight: 400,
            color: 'var(--white)',
            lineHeight: 1.2,
            marginBottom: '3rem',
          }}>
            Witness the<br />
            <em style={{ color: 'var(--teal-light)', fontStyle: 'italic' }}>Art of Dentistry</em>
          </h2>

          {/* Step list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {steps.map((step, i) => (
              <div
                key={i}
                className="smile-step"
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  opacity: activeStep === i ? 1 : 0.4,
                  transform: activeStep === i ? 'translateX(0)' : 'translateX(-8px)',
                  transition: 'opacity 0.5s, transform 0.5s',
                }}
              >
                <div style={{
                  flexShrink: 0,
                  width: '36px', height: '36px',
                  borderRadius: '50%',
                  border: `1.5px solid ${activeStep === i ? 'var(--teal)' : 'rgba(255,255,255,0.2)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1rem',
                  color: activeStep === i ? 'var(--teal)' : 'rgba(255,255,255,0.3)',
                  transition: 'border-color 0.5s, color 0.5s',
                }}>
                  {i + 1}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 500, color: 'var(--white)', marginBottom: '0.35rem' }}>
                    {step.title}
                  </div>
                  {activeStep === i && (
                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.65 }}>
                      {step.desc}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: '3rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
              <span>PROGRESS</span><span>{Math.round(progress * 100)}%</span>
            </div>
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', borderRadius: '1px', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${progress * 100}%`, background: 'linear-gradient(90deg, var(--teal), var(--teal-light))', borderRadius: '1px', boxShadow: '0 0 8px var(--teal)', transition: 'width 0.1s' }} />
            </div>
          </div>
        </div>

        {/* Right Panel – Canvas */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <ImageSequenceCanvas
            folder="/images/video2"
            frameCount={16}
            progress={progress}
            className="canvas-el"
          />
          <div className="overlay-gradient-bottom" />
          {/* Frame number overlay */}
          <div style={{
            position: 'absolute', top: '2rem', right: '2rem',
            fontFamily: 'var(--font-heading)', fontSize: '5rem', fontWeight: 300,
            color: 'rgba(255,255,255,0.08)', lineHeight: 1, userSelect: 'none',
          }}>
            {String(Math.round(progress * 15) + 1).padStart(2, '0')}
          </div>
        </div>
      </div>
    </section>
  );
}
