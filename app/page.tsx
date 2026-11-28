'use client';

import { useState, useEffect } from 'react';
import LoadingScreen    from './components/LoadingScreen';
import Navbar           from './components/Navbar';
import HeroSection      from './components/HeroSection';
import SmileTransform   from './components/SmileTransform';
import ClinicWalkthrough from './components/ClinicWalkthrough';
import Services         from './components/Services';
import DentistProfiles  from './components/DentistProfiles';
import AppointmentForm  from './components/AppointmentForm';
import Testimonials     from './components/Testimonials';
import LocationContact  from './components/LocationContact';
import Footer           from './components/Footer';

const IMAGE_FOLDERS = ['/images/video1', '/images/video2', '/images/video3'];
const FRAME_COUNT   = 16;

export default function Home() {
  const [ready, setReady]           = useState(false);
  const [scrollPct, setScrollPct]   = useState(0);
  const [showLoading, setShowLoading] = useState(true);

  // Scroll progress bar
  useEffect(() => {
    if (!ready) return;
    const onScroll = () => {
      const doc = document.documentElement;
      const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
      setScrollPct(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ready]);

  const handleLoaded = () => {
    setReady(true);
    // keep loading screen visible briefly after ready for smooth fade
    setTimeout(() => setShowLoading(false), 300);
  };

  return (
    <>
      {/* Global scroll progress */}
      <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />

      {/* Loading screen */}
      {showLoading && (
        <LoadingScreen
          folders={IMAGE_FOLDERS}
          frameCount={FRAME_COUNT}
          onComplete={handleLoaded}
        />
      )}

      {/* Main site — rendered immediately but hidden until ready */}
      <div style={{ visibility: ready ? 'visible' : 'hidden', opacity: ready ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        <Navbar />
        <main>
          <HeroSection      ready={ready} />
          <SmileTransform />
          <ClinicWalkthrough />
          <Services />
          <DentistProfiles />
          <AppointmentForm />
          <Testimonials />
          <LocationContact />
        </main>
        <Footer />
      </div>
    </>
  );
}
