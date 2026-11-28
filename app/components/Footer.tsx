'use client';

import { useState } from 'react';

const navLinks = ['Services', 'Doctors', 'Appointment', 'Testimonials', 'Contact'];
const socials = [
  { label: 'Facebook',  href: '#', icon: 'f' },
  { label: 'Instagram', href: '#', icon: '📷' },
  { label: 'Twitter/X', href: '#', icon: '𝕏' },
  { label: 'LinkedIn',  href: '#', icon: 'in' },
];

export default function Footer() {
  const [email, setEmail]       = useState('');
  const [subDone, setSubDone]   = useState(false);
  const [subError, setSubError] = useState('');

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setSubError('Please enter a valid email.');
      return;
    }
    setSubError('');
    setSubDone(true);
  };

  const scrollTo = (id: string) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{ background: 'var(--navy-dark)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Top Strip – CTA Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 60%, var(--teal-light) 100%)',
        padding: '3rem 2rem',
        textAlign: 'center',
      }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight: 400, color: 'var(--white)', marginBottom: '1rem', lineHeight: 1.2 }}>
          Ready for a Healthier, More Beautiful Smile?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', fontSize: '1rem' }}>
          Book your consultation today — we can't wait to meet you.
        </p>
        <button
          onClick={() => scrollTo('appointment')}
          style={{
            background: 'var(--white)', color: 'var(--teal-dark)',
            border: 'none', borderRadius: '2px',
            padding: '0.875rem 2.5rem',
            fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.85rem',
            letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = ''; (e.currentTarget as HTMLButtonElement).style.boxShadow = ''; }}
        >
          Book Appointment
        </button>
      </div>

      {/* Main Footer Body */}
      <div className="container-xl" style={{ padding: '5rem 2rem 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="23" stroke="rgba(14,159,159,0.5)" strokeWidth="1.5"/>
                <path d="M24 10 C18 10 14 15 14 20 C14 28 18 32 24 38 C30 32 34 28 34 20 C34 15 30 10 24 10Z" fill="none" stroke="#0E9F9F" strokeWidth="2" strokeLinejoin="round"/>
                <circle cx="24" cy="21" r="3.5" fill="rgba(14,159,159,0.25)" stroke="#3DBDBD" strokeWidth="1.5"/>
              </svg>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--white)', fontWeight: 400, letterSpacing: '0.08em' }}>
                PearlSmile Dental
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.75, marginBottom: '1.5rem', maxWidth: '240px' }}>
              [Clinic tagline or brief description — a sentence or two about your philosophy and commitment to patient care.]
            </p>
            {/* Socials */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {socials.map(s => (
                <a
                  key={s.label} href={s.href} aria-label={s.label}
                  style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', textDecoration: 'none',
                    transition: 'border-color 0.2s, color 0.2s, background 0.2s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = 'var(--teal)';
                    el.style.color = 'var(--teal)';
                    el.style.background = 'rgba(14,159,159,0.08)';
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = 'rgba(255,255,255,0.12)';
                    el.style.color = 'rgba(255,255,255,0.5)';
                    el.style.background = '';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 500, color: 'var(--white)', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>
              Quick Links
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {navLinks.map(link => (
                <button key={link} onClick={() => scrollTo(link)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    textAlign: 'left', color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem',
                    transition: 'color 0.2s, padding-left 0.2s',
                    padding: 0,
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--teal)'; (e.currentTarget as HTMLButtonElement).style.paddingLeft = '4px'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.45)'; (e.currentTarget as HTMLButtonElement).style.paddingLeft = '0'; }}
                >
                  → {link}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 500, color: 'var(--white)', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>
              Services
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {['General Dentistry', 'Cosmetic Dentistry', 'Orthodontics', 'Dental Implants', 'Teeth Whitening', 'Paediatric Dentistry'].map(s => (
                <span key={s} style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 500, color: 'var(--white)', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>
              Stay in Touch
            </h4>
            <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem', lineHeight: 1.6 }}>
              Receive tips on dental health, news, and special offers.
            </p>
            {subDone ? (
              <div style={{ fontSize: '0.85rem', color: 'var(--teal)', background: 'rgba(14,159,159,0.1)', border: '1px solid rgba(14,159,159,0.2)', padding: '0.75rem 1rem', borderRadius: '2px' }}>
                ✓ &nbsp;You're subscribed!
              </div>
            ) : (
              <form onSubmit={handleSub} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <input
                  type="email" value={email} onChange={e => { setEmail(e.target.value); setSubError(''); }}
                  placeholder="[Your email address]"
                  style={{
                    width: '100%', padding: '0.75rem 1rem',
                    background: 'rgba(255,255,255,0.06)', border: `1.5px solid ${subError ? '#E05252' : 'rgba(255,255,255,0.1)'}`,
                    borderRadius: '2px', color: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '0.85rem',
                    outline: 'none',
                  }}
                />
                {subError && <div style={{ fontSize: '0.75rem', color: '#E05252' }}>{subError}</div>}
                <button type="submit" style={{
                  padding: '0.7rem', background: 'var(--teal)', color: 'var(--white)',
                  border: 'none', borderRadius: '2px', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.78rem',
                  letterSpacing: '0.1em', textTransform: 'uppercase',
                  transition: 'background 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--teal-dark)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--teal)'; }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)' }}>
            © 2025 PearlSmile Dental. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(l => (
              <a key={l} href="#" style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--teal)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.3)'; }}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
