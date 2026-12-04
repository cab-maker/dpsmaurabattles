'use client';

import React from 'react';

const TICKER_ITEMS = [
  '⚡ OFFICIAL PPV FIGHT CARD LIVE NOW',
  '🟢 HYPERGAMY IS BAD • EQUAL RESPECT FOR ALL CONTENDERS',
  '🟣 PICK YOUR WINNER BEFORE THE BELL RINGS',
  '🏆 LIVE CHAMPIONS RANKINGS AT /LEADERBOARD',
  '⚡ +1,000,000 AURA: WALKING IN RIGHT ON THE BELL',
  '🔥 DROP NEW MATCHUPS AT /SUBMIT',
];

export default function AuraTicker() {
  return (
    <div className="w-full bg-gradient-to-r from-[#1a0b2e] via-[#0b0714] to-[#081f10] border-y-2 border-[#39ff14]/60 py-2.5 overflow-hidden select-none shadow-[0_0_24px_rgba(57,255,20,0.18)]">
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap ppv-sub text-xs sm:text-sm text-white">
        {TICKER_ITEMS.concat(TICKER_ITEMS).map((item, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <span className={idx % 2 === 0 ? 'text-[#39ff14]' : 'text-[#d8b4fe]'}>{item}</span>
            <span className="text-white/40 font-black">///</span>
          </div>
        ))}
      </div>
    </div>
  );
}
