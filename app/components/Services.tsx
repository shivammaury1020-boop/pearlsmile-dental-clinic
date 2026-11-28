'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <path d="M24 8C18 8 14 13 14 18c0 8 4 12 10 18 6-6 10-10 10-18 0-5-4-10-10-10z" stroke="#0E9F9F" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(14,159,159,0.08)"/>
        <circle cx="24" cy="20" r="4" stroke="#3DBDBD" strokeWidth="1.5" fill="rgba(14,159,159,0.1)"/>
      </svg>
    ),
    title:  'General Dentistry',
    desc:   'Comprehensive check-ups, cleanings, fillings, and preventive care to keep your smile healthy for life.',
    badge:  'Preventive',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="10" y="20" width="28" height="16" rx="8" stroke="#0E9F9F" strokeWidth="1.8" fill="rgba(14,159,159,0.08)"/>
        <path d="M18 20v-4a6 6 0 0 1 12 0v4" stroke="#3DBDBD" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="20" cy="28" r="2" fill="#0E9F9F"/>
        <circle cx="28" cy="28" r="2" fill="#0E9F9F"/>
      </svg>
    ),
    title:  'Cosmetic Dentistry',
    desc:   'Veneers, bonding, and smile makeovers — artistically crafted to give you a naturally beautiful smile.',
    badge:  'Aesthetic',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <path d="M12 36 L14 16 L24 10 L34 16 L36 36" stroke="#0E9F9F" strokeWidth="1.8" strokeLinejoin="round" fill="rgba(14,159,159,0.08)"/>
        <path d="M18 36 L18 24 L24 20 L30 24 L30 36" stroke="#3DBDBD" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title:  'Orthodontics',
    desc:   'Clear aligners and traditional braces to straighten teeth and achieve a perfectly aligned, confident smile.',
    badge:  'Alignment',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <circle cx="24" cy="28" r="12" stroke="#0E9F9F" strokeWidth="1.8" fill="rgba(14,159,159,0.08)"/>
        <line x1="24" y1="12" x2="24" y2="16" stroke="#3DBDBD" strokeWidth="2" strokeLinecap="round"/>
        <line x1="24" y1="40" x2="24" y2="44" stroke="#3DBDBD" strokeWidth="2" strokeLinecap="round"/>
        <line x1="10" y1="28" x2="14" y2="28" stroke="#3DBDBD" strokeWidth="2" strokeLinecap="round"/>
        <line x1="34" y1="28" x2="38" y2="28" stroke="#3DBDBD" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="28" r="4" fill="rgba(14,159,159,0.3)" stroke="#0E9F9F" strokeWidth="1"/>
      </svg>
    ),
    title:  'Dental Implants',
    desc:   'Permanent, natural-looking tooth replacements anchored with titanium — restoring function and aesthetics.',
    badge:  'Restorative',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <path d="M12 24 C12 16 36 16 36 24 C36 32 12 32 12 24Z" stroke="#0E9F9F" strokeWidth="1.8" fill="rgba(14,159,159,0.08)"/>
        <path d="M16 20 C16 14 32 14 32 20" stroke="#3DBDBD" strokeWidth="1.5" strokeLinecap="round"/>
        {[18, 22, 26, 30].map(x => (
          <rect key={x} x={x} y="21" width="2" height="6" rx="1" fill="rgba(14,159,159,0.6)"/>
        ))}
      </svg>
    ),
    title:  'Teeth Whitening',
    desc:   'Professional-grade whitening treatments that safely brighten your smile by several shades in one visit.',
    badge:  'Brightening',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <circle cx="24" cy="22" r="10" stroke="#0E9F9F" strokeWidth="1.8" fill="rgba(14,159,159,0.08)"/>
        <path d="M14 34 C14 38 34 38 34 34" stroke="#3DBDBD" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="20" cy="22" r="2" fill="#0E9F9F"/>
        <circle cx="28" cy="22" r="2" fill="#0E9F9F"/>
        <path d="M20 27 Q24 30 28 27" stroke="#0E9F9F" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      </svg>
    ),
    title:  'Paediatric Dentistry',
    desc:   'Gentle, fun, and caring dental experiences for children — building healthy habits from the very first tooth.',
    badge:  'Children',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        opacity: 0, y: 50,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
        },
      });
      gsap.from('.services-header > *', {
        opacity: 0, y: 30,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-header',
          start: 'top 85%',
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="section-padding" style={{ background: 'var(--silver-light)' }}>
      <div className="container-xl">
        {/* Header */}
        <div className="services-header" style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <div className="section-label">Our Expertise</div>
          <div className="ornament-divider"><span style={{ color: 'var(--teal)', fontSize: '1rem' }}>✦</span></div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: 400,
            color: 'var(--navy)',
            lineHeight: 1.2,
            marginTop: '0.5rem',
          }}>
            Comprehensive Dental Services
          </h2>
          <p style={{ maxWidth: '560px', margin: '1.25rem auto 0', color: 'var(--navy-light)', lineHeight: 1.7, fontSize: '1rem', opacity: 0.75 }}>
            From routine care to full smile transformations, our expert team provides
            the complete spectrum of modern dental treatments.
          </p>
        </div>

        {/* Grid */}
        <div className="services-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}>
          {services.map((svc) => (
            <div key={svc.title} className="card-premium service-card" style={{ cursor: 'default' }}>
              {/* Badge */}
              <div style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em',
                textTransform: 'uppercase', color: 'var(--teal)', background: 'rgba(14,159,159,0.08)',
                padding: '0.25rem 0.6rem', borderRadius: '1px', border: '1px solid rgba(14,159,159,0.2)',
              }}>
                {svc.badge}
              </div>

              {/* Icon */}
              <div style={{ marginBottom: '1.5rem' }}>{svc.icon}</div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.5rem',
                fontWeight: 500,
                color: 'var(--navy)',
                marginBottom: '0.75rem',
              }}>
                {svc.title}
              </h3>

              {/* Desc */}
              <p style={{ fontSize: '0.9rem', color: 'var(--navy-light)', lineHeight: 1.7, opacity: 0.8 }}>
                {svc.desc}
              </p>

              {/* Learn more */}
              <div style={{ marginTop: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--teal)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer' }}>
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
