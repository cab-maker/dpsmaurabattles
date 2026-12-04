'use client';

import React, { useState, useEffect } from 'react';
import { Battle } from '@/types/database';
import { MapPin, Calendar, Trophy, Flame, Zap, Check } from 'lucide-react';
import { formatScheduledDate } from '@/lib/dateUtils';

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

  const handlePredict = async (choice: 1 | 2) => {
    if (userPrediction || isCompleted || isPredicting) return;

    setIsPredicting(true);
    if (choice === 1) setVotesOne((v) => v + 1);
    if (choice === 2) setVotesTwo((v) => v + 1);
    setUserPrediction(choice);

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
    <div className="ppv-card rounded-sm p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between group">
      
      {/* Top Neon Accent Bar */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${
          isLive
            ? 'bg-[#39ff14] shadow-[0_0_16px_#39ff14]'
            : 'bg-gradient-to-r from-[#a855f7] via-white to-[#39ff14]'
        }`}
      />

      <div>
        {/* Category, Scheduled Date & Live Status Bar */}
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm ppv-sub text-[11px] bg-black border border-[#a855f7]/60 text-[#d8b4fe]">
              {isMog ? (
                <Flame className="w-3.5 h-3.5 text-[#39ff14]" />
              ) : (
                <Zap className="w-3.5 h-3.5 text-[#a855f7]" />
              )}
              <span>{battle.category}</span>
            </span>

            {/* Prominent Scheduled Date Badge right next to battle badge */}
            {battle.scheduled_at ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm ppv-sub text-[11px] bg-[#39ff14]/15 border border-[#39ff14]/70 text-[#39ff14]">
                <Calendar className="w-3 h-3 text-[#39ff14]" />
                <span>{formatScheduledDate(battle.scheduled_at)}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm ppv-sub text-[10px] text-neutral-400 bg-black/70 border border-white/10">
                <Calendar className="w-3 h-3" />
                <span>DATE TBA</span>
              </span>
            )}
          </div>

          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-sm ppv-sub text-[10px] ${
              isLive
                ? 'bg-[#39ff14] text-black animate-pulse font-black'
                : isCompleted
                ? 'bg-neutral-800 text-neutral-300 border border-white/20'
                : 'bg-[#a855f7]/25 text-[#d8b4fe] border border-[#a855f7]/50'
            }`}
          >
            {isLive ? '● LIVE NOW' : battle.status}
          </span>
        </div>

        {/* PPV Face-Off Box */}
        <div className="my-2 py-4 px-3 rounded-sm bg-black/85 border border-white/15 relative overflow-hidden">
          <div className="flex items-center justify-between text-center gap-2 relative z-10">
            
            {/* Contender 1 (Electric Purple side) */}
            <div className="flex-1 min-w-0">
              <p
                className={`text-lg sm:text-xl ppv-sub truncate tracking-wide ${
                  battle.winner_name === battle.person_one
                    ? 'text-[#39ff14] drop-shadow-[0_0_10px_rgba(57,255,20,0.6)]'
                    : 'text-white'
                }`}
                title={battle.person_one}
              >
                {battle.person_one}
              </p>
              {battle.winner_name === battle.person_one && (
                <span className="inline-flex items-center gap-1 text-[10px] ppv-sub text-[#39ff14] mt-1">
                  <Trophy className="w-3 h-3" /> WINNER
                </span>
              )}
            </div>

            {/* VS Lightning Divider */}
            <div className="shrink-0 flex flex-col items-center px-1">
              <span className="text-xl sm:text-2xl ppv-title-green select-none px-2">
                VS
              </span>
            </div>

            {/* Contender 2 (Toxic Green side) */}
            <div className="flex-1 min-w-0">
              <p
                className={`text-lg sm:text-xl ppv-sub truncate tracking-wide ${
                  battle.winner_name === battle.person_two
                    ? 'text-[#39ff14] drop-shadow-[0_0_10px_rgba(57,255,20,0.6)]'
                    : 'text-white'
                }`}
                title={battle.person_two}
              >
                {battle.person_two}
              </p>
              {battle.winner_name === battle.person_two && (
                <span className="inline-flex items-center gap-1 text-[10px] ppv-sub text-[#39ff14] mt-1">
                  <Trophy className="w-3 h-3" /> WINNER
                </span>
              )}
            </div>

          </div>
        </div>

        {/* Simple 1-Tap Voting */}
        {!isCompleted ? (
          <div className="mt-4">
            <div className="flex items-center justify-between ppv-sub text-[11px] text-neutral-400 mb-2 px-0.5">
              <span>{userPrediction ? 'VOTE LOCKED' : 'TAP TO VOTE'}</span>
              <span className="font-mono not-italic text-neutral-300">{totalVotes} votes</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handlePredict(1)}
                disabled={!!userPrediction || isPredicting}
                className={`py-2 px-3 rounded-sm ppv-sub text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer border-2 ${
                  userPrediction === 1
                    ? 'bg-[#a855f7] border-white text-white shadow-[0_0_16px_rgba(168,85,247,0.7)]'
                    : userPrediction
                    ? 'bg-black/40 border-white/10 text-neutral-500 cursor-default'
                    : 'bg-[#170c2b] border-[#a855f7]/60 text-white hover:bg-[#a855f7] active:scale-95'
                }`}
              >
                {userPrediction === 1 && <Check className="w-3.5 h-3.5 shrink-0" />}
                <span className="truncate">{battle.person_one}</span>
                {totalVotes > 0 && <span className="opacity-80 not-italic text-[10px]">({pctOne}%)</span>}
              </button>

              <button
                type="button"
                onClick={() => handlePredict(2)}
                disabled={!!userPrediction || isPredicting}
                className={`py-2 px-3 rounded-sm ppv-sub text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer border-2 ${
                  userPrediction === 2
                    ? 'bg-[#39ff14] border-white text-black shadow-[0_0_16px_rgba(57,255,20,0.7)]'
                    : userPrediction
                    ? 'bg-black/40 border-white/10 text-neutral-500 cursor-default'
                    : 'bg-[#081b0c] border-[#39ff14]/60 text-white hover:bg-[#39ff14] hover:text-black active:scale-95'
                }`}
              >
                {userPrediction === 2 && <Check className="w-3.5 h-3.5 shrink-0" />}
                <span className="truncate">{battle.person_two}</span>
                {totalVotes > 0 && <span className="opacity-80 not-italic text-[10px]">({pctTwo}%)</span>}
              </button>
            </div>

            {totalVotes > 0 && (
              <div className="mt-2.5 w-full h-2 rounded-sm bg-black border border-white/15 overflow-hidden flex">
                <div style={{ width: `${pctOne}%` }} className="h-full bg-[#a855f7] transition-all duration-500" />
                <div style={{ width: `${pctTwo}%` }} className="h-full bg-[#39ff14] transition-all duration-500" />
              </div>
            )}
          </div>
        ) : (
          <div className="mt-3 text-center py-1.5 bg-black/50 border border-white/10 rounded-sm">
            <span className="ppv-sub text-xs text-neutral-400">
              MATCH FINAL • RESULT OFFICIAL
            </span>
          </div>
        )}

        {/* Description */}
        {battle.description && (
          <p className="text-xs text-neutral-300 italic line-clamp-2 mt-3 px-1">
            &ldquo;{battle.description}&rdquo;
          </p>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400 gap-2 font-medium">
        <div className="flex items-center gap-1.5 truncate">
          <MapPin className="w-3.5 h-3.5 text-[#39ff14] shrink-0" />
          <span className="truncate text-white font-semibold">
            {battle.location?.name || 'School Arena'}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0 text-neutral-300 font-mono text-[11px]">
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
