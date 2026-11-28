'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function LocationContact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loc-info > *', {
        opacity: 0, y: 30, duration: 0.8, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });
      gsap.from('.loc-map', {
        opacity: 0, scale: 0.97, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const hours = [
    { day: 'Monday – Friday', time: '8:30 am – 6:00 pm' },
    { day: 'Saturday',        time: '9:00 am – 2:00 pm' },
    { day: 'Sunday',          time: 'Closed' },
    { day: 'Public Holidays', time: 'Closed' },
  ];

  return (
    <section id="contact" ref={sectionRef} className="section-padding" style={{ background: 'var(--white)' }}>
      <div className="container-xl">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
          <div className="section-label">Find Us</div>
          <div className="ornament-divider"><span style={{ color: 'var(--teal)' }}>✦</span></div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', fontWeight: 400, color: 'var(--navy)', lineHeight: 1.2 }}>
            Location & Contact
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          {/* Info Column */}
          <div className="loc-info">
            {/* Address */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--navy)', marginBottom: '1rem', fontWeight: 500 }}>
                Our Clinic
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { icon: '📍', label: 'Address',  val: '[Full Street Address]\n[City, Postcode]\n[Country]' },
                  { icon: '📞', label: 'Phone',    val: '[+XX XXXX XXXXXX]' },
                  { icon: '✉️', label: 'Email',    val: '[contact@pearlsmile.com]' },
                  { icon: '🌐', label: 'Website',  val: '[www.pearlsmiledental.com]' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{
                      flexShrink: 0, width: '40px', height: '40px', borderRadius: '2px',
                      background: 'rgba(14,159,159,0.08)', border: '1px solid rgba(14,159,159,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem',
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--teal)', marginBottom: '0.2rem' }}>
                        {item.label}
                      </div>
                      <div style={{ color: 'var(--navy-light)', fontSize: '0.9rem', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                        {item.val}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: 'var(--navy)', marginBottom: '1rem', fontWeight: 500 }}>
                Opening Hours
              </h3>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <tbody>
                  {hours.map(h => (
                    <tr key={h.day} style={{ borderBottom: '1px solid var(--silver-light)' }}>
                      <td style={{ padding: '0.65rem 0', fontSize: '0.875rem', color: 'var(--navy)', fontWeight: 500 }}>{h.day}</td>
                      <td style={{ padding: '0.65rem 0', fontSize: '0.875rem', color: h.time === 'Closed' ? '#E05252' : 'var(--teal)', textAlign: 'right', fontWeight: h.time === 'Closed' ? 600 : 400 }}>
                        {h.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Emergency note */}
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                background: 'rgba(14,159,159,0.06)',
                border: '1px solid rgba(14,159,159,0.2)',
                borderRadius: '2px',
                fontSize: '0.82rem',
                color: 'var(--navy)',
                lineHeight: 1.6,
              }}>
                <span style={{ color: 'var(--teal)', fontWeight: 600 }}>Dental Emergency? </span>
                Call us on <strong>[+XX XXXX XXXXXX]</strong> and we will do our best to see you on the same day.
              </div>
            </div>
          </div>

          {/* Map Column */}
          <div className="loc-map">
            {/* Map placeholder — replace src with real Google Maps embed URL */}
            <div className="map-container" style={{ borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--silver)', position: 'relative' }}>
              {/* Placeholder visual */}
              <div style={{
                width: '100%', height: '100%',
                background: 'linear-gradient(145deg, var(--navy) 0%, var(--navy-light) 100%)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: '1rem', textAlign: 'center', padding: '2rem',
              }}>
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="22" r="10" stroke="#0E9F9F" strokeWidth="1.8" fill="rgba(14,159,159,0.1)"/>
                  <path d="M24 10 C16 10 10 16 10 22 C10 32 24 42 24 42 C24 42 38 32 38 22 C38 16 32 10 24 10Z" stroke="rgba(14,159,159,0.4)" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
                  <circle cx="24" cy="22" r="4" fill="rgba(14,159,159,0.4)" stroke="#3DBDBD" strokeWidth="1.5"/>
                </svg>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--white)', fontWeight: 400, marginBottom: '0.5rem' }}>
                    [Clinic Name]
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                    [Full Address]<br/>[City, Postcode]
                  </div>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Replace with Google Maps embed
                </div>
              </div>
              {/* To use a real map, replace the div above with:
                  <iframe
                    src="https://www.google.com/maps/embed?pb=PASTE_YOUR_EMBED_CODE_HERE"
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade" title="Clinic Location"
                  />
              */}
            </div>

            {/* Get Directions button */}
            <a
              href="https://maps.google.com/?q=[Your+Clinic+Address]"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ marginTop: '1rem', display: 'inline-flex', textDecoration: 'none', width: '100%', justifyContent: 'center' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
