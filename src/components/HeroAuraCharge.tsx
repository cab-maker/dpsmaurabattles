'use client';

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Zap, Flame, Swords, Trophy, Activity } from 'lucide-react';
import { playReactionSound, playUnlockSound } from '@/lib/sounds';

interface HeroAuraChargeProps {
  battleCount: number;
  liveCount: number;
  totalVotes: number;
  championCount: number;
}

function getAuraRank(power: number): { label: string; pct: number } {
  if (power >= 10000) return { label: 'GODLIKE OVERDRIVE', pct: 100 };
  if (power >= 6000) return { label: 'HIGH VOLTAGE', pct: Math.min(98, Math.round((power / 10000) * 100)) };
  if (power >= 3000) return { label: 'SURGING AURA', pct: Math.round((power / 10000) * 100) };
  return { label: 'WARMING UP', pct: Math.max(12, Math.round((power / 10000) * 100)) };
}

export default function HeroAuraCharge({
  battleCount,
  liveCount,
  totalVotes,
  championCount,
}: HeroAuraChargeProps) {
  const [auraPower, setAuraPower] = useState(1250);
  const [tapStreak, setTapStreak] = useState(0);
  const [burstTick, setBurstTick] = useState(0);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('aura_hype_charge');
      if (saved) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed) && parsed > 0) {
          setAuraPower(parsed);
        }
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const handleCharge = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextPower = auraPower + 250;
    const nextStreak = tapStreak + 1;
    setAuraPower(nextPower);
    setTapStreak(nextStreak);
    setBurstTick((t) => t + 1);

    try {
      sessionStorage.setItem('aura_hype_charge', String(nextPower));
    } catch {
      // ignore
    }

    if (nextStreak % 5 === 0) {
      playUnlockSound();
    } else {
      playReactionSound();
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: nextStreak % 5 === 0 ? 45 : 20,
      spread: nextStreak % 5 === 0 ? 75 : 50,
      startVelocity: 26,
      origin: { x, y },
      colors: ['#39ff14', '#a855f7', '#ffffff'],
      disableForReducedMotion: true,
    });
  };

  const { label, pct } = getAuraRank(auraPower);

  return (
    <div className="mt-8 w-full max-w-2xl mx-auto space-y-4">
      {/* Interactive Aura Hype Charge Module */}
      <div className="ppv-card rounded-sm p-3.5 sm:p-4 bg-black/80 border border-[#39ff14]/50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-neutral-200 ppv-sub">
                <Activity className="w-3.5 h-3.5 text-[#39ff14] shrink-0" />
                <span>ARENA AURA LEVEL: {label}</span>
              </span>
              <span className="text-sm sm:text-base font-bold text-white tabular-nums">
                +{auraPower.toLocaleString()} AURA
              </span>
            </div>

            <div className="w-full h-2.5 rounded-sm bg-black border border-white/20 overflow-hidden p-[1px]">
              <div
                className="h-full rounded-[1px] bg-gradient-to-r from-[#a855f7] via-[#39ff14] to-white transition-all duration-300 shadow-[0_0_12px_rgba(57,255,20,0.75)]"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleCharge}
            className="ppv-btn-green relative w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-sm text-sm sm:text-base gap-1.5 shrink-0 cursor-pointer active:scale-95"
          >
            <Zap className="w-4 h-4 text-[#39ff14] fill-[#39ff14] shrink-0" />
            <span>CHARGE AURA</span>
            {burstTick > 0 && (
              <span
                key={burstTick}
                aria-hidden="true"
                className="ml-1 text-xs text-[#39ff14] font-bold animate-ppv-pop"
              >
                +250
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Live Arena Telemetry Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-left">
        <div className="rounded-sm bg-black/75 border border-[#39ff14]/45 px-3 py-2 flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#39ff14] animate-pulse shrink-0 shadow-[0_0_8px_#39ff14]" />
          <div className="min-w-0">
            <span className="block text-[11px] text-neutral-300 leading-none">LIVE NOW</span>
            <span className="text-base sm:text-lg font-bold text-white leading-tight">{liveCount}</span>
          </div>
        </div>

        <div className="rounded-sm bg-black/75 border border-[#a855f7]/45 px-3 py-2 flex items-center gap-2.5">
          <Swords className="w-4 h-4 text-[#a855f7] shrink-0" />
          <div className="min-w-0">
            <span className="block text-[11px] text-neutral-300 leading-none">MATCHES</span>
            <span className="text-base sm:text-lg font-bold text-white leading-tight">{battleCount}</span>
          </div>
        </div>

        <div className="rounded-sm bg-black/75 border border-white/20 px-3 py-2 flex items-center gap-2.5">
          <Flame className="w-4 h-4 text-[#39ff14] shrink-0" />
          <div className="min-w-0">
            <span className="block text-[11px] text-neutral-300 leading-none">VOTES CAST</span>
            <span className="text-base sm:text-lg font-bold text-white leading-tight">{totalVotes}</span>
          </div>
        </div>

        <div className="rounded-sm bg-black/75 border border-white/20 px-3 py-2 flex items-center gap-2.5">
          <Trophy className="w-4 h-4 text-[#a855f7] shrink-0" />
          <div className="min-w-0">
            <span className="block text-[11px] text-neutral-300 leading-none">RANKED</span>
            <span className="text-base sm:text-lg font-bold text-white leading-tight">{championCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
