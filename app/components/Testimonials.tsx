'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    initials: 'S.K.',
    name:     '[Patient Name]',
    location: '[City]',
    rating:   5,
    text:     '"[Replace with real patient testimonial. Describe your experience, the treatment you received, and how it improved your smile and confidence.]"',
  },
  {
    initials: 'M.T.',
    name:     '[Patient Name]',
    location: '[City]',
    rating:   5,
    text:     '"[Replace with real patient testimonial. Describe your experience with the dentist, the clinic environment, and the quality of care you received.]"',
  },
  {
    initials: 'A.R.',
    name:     '[Patient Name]',
    location: '[City]',
    rating:   5,
    text:     '"[Replace with real patient testimonial. Mention specific treatments, the team\'s professionalism, and how you feel about your results.]"',
  },
  {
    initials: 'J.L.',
    name:     '[Patient Name]',
    location: '[City]',
    rating:   5,
    text:     '"[Replace with real patient testimonial. Share how the clinic changed your perception of dental visits and improved your oral health.]"',
  },
  {
    initials: 'P.N.',
    name:     '[Patient Name]',
    location: '[City]',
    rating:   5,
    text:     '"[Replace with real patient testimonial. Talk about your treatment journey, the staff\'s approach, and the final outcome you are proud of.]"',
  },
];

const avatarColors = ['#0D2B55', '#077A7A', '#1A3A6B', '#0E9F9F', '#071828'];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setCurrent(clamped);
  };

  // Auto-advance
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % total);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [total]);

  // GSAP entrance
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonials-header > *', {
        opacity: 0, y: 30, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const Stars = ({ n }: { n: number }) => (
    <div className="stars">{'★'.repeat(n)}{'☆'.repeat(5 - n)}</div>
  );

  return (
    <section id="testimonials" ref={sectionRef} className="section-padding" style={{ background: 'var(--silver-light)', overflow: 'hidden' }}>
      <div className="container-xl">
        {/* Header */}
        <div className="testimonials-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-label">Patient Stories</div>
          <div className="ornament-divider"><span style={{ color: 'var(--teal)' }}>✦</span></div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 400, color: 'var(--navy)', lineHeight: 1.2 }}>
            What Our Patients Say
          </h2>
        </div>

        {/* Carousel */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          {/* Card */}
          <div
            key={current}
            style={{
              background: 'var(--white)',
              border: '1px solid var(--silver)',
              borderRadius: '4px',
              padding: '3rem',
              position: 'relative',
              animation: 'fadeUp 0.5s ease both',
            }}
          >
            {/* Quote mark */}
            <div style={{
              position: 'absolute', top: '1.5rem', right: '2rem',
              fontFamily: 'var(--font-heading)', fontSize: '8rem', lineHeight: 1,
              color: 'rgba(14,159,159,0.08)', userSelect: 'none', pointerEvents: 'none',
            }}>
              "
            </div>

            {/* Stars */}
            <Stars n={testimonials[current].rating} />

            {/* Text */}
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontStyle: 'italic', color: 'var(--navy)', lineHeight: 1.75, margin: '1.5rem 0 2rem', fontWeight: 400 }}>
              {testimonials[current].text}
            </p>

            {/* Author */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%',
                background: `linear-gradient(135deg, ${avatarColors[current]}, ${avatarColors[(current + 2) % 5]})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 500, color: 'var(--white)',
                flexShrink: 0,
              }}>
                {testimonials[current].initials}
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--navy)', fontSize: '0.95rem' }}>
                  {testimonials[current].name}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--teal)', letterSpacing: '0.08em' }}>
                  {testimonials[current].location}
                </div>
              </div>
              {/* Verified badge */}
              <div style={{ marginLeft: 'auto', background: 'rgba(14,159,159,0.08)', border: '1px solid rgba(14,159,159,0.2)', borderRadius: '1px', padding: '0.25rem 0.6rem', fontSize: '0.65rem', fontWeight: 600, color: 'var(--teal)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                ✓ Verified
              </div>
            </div>
          </div>

          {/* Nav Arrows */}
          <button
            onClick={() => goTo(current - 1)} aria-label="Previous"
            disabled={current === 0}
            style={{
              position: 'absolute', left: '-3.5rem', top: '50%', transform: 'translateY(-50%)',
              background: 'var(--white)', border: '1px solid var(--silver)', borderRadius: '50%',
              width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: current === 0 ? 'not-allowed' : 'pointer',
              opacity: current === 0 ? 0.4 : 1, transition: 'opacity 0.2s, box-shadow 0.2s',
              boxShadow: '0 2px 12px rgba(13,43,85,0.08)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <button
            onClick={() => goTo(current + 1)} aria-label="Next"
            disabled={current === total - 1}
            style={{
              position: 'absolute', right: '-3.5rem', top: '50%', transform: 'translateY(-50%)',
              background: 'var(--white)', border: '1px solid var(--silver)', borderRadius: '50%',
              width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: current === total - 1 ? 'not-allowed' : 'pointer',
              opacity: current === total - 1 ? 0.4 : 1, transition: 'opacity 0.2s',
              boxShadow: '0 2px 12px rgba(13,43,85,0.08)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '2rem' }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => { goTo(i); if (intervalRef.current) clearInterval(intervalRef.current); }}
              aria-label={`Go to testimonial ${i + 1}`}
              style={{
                width: i === current ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: i === current ? 'var(--teal)' : 'var(--silver)',
                border: 'none', cursor: 'pointer',
                transition: 'width 0.4s, background 0.3s',
              }}
            />
          ))}
        </div>

        {/* Summary Stats */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', marginTop: '4rem', flexWrap: 'wrap' }}>
          {[
            { val: '[X,XXX]+', label: 'Happy Patients' },
            { val: '[X.X]/5',  label: 'Average Rating' },
            { val: '[XXX]+',   label: 'Verified Reviews' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 400, color: 'var(--navy)', lineHeight: 1 }}>
                {stat.val}
              </div>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--teal)', marginTop: '0.5rem' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
