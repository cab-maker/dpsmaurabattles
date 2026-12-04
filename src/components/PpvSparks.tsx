'use client';

import React from 'react';

const SPARKS = [
  { left: '8%', dur: '6.5s', delay: '0s', size: 'w-1.5 h-1.5', color: 'bg-[#39ff14]' },
  { left: '19%', dur: '8.2s', delay: '1.2s', size: 'w-2 h-2', color: 'bg-[#a855f7]' },
  { left: '31%', dur: '7.1s', delay: '2.5s', size: 'w-1.5 h-1.5', color: 'bg-white' },
  { left: '44%', dur: '9.0s', delay: '0.8s', size: 'w-2 h-2', color: 'bg-[#39ff14]' },
  { left: '57%', dur: '6.8s', delay: '3.1s', size: 'w-1.5 h-1.5', color: 'bg-[#a855f7]' },
  { left: '69%', dur: '7.9s', delay: '1.7s', size: 'w-2 h-2', color: 'bg-[#39ff14]' },
  { left: '82%', dur: '8.5s', delay: '0.4s', size: 'w-1.5 h-1.5', color: 'bg-white' },
  { left: '91%', dur: '6.4s', delay: '2.1s', size: 'w-2 h-2', color: 'bg-[#a855f7]' },
];

export default function PpvSparks() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className={`absolute -bottom-4 rounded-full ${s.size} ${s.color} opacity-0 animate-spark`}
          style={
            {
              left: s.left,
              '--spark-dur': s.dur,
              '--spark-delay': s.delay,
              boxShadow: '0 0 10px currentColor',
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
