'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);

      // Update active section based on scroll position
      const sections = ['home', 'services', 'doctors', 'appointment', 'testimonials', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'home',         label: 'Home' },
    { id: 'services',     label: 'Services' },
    { id: 'doctors',      label: 'Doctors' },
    { id: 'appointment',  label: 'Appointment' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact',      label: 'Contact' },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container-xl" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
          >
            <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="23" stroke="rgba(14,159,159,0.5)" strokeWidth="1.5"/>
              <path d="M24 10 C18 10 14 15 14 20 C14 28 18 32 24 38 C30 32 34 28 34 20 C34 15 30 10 24 10Z"
                    fill="none" stroke="#0E9F9F" strokeWidth="2" strokeLinejoin="round"/>
              <circle cx="24" cy="21" r="3.5" fill="rgba(14,159,159,0.25)" stroke="#3DBDBD" strokeWidth="1.5"/>
            </svg>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.3rem',
              fontWeight: 400,
              color: 'var(--white)',
              letterSpacing: '0.08em',
              lineHeight: 1,
            }}>
              PearlSmile<br />
              <span style={{ fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--teal)', fontFamily: 'var(--font-body)', textTransform: 'uppercase' }}>
                Dental Clinic
              </span>
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="hidden-mobile">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="nav-link"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: activeSection === link.id ? 'var(--teal)' : 'rgba(255,255,255,0.75)',
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button
              className="btn-primary hidden-mobile"
              onClick={() => handleNavClick('appointment')}
              style={{ padding: '0.6rem 1.4rem', fontSize: '0.75rem' }}
            >
              <span>Book Now</span>
            </button>
            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="show-mobile"
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px' }}
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map(i => (
                <span key={i} style={{
                  display: 'block',
                  width: '24px',
                  height: '1.5px',
                  background: 'var(--white)',
                  transition: 'transform 0.3s, opacity 0.3s',
                  transform: menuOpen
                    ? i === 0 ? 'rotate(45deg) translateY(9px)' : i === 2 ? 'rotate(-45deg) translateY(-9px)' : 'scaleX(0)'
                    : 'none',
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(link => (
          <button
            key={link.id}
            className="mobile-nav-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => handleNavClick(link.id)}
          >
            {link.label}
          </button>
        ))}
        <button className="btn-primary" onClick={() => handleNavClick('appointment')} style={{ marginTop: '1rem' }}>
          <span>Book Appointment</span>
        </button>
      </div>

      {/* Responsive helper styles */}
      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile   { display: none !important; } }
      `}</style>
    </>
  );
}
