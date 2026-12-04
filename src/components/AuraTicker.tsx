'use client';

import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const TICKER_ITEMS = [
  '⚡ OFFICIAL PPV FIGHT CARD LIVE NOW',
  'HYPERGAMY IS BAD • EQUAL RESPECT FOR ALL',
  'TAP TO VOTE WHO TAKES THE WIN',
  '🏆 LIVE CHAMPIONS RANKINGS AT /LEADERBOARD',
  '⚡ +1,000,000 AURA: WALKING IN RIGHT ON THE BELL',
  '🔥 DROP NEW BATTLES AT /SUBMIT',
];

export default function AuraTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="w-full bg-gradient-to-r from-[#170929] via-[#0b0714] to-[#081b0f] border-y-2 border-[#39ff14]/60 py-2 overflow-hidden select-none relative flex items-center">
      <div
        className="animate-marquee flex items-center gap-8 whitespace-nowrap text-lg sm:text-xl text-white"
        style={{ animationPlayState: paused ? 'paused' : 'running' }}
      >
        {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <span>{item}</span>
            <span className="text-white/50">///</span>
          </div>
        ))}
      </div>

      {/* WCAG 2.2.2 pause control for auto-scrolling banner */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play ticker' : 'Pause ticker'}
        className="absolute right-2 z-10 px-2.5 py-1 rounded-sm bg-black/90 border border-[#a855f7] text-white text-xs flex items-center gap-1 cursor-pointer"
      >
        {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        <span>{paused ? 'Play' : 'Pause'}</span>
      </button>
    </div>
  );
}
