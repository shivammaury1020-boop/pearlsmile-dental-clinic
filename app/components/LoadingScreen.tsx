'use client';

import { useEffect, useRef, useState } from 'react';
import ImageSequenceCanvas from './ImageSequenceCanvas';

interface LoadingScreenProps {
  folders: string[];
  frameCount: number;
  onComplete: () => void;
}

export default function LoadingScreen({ folders, frameCount, onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden]     = useState(false);
  const loadedRef = useRef(0);
  const totalFrames = folders.length * frameCount;

  const handleProgress = () => {
    loadedRef.current++;
    const pct = loadedRef.current / totalFrames;
    setProgress(pct);
    if (pct >= 1) {
      setTimeout(() => {
        setHidden(true);
        onComplete();
      }, 500);
    }
  };

  const displayPct = Math.round(progress * 100);

  if (hidden) return null;

  return (
    <div id="loading-screen" style={{ opacity: hidden ? 0 : 1 }}>
      <div style={{ textAlign: 'center' }}>
        {/* Logo mark */}
        <div style={{ marginBottom: '0.5rem' }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ margin: '0 auto 1rem' }}>
            <circle cx="24" cy="24" r="23" stroke="rgba(14,159,159,0.6)" strokeWidth="1"/>
            <path d="M24 10 C18 10 14 15 14 20 C14 28 18 32 24 38 C30 32 34 28 34 20 C34 15 30 10 24 10Z"
                  fill="none" stroke="#0E9F9F" strokeWidth="1.5" strokeLinejoin="round"/>
            <circle cx="24" cy="22" r="4" fill="rgba(14,159,159,0.3)" stroke="#3DBDBD" strokeWidth="1"/>
          </svg>
        </div>
        <div className="loading-logo">PearlSmile Dental</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--teal)', letterSpacing: '0.3em', marginBottom: '2.5rem', textTransform: 'uppercase' }}>
          Preparing your experience
        </div>
      </div>

      <div className="loading-bar-track">
        <div className="loading-bar-fill" style={{ width: `${displayPct}%` }} />
      </div>
      <div className="loading-pct">{displayPct}%</div>

      {/* Hidden canvases to trigger preloading */}
      <div style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 1, height: 1, overflow: 'hidden' }}>
        {folders.map((folder, i) => (
          <ImageSequenceCanvas
            key={folder}
            folder={folder}
            frameCount={frameCount}
            progress={0}
            onProgress={handleProgress}
          />
        ))}
      </div>
    </div>
  );
}
