'use client';

import { useEffect, useRef, useCallback } from 'react';

interface ImageSequenceCanvasProps {
  folder: string;        // e.g. "/images/video1"
  frameCount: number;    // 16
  progress: number;      // 0 → 1
  className?: string;
  onLoaded?: () => void;
  onProgress?: (pct: number) => void;
}

export default function ImageSequenceCanvas({
  folder,
  frameCount,
  progress,
  className = '',
  onLoaded,
  onProgress,
}: ImageSequenceCanvasProps) {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const imagesRef   = useRef<HTMLImageElement[]>([]);
  const loadedRef   = useRef(0);
  const rafRef      = useRef<number | null>(null);
  const lastFrameRef = useRef(-1);

  const draw = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;
    if (lastFrameRef.current === frameIndex) return;
    lastFrameRef.current = frameIndex;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Keep canvas dimensions in sync with display size
    const { clientWidth, clientHeight } = canvas;
    if (canvas.width !== clientWidth || canvas.height !== clientHeight) {
      canvas.width  = clientWidth  || 1920;
      canvas.height = clientHeight || 1080;
    }

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const dx = (cw - iw * scale) / 2;
    const dy = (ch - ih * scale) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, iw * scale, ih * scale);
  }, []);

  // Preload all frames
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    loadedRef.current = 0;
    lastFrameRef.current = -1;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const idx = i;
      img.onload = () => {
        loadedRef.current++;
        onProgress?.(loadedRef.current / frameCount);
        // Draw first frame immediately once it's ready
        if (idx === 1) draw(0);
        if (loadedRef.current === frameCount) onLoaded?.();
      };
      img.onerror = () => { loadedRef.current++; };
      img.src = `${folder}/frame_${String(i).padStart(4, '0')}.webp`;
      images.push(img);
    }
    imagesRef.current = images;

    return () => {
      images.forEach(img => { img.onload = null; img.onerror = null; });
    };
  }, [folder, frameCount, draw, onLoaded, onProgress]);

  // Drive frame from progress prop
  useEffect(() => {
    const frameIndex = Math.min(
      frameCount - 1,
      Math.max(0, Math.round(progress * (frameCount - 1)))
    );
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => draw(frameIndex));
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [progress, frameCount, draw]);

  // Resize observer to redraw on resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => {
      lastFrameRef.current = -1; // force redraw
      const idx = Math.round(progress * (frameCount - 1));
      draw(Math.max(0, Math.min(frameCount - 1, idx)));
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [progress, frameCount, draw]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}
