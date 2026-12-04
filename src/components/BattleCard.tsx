'use client';

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Battle } from '@/types/database';
import { MapPin, Calendar, Trophy, Flame, Zap, Check } from 'lucide-react';
import { formatScheduledDate } from '@/lib/dateUtils';
import { playUnlockSound } from '@/lib/sounds';

interface BattleCardProps {
  battle: Battle;
}

export default function BattleCard({ battle }: BattleCardProps) {
  const isMog = battle.category === 'Mog Battle';
  const isCompleted = battle.status === 'Completed';
  const isLive = battle.status === 'Live';

  const [votesOne, setVotesOne] = useState(battle.votes_person_one || 0);
  const [votesTwo, setVotesTwo] = useState(battle.votes_person_two || 0);
  const [userPrediction, setUserPrediction] = useState<number | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`aura_prediction_${battle.id}`);
      if (stored) {
        setUserPrediction(Number(stored));
      }
    } catch {
      // ignore
    }
  }, [battle.id]);

  const handlePredict = async (choice: 1 | 2, e?: React.MouseEvent<HTMLButtonElement>) => {
    if (userPrediction || isCompleted || isPredicting) return;

    setIsPredicting(true);
    if (choice === 1) setVotesOne((v) => v + 1);
    if (choice === 2) setVotesTwo((v) => v + 1);
    setUserPrediction(choice);
    playUnlockSound();

    if (e && typeof window !== 'undefined') {
      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 28,
        spread: 55,
        startVelocity: 24,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: choice === 1 ? ['#a855f7', '#ffffff'] : ['#39ff14', '#ffffff'],
        disableForReducedMotion: true,
      });
    }

    try {
      localStorage.setItem(`aura_prediction_${battle.id}`, String(choice));
      const res = await fetch('/api/battles/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ battle_id: battle.id, choice }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setVotesOne(data.votes_person_one);
        setVotesTwo(data.votes_person_two);
      }
    } catch {
      // non-fatal
    } finally {
      setIsPredicting(false);
    }
  };

  const totalVotes = votesOne + votesTwo;
  const pctOne = totalVotes > 0 ? Math.round((votesOne / totalVotes) * 100) : 50;
  const pctTwo = totalVotes > 0 ? 100 - pctOne : 50;

  return (
    <div className="ppv-card rounded-sm p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between group animate-ppv-enter">
      
      {/* Top Neon Gradient Line */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${
          isLive
            ? 'bg-[#39ff14]'
            : 'bg-gradient-to-r from-[#a855f7] via-white to-[#39ff14]'
        }`}
      />

      <div>
        {/* Category, Scheduled Date & Live Status Bar */}
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-sm bg-black border border-[#a855f7]/70 text-white">
              {isMog ? (
                <Flame className="w-3.5 h-3.5 text-[#39ff14]" />
              ) : (
                <Zap className="w-3.5 h-3.5 text-[#a855f7]" />
              )}
              <span>{battle.category}</span>
            </span>

            {/* Scheduled Date Badge right next to battle badge */}
            {battle.scheduled_at ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm text-sm bg-black border border-[#39ff14] text-white">
                <Calendar className="w-3.5 h-3.5 text-[#39ff14]" />
                <span>{formatScheduledDate(battle.scheduled_at)}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-sm text-sm text-neutral-300 bg-black/80 border border-white/20">
                <Calendar className="w-3.5 h-3.5" />
                <span>DATE TBA</span>
              </span>
            )}
          </div>

          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-sm text-sm ${
              isLive
                ? 'bg-black border-2 border-[#39ff14] text-white animate-pulse'
                : 'bg-black border border-white/25 text-white'
            }`}
          >
            {isLive ? '● LIVE' : battle.status}
          </span>
        </div>

        {/* Crisp Readable Face-Off Box */}
        <div className="my-2 py-3.5 sm:py-4 px-3 rounded-sm bg-black/90 border border-white/20">
          <div className="flex flex-col min-[380px]:flex-row items-center justify-between text-center gap-1.5 sm:gap-2">
            
            <div className="w-full min-[380px]:w-auto min-[380px]:flex-1 min-w-0">
              <p
                className="text-xl sm:text-3xl break-words text-white uppercase"
                title={battle.person_one}
              >
                {battle.person_one}
              </p>
              {battle.winner_name === battle.person_one && (
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm text-white bg-black border border-[#39ff14] px-2 py-0.5 rounded-sm mt-1">
                  <Trophy className="w-3.5 h-3.5 text-[#39ff14]" /> WINNER
                </span>
              )}
            </div>

            <div className="shrink-0 px-1.5 sm:px-2">
              <span className="ppv-clash-badge animate-vs-pulse">
                <span className="text-lg sm:text-2xl ppv-title">VS</span>
              </span>
            </div>

            <div className="w-full min-[380px]:w-auto min-[380px]:flex-1 min-w-0">
              <p
                className="text-xl sm:text-3xl break-words text-white uppercase"
                title={battle.person_two}
              >
                {battle.person_two}
              </p>
              {battle.winner_name === battle.person_two && (
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm text-white bg-black border border-[#39ff14] px-2 py-0.5 rounded-sm mt-1">
                  <Trophy className="w-3.5 h-3.5 text-[#39ff14]" /> WINNER
                </span>
              )}
            </div>

          </div>
        </div>

        {/* Simple 1-Tap Voting */}
        {!isCompleted ? (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs sm:text-sm text-neutral-300 mb-2 px-0.5">
              <span>{userPrediction ? 'VOTE LOCKED' : 'TAP TO VOTE'}</span>
              <span className="text-white">{totalVotes} VOTES</span>
            </div>

            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={(e) => handlePredict(1, e)}
                disabled={!!userPrediction || isPredicting}
                className={`py-2.5 px-3 min-h-[44px] rounded-sm text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all cursor-pointer border-2 ${
                  userPrediction === 1
                    ? 'bg-[#2a124d] border-white shadow-[0_0_16px_rgba(168,85,247,0.65)]'
                    : userPrediction
                    ? 'bg-black/40 border-white/15 opacity-60 cursor-default'
                    : 'bg-[#170c2b] border-[#a855f7] hover:bg-[#2a124d] hover:shadow-[0_0_16px_rgba(168,85,247,0.45)] active:scale-95'
                }`}
              >
                {userPrediction === 1 && <Check className="w-4 h-4 shrink-0" />}
                <span className="truncate">{battle.person_one}</span>
                {totalVotes > 0 && <span className="text-xs sm:text-sm shrink-0">({pctOne}%)</span>}
              </button>

              <button
                type="button"
                onClick={(e) => handlePredict(2, e)}
                disabled={!!userPrediction || isPredicting}
                className={`py-2.5 px-3 min-h-[44px] rounded-sm text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all cursor-pointer border-2 ${
                  userPrediction === 2
                    ? 'bg-[#0c2614] border-white shadow-[0_0_16px_rgba(57,255,20,0.65)]'
                    : userPrediction
                    ? 'bg-black/40 border-white/15 opacity-60 cursor-default'
                    : 'bg-[#081b0c] border-[#39ff14] hover:bg-[#0c2614] hover:shadow-[0_0_16px_rgba(57,255,20,0.45)] active:scale-95'
                }`}
              >
                {userPrediction === 2 && <Check className="w-4 h-4 shrink-0" />}
                <span className="truncate">{battle.person_two}</span>
                {totalVotes > 0 && <span className="text-xs sm:text-sm shrink-0">({pctTwo}%)</span>}
              </button>
            </div>

            {totalVotes > 0 && (
              <div className="relative mt-2.5 w-full h-3 rounded-sm bg-black border border-white/20 overflow-hidden flex">
                <div
                  style={{ width: `${pctOne}%` }}
                  className="h-full bg-gradient-to-r from-[#7e22ce] to-[#a855f7] transition-all duration-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
                />
                <div
                  style={{ width: `${pctTwo}%` }}
                  className="h-full bg-gradient-to-r from-[#22c55e] to-[#39ff14] transition-all duration-500 shadow-[0_0_10px_rgba(57,255,20,0.8)]"
                />
                <span
                  aria-hidden="true"
                  style={{ left: `${pctOne}%` }}
                  className="absolute top-0 bottom-0 w-1 -translate-x-1/2 bg-white shadow-[0_0_8px_#fff] transition-all duration-500"
                />
              </div>
            )}
          </div>
        ) : (
          <div className="mt-3 text-center py-1.5 bg-black/60 border border-white/15 rounded-sm">
            <span className="text-base text-white">MATCH FINAL</span>
          </div>
        )}

        {/* Description */}
        {battle.description && (
          <p className="text-base text-neutral-200 line-clamp-2 mt-3 px-1">
            &ldquo;{battle.description}&rdquo;
          </p>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between text-sm sm:text-base text-white gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="w-4 h-4 text-[#39ff14] shrink-0" />
          <span className="truncate">
            {battle.location?.name || 'School Arena'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 text-neutral-200 text-sm">
          <Calendar className="w-3.5 h-3.5 text-[#a855f7]" />
          <span>
            {battle.scheduled_at
              ? `${new Date(battle.scheduled_at).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                })}, ${new Date(battle.scheduled_at).toLocaleTimeString(undefined, {
                  hour: 'numeric',
                  minute: '2-digit',
                })}`
              : new Date(battle.created_at).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                })}
          </span>
        </div>
      </div>

    </div>
  );
}
