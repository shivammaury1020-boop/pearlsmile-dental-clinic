'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const doctors = [
  {
    initials:      'DR',
    name:          '[Dr. Full Name]',
    title:         '[Lead Dentist & Clinic Director]',
    speciality:    '[General & Cosmetic Dentistry]',
    credentials:   ['[BDS, Year]', '[MFDS RCS England]'],
    experience:    '[X]+ years',
    bio:           '[Brief professional bio — replace with real content. Describe the doctor\'s background, approach, and passion for patient care.]',
  },
  {
    initials:      'DR',
    name:          '[Dr. Full Name]',
    title:         '[Specialist Orthodontist]',
    speciality:    '[Orthodontics & Aligners]',
    credentials:   ['[BDS, Year]', '[MSc Orthodontics]'],
    experience:    '[X]+ years',
    bio:           '[Brief professional bio — replace with real content. Describe the doctor\'s background, approach, and passion for patient care.]',
  },
  {
    initials:      'DR',
    name:          '[Dr. Full Name]',
    title:         '[Implant & Restorative Specialist]',
    speciality:    '[Dental Implants & Restoration]',
    credentials:   ['[BDS, Year]', '[PGCert Implantology]'],
    experience:    '[X]+ years',
    bio:           '[Brief professional bio — replace with real content. Describe the doctor\'s background, approach, and passion for patient care.]',
  },
];

const accentColors = ['#0E9F9F', '#1A3A6B', '#077A7A'];
const bgColors     = ['linear-gradient(145deg, #0D2B55 0%, #1A3A6B 100%)',
                      'linear-gradient(145deg, #071828 0%, #0D2B55 100%)',
                      'linear-gradient(145deg, #077A7A 0%, #0E9F9F 100%)'];

export default function DentistProfiles() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.doctor-card', {
        opacity: 0, y: 60,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.doctors-grid',
          start: 'top 80%',
        },
      });
      gsap.from('.doctors-header > *', {
        opacity: 0, y: 30, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.doctors-header', start: 'top 85%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="doctors" ref={sectionRef} className="section-padding" style={{ background: 'var(--white)' }}>
      <div className="container-xl">
        {/* Header */}
        <div className="doctors-header" style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <div className="section-label">Meet the Team</div>
          <div className="ornament-divider"><span style={{ color: 'var(--teal)' }}>✦</span></div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: 400,
            color: 'var(--navy)',
            lineHeight: 1.2,
          }}>
            Our Expert Dentists
          </h2>
          <p style={{ maxWidth: '520px', margin: '1.25rem auto 0', color: 'var(--navy-light)', lineHeight: 1.7, fontSize: '1rem', opacity: 0.75 }}>
            Highly qualified, compassionate professionals dedicated to providing
            world-class dental care with a personal touch.
          </p>
        </div>

        {/* Grid */}
        <div className="doctors-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
        }}>
          {doctors.map((doc, i) => (
            <div key={i} className="doctor-card">
              {/* Photo area */}
              <div className="doctor-photo-wrap" style={{ background: bgColors[i] }}>
                <div className="doctor-initials">{doc.initials}</div>
                {/* Decorative circles */}
                <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }} />
                <div style={{ position: 'absolute', top: '-15px', left: '-15px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }} />
                {/* Accent bar */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${accentColors[i]}, transparent)` }} />
                {/* Experience badge */}
                <div style={{
                  position: 'absolute', top: '1.25rem', right: '1.25rem',
                  background: 'rgba(7,24,40,0.7)', backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  padding: '0.4rem 0.8rem', borderRadius: '2px',
                  fontSize: '0.72rem', fontWeight: 600, color: 'var(--teal-light)',
                  letterSpacing: '0.1em',
                }}>
                  {doc.experience}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 500, color: 'var(--navy)', marginBottom: '0.25rem' }}>
                  {doc.name}
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--teal)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                  {doc.speciality}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--navy-light)', marginBottom: '1rem', opacity: 0.75 }}>
                  {doc.title}
                </div>

                {/* Credentials */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                  {doc.credentials.map(cred => (
                    <span key={cred} style={{
                      fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em',
                      background: 'var(--silver-light)', color: 'var(--navy)',
                      padding: '0.2rem 0.6rem', borderRadius: '1px',
                      border: '1px solid var(--silver)',
                    }}>
                      {cred}
                    </span>
                  ))}
                </div>

                {/* Bio */}
                <p style={{ fontSize: '0.85rem', color: 'var(--navy-light)', lineHeight: 1.7, opacity: 0.75 }}>
                  {doc.bio}
                </p>

                {/* Book with doctor */}
                <button
                  onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    marginTop: '1.5rem',
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--teal)', fontSize: '0.8rem', fontWeight: 600,
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    transition: 'gap 0.2s',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.gap = '0.75rem'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.gap = '0.5rem'; }}
                >
                  Book a Consultation
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
