'use client';

import React, { useEffect, useState, useCallback } from 'react';

interface SparkleItem {
  id: number;
  x: number;
  y: number;
  dx: string;
  dy: string;
  rot: string;
  shape: 'heart' | 'flower' | 'paw' | 'book';
  color: string;
}

const PETALS = [
  { left: '6%', dur: '15s', delay: '0s', drift: '48px', spin: '240deg', size: 13, type: 'flower' },
  { left: '19%', dur: '18s', delay: '3.2s', drift: '-36px', spin: '-210deg', size: 11, type: 'petal' },
  { left: '34%', dur: '14s', delay: '6.1s', drift: '42px', spin: '290deg', size: 14, type: 'flower' },
  { left: '52%', dur: '19s', delay: '1.8s', drift: '-50px', spin: '-250deg', size: 11, type: 'petal' },
  { left: '68%', dur: '16s', delay: '4.5s', drift: '35px', spin: '220deg', size: 13, type: 'flower' },
  { left: '84%', dur: '17s', delay: '2.1s', drift: '-42px', spin: '-270deg', size: 10, type: 'petal' },
  { left: '93%', dur: '15s', delay: '7.4s', drift: '-28px', spin: '190deg', size: 12, type: 'flower' },
];

const SPARKLE_COLORS = ['#E11D48', '#FB7185', '#F472B6', '#F59E0B', '#BE123C'];

export function AmbientPetals() {
  const [sparkles, setSparkles] = useState<SparkleItem[]>([]);

  const spawnTapSparkle = useCallback((clientX: number, clientY: number) => {
    const shapes: Array<'heart' | 'flower' | 'paw' | 'book'> = [
      'flower',
      'paw',
      'heart',
      'book',
    ];
    const now = Date.now() + Math.random();
    const count = 4;
    const batch: SparkleItem[] = Array.from({ length: count }).map((_, idx) => ({
      id: now + idx * 0.01,
      x: clientX,
      y: clientY,
      dx: `${(Math.random() - 0.5) * 92}px`,
      dy: `${-(Math.random() * 62 + 26)}px`,
      rot: `${(Math.random() - 0.5) * 65}deg`,
      shape: shapes[(idx + Math.floor(Math.random() * 4)) % shapes.length],
      color: SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)],
    }));

    setSparkles((prev) => [...prev.slice(-20), ...batch]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((item) => !batch.some((b) => b.id === item.id)));
    }, 1200);
  }, []);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, input, textarea, a')) return;
      spawnTapSparkle(e.clientX, e.clientY);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [spawnTapSparkle]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Gentle drifting blossoms & flower petals */}
      {PETALS.map((petal, idx) => (
        <div
          key={idx}
          className="absolute -top-8 animate-petal"
          style={
            {
              left: petal.left,
              '--dur': petal.dur,
              '--delay': petal.delay,
              '--drift': petal.drift,
              '--spin': petal.spin,
            } as React.CSSProperties
          }
        >
          {petal.type === 'flower' ? (
            <svg width={petal.size} height={petal.size} viewBox="0 0 20 20" fill="none">
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="10"
                  cy="4.5"
                  rx="2.8"
                  ry="4.2"
                  transform={`rotate(${deg} 10 10)`}
                  fill={idx % 2 === 0 ? '#FBCFE8' : '#FECDD3'}
                  opacity="0.78"
                />
              ))}
              <circle cx="10" cy="10" r="2.2" fill="#FDE047" opacity="0.85" />
            </svg>
          ) : (
            <svg width={petal.size} height={petal.size * 1.25} viewBox="0 0 14 18" fill="none">
              <path
                d="M7 1 C11.5 4 13 10.5 7 17 C1 10.5 2.5 4 7 1 Z"
                fill="#FECDD3"
                opacity="0.72"
              />
            </svg>
          )}
        </div>
      ))}

      {/* Tap-anywhere sparkle particles: flowers, puppy paws, mini books, and hearts */}
      {sparkles.map((sp) => (
        <div
          key={sp.id}
          className="fixed animate-sparkle-burst z-50"
          style={
            {
              left: sp.x,
              top: sp.y,
              '--dx': sp.dx,
              '--dy': sp.dy,
              '--rot': sp.rot,
            } as React.CSSProperties
          }
        >
          {sp.shape === 'heart' ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill={sp.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : sp.shape === 'flower' ? (
            <svg width="15" height="15" viewBox="0 0 20 20" fill={sp.color}>
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx="10"
                  cy="4.5"
                  rx="2.8"
                  ry="4.2"
                  transform={`rotate(${deg} 10 10)`}
                />
              ))}
              <circle cx="10" cy="10" r="2.4" fill="#FDE047" />
            </svg>
          ) : sp.shape === 'paw' ? (
            <svg width="14" height="14" viewBox="0 0 20 20" fill={sp.color}>
              <ellipse cx="10" cy="13" rx="4.5" ry="3.8" />
              <circle cx="5" cy="7.5" r="1.9" />
              <circle cx="10" cy="5.5" r="1.9" />
              <circle cx="15" cy="7.5" r="1.9" />
            </svg>
          ) : (
            <svg width="15" height="13" viewBox="0 0 24 20" fill="none" stroke={sp.color} strokeWidth="2.2">
              <path d="M2 5 Q7 2 12 5 Q17 2 22 5 L22 17 Q17 14 12 17 Q7 14 2 17 Z" fill="#FFF8F9" />
              <line x1="12" y1="5" x2="12" y2="17" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
