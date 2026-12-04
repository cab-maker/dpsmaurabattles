'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { playUnlockSound } from '@/lib/sounds';
import RobertsPlumbingCover from '@/components/RobertsPlumbingCover';

const UNLOCK_KEY = 'ROBERTS_AURA';

export default function SiteGate({ children }: { children: React.ReactNode }) {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isAnimatingAura, setIsAnimatingAura] = useState<boolean>(false);

  useEffect(() => {
    try {
      const sessionSaved = sessionStorage.getItem('aura_unlocked_session');
      if (sessionSaved === UNLOCK_KEY) {
        setIsUnlocked(true);
      } else {
        localStorage.removeItem('aura_unlocked');
        setIsUnlocked(false);
      }
    } catch {
      setIsUnlocked(false);
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = isUnlocked
        ? 'Aura Battles — The School Arena'
        : "Robert's Plumbing & Heating — Southern Wisconsin Plumbing Solutions";
    }
  }, [isUnlocked]);

  const handleTriggerAura = () => {
    if (isAnimatingAura) return;
    setIsAnimatingAura(true);
    playUnlockSound();

    setTimeout(() => {
      try {
        sessionStorage.setItem('aura_unlocked_session', UNLOCK_KEY);
      } catch {
        // ignore
      }
      setIsUnlocked(true);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    }, 850);

    setTimeout(() => {
      setIsAnimatingAura(false);
    }, 1350);
  };

  return (
    <>
      {isUnlocked ? (
        children
      ) : (
        <RobertsPlumbingCover onTriggerAura={handleTriggerAura} />
      )}

      {/* Fullscreen Aura Burst Reveal Transition Overlay */}
      {isAnimatingAura && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden flex items-center justify-center bg-[#050408]/95 backdrop-blur-md animate-aura-wipe"
        >
          {/* Shockwave Ring 1 (Toxic Green) */}
          <div className="absolute top-1/2 left-1/2 w-56 h-56 rounded-full border-4 border-[#39ff14] shadow-[0_0_80px_#39ff14] animate-aura-shockwave" />

          {/* Shockwave Ring 2 (Electric Purple) */}
          <div className="absolute top-1/2 left-1/2 w-56 h-56 rounded-full border-4 border-[#a855f7] shadow-[0_0_80px_#a855f7] animate-aura-shockwave-delay" />

          {/* Center Ambient Glow */}
          <div className="absolute w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-[#a855f7]/50 via-fuchsia-600/35 to-[#39ff14]/45 blur-[100px]" />

          {/* Slam Typography */}
          <div className="relative z-10 text-center px-6 animate-aura-text-slam select-none">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-[#a855f7]/25 border-2 border-[#39ff14] text-[#39ff14] ppv-sub text-xs mb-4 shadow-[4px_4px_0_#000]">
              <Zap className="w-4 h-4 fill-[#39ff14]" />
              <span>PPV MAIN EVENT UNLOCKED</span>
              <Sparkles className="w-4 h-4" />
            </div>

            <div className="text-5xl sm:text-7xl md:text-8xl ppv-title">
              +1,000,000 <span className="ppv-title-green">AURA</span>
            </div>

            <p className="mt-4 text-sm sm:text-xl ppv-sub text-[#d8b4fe]">
              ROBERT PLUMBING → ENTERING AURA BATTLES ARENA
            </p>
          </div>
        </div>
      )}
    </>
  );
}
