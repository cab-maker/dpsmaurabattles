'use client';

import React, { useEffect, useRef } from 'react';

const SPARKS = [
  { left: '4%', dur: '6.2s', delay: '0s', size: 'w-1.5 h-1.5', color: 'bg-[#39ff14]' },
  { left: '11%', dur: '8.4s', delay: '1.1s', size: 'w-2 h-2', color: 'bg-[#a855f7]' },
  { left: '18%', dur: '7.0s', delay: '2.4s', size: 'w-1 h-1', color: 'bg-white' },
  { left: '25%', dur: '9.2s', delay: '0.5s', size: 'w-2 h-2', color: 'bg-[#39ff14]' },
  { left: '32%', dur: '6.6s', delay: '3.0s', size: 'w-1.5 h-1.5', color: 'bg-[#a855f7]' },
  { left: '39%', dur: '7.8s', delay: '1.6s', size: 'w-2 h-2', color: 'bg-[#39ff14]' },
  { left: '47%', dur: '8.8s', delay: '0.3s', size: 'w-1.5 h-1.5', color: 'bg-white' },
  { left: '54%', dur: '6.1s', delay: '2.0s', size: 'w-2 h-2', color: 'bg-[#a855f7]' },
  { left: '61%', dur: '7.5s', delay: '3.4s', size: 'w-1.5 h-1.5', color: 'bg-[#39ff14]' },
  { left: '68%', dur: '8.9s', delay: '0.9s', size: 'w-1 h-1', color: 'bg-white' },
  { left: '75%', dur: '6.9s', delay: '2.7s', size: 'w-2 h-2', color: 'bg-[#a855f7]' },
  { left: '82%', dur: '7.4s', delay: '1.4s', size: 'w-1.5 h-1.5', color: 'bg-[#39ff14]' },
  { left: '89%', dur: '8.1s', delay: '0.7s', size: 'w-2 h-2', color: 'bg-[#a855f7]' },
  { left: '95%', dur: '6.5s', delay: '2.2s', size: 'w-1.5 h-1.5', color: 'bg-white' },
];

export default function PpvSparks() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    const noReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!finePointer.matches || !noReducedMotion.matches) return;

    let rafId = 0;
    let nextX = window.innerWidth / 2;
    let nextY = window.innerHeight / 3;

    const commit = () => {
      rafId = 0;
      if (glowRef.current) {
        glowRef.current.style.setProperty('--aura-mx', `${nextX}px`);
        glowRef.current.style.setProperty('--aura-my', `${nextY}px`);
      }
    };

    const onMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Subtle PPV scanline depth texture */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, #ffffff 2px, #ffffff 3px)',
        }}
      />

      {/* Atmospheric storm ambient clouds (green & purple) */}
      <div className="ppv-ambient-aurora absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#a855f7]/15 blur-[120px]" />
      <div className="ppv-ambient-aurora-alt absolute -bottom-32 -right-24 w-[420px] h-[420px] rounded-full bg-[#39ff14]/12 blur-[120px]" />

      {/* Desktop fine-pointer interactive aura spotlight */}
      <div ref={glowRef} className="ppv-pointer-aura hidden md:block absolute inset-0" />

      {/* Multi-depth rising plasma sparks */}
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className={`absolute -bottom-4 rounded-full ${s.size} ${s.color} opacity-0 animate-spark`}
          style={
            {
              left: s.left,
              '--spark-dur': s.dur,
              '--spark-delay': s.delay,
              boxShadow: '0 0 12px currentColor',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
