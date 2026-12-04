import React from 'react';
import Link from 'next/link';
import { Trophy, Medal, Crown } from 'lucide-react';
import { getLeaderboard, getCompletedBattleHistory } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

export default async function LeaderboardPage() {
  const [leaderboard, history] = await Promise.all([
    getLeaderboard(),
    getCompletedBattleHistory(),
  ]);

  const topThree = leaderboard.slice(0, 3);
  const remaining = leaderboard.slice(3);

  return (
    <div className="relative min-h-screen bg-[#050408] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
      />
      <div aria-hidden="true" className="fixed inset-0 bg-gradient-to-b from-[#050408]/60 via-[#050408]/85 to-[#050408] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        <div className="mb-10 pb-6 border-b-2 border-[#a855f7]/40">
          <span className="ppv-sub text-xs text-[#39ff14] block mb-1">
            OFFICIAL WIN STANDINGS
          </span>
          <h1 className="text-4xl sm:text-6xl ppv-title">
            AURA <span className="ppv-title-green">RANKINGS</span>
          </h1>
          <p className="ppv-sub text-xs sm:text-sm text-neutral-300 mt-2">
            MOST RESPECTED WINNERS ON CAMPUS.
          </p>
        </div>

        {/* Top 3 Podium */}
        {topThree.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14 items-end">
            
            {topThree[1] && (
              <div className="order-2 md:order-1 ppv-card rounded-sm p-6 text-center">
                <Medal className="w-8 h-8 text-[#d8b4fe] mx-auto mb-2" />
                <span className="ppv-sub text-[11px] text-[#d8b4fe] px-2.5 py-0.5 rounded-sm bg-black border border-[#a855f7]/50">
                  #2 • RUNNER UP
                </span>
                <h3 className="text-2xl ppv-sub text-white mt-3">{topThree[1].student_name}</h3>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <span className="text-3xl font-black text-[#d8b4fe]">{topThree[1].total_wins}</span>
                  <span className="block text-[10px] ppv-sub text-neutral-400">WINS</span>
                </div>
              </div>
            )}

            {topThree[0] && (
              <div className="order-1 md:order-2 ppv-card rounded-sm p-8 text-center border-[#39ff14] shadow-[8px_8px_0_#000,0_0_40px_rgba(57,255,20,0.3)] md:scale-105 z-10">
                <Crown className="w-10 h-10 text-[#39ff14] mx-auto mb-2 animate-bounce" />
                <span className="ppv-sub text-xs text-black px-3 py-1 rounded-sm bg-[#39ff14] font-black">
                  ★ #1 CHAMPION ★
                </span>
                <h3 className="text-3xl ppv-title text-white mt-4">{topThree[0].student_name}</h3>
                <div className="mt-4 pt-4 border-t border-white/15">
                  <span className="text-4xl font-black text-[#39ff14]">{topThree[0].total_wins}</span>
                  <span className="block text-[11px] ppv-sub text-neutral-300 mt-0.5">TOTAL WINS</span>
                </div>
              </div>
            )}

            {topThree[2] && (
              <div className="order-3 ppv-card rounded-sm p-6 text-center">
                <Medal className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                <span className="ppv-sub text-[11px] text-amber-300 px-2.5 py-0.5 rounded-sm bg-black border border-amber-500/40">
                  #3 • CONTENDER
                </span>
                <h3 className="text-2xl ppv-sub text-white mt-3">{topThree[2].student_name}</h3>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <span className="text-3xl font-black text-amber-300">{topThree[2].total_wins}</span>
                  <span className="block text-[10px] ppv-sub text-neutral-400">WINS</span>
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="ppv-card rounded-sm p-12 text-center max-w-md mx-auto mb-14">
            <Trophy className="w-10 h-10 text-[#a855f7] mx-auto mb-3" />
            <h3 className="text-xl ppv-title mb-1">NO RANKINGS YET</h3>
            <p className="text-xs text-neutral-400">Finished matches show up here.</p>
          </div>
        )}

        {/* Remaining List */}
        {remaining.length > 0 && (
          <div className="ppv-card rounded-sm overflow-hidden mb-14">
            <div className="px-5 py-3.5 border-b border-white/15 bg-black/70 flex items-center justify-between">
              <h3 className="ppv-sub text-sm text-[#39ff14]">ALL CONTENDERS</h3>
              <span className="text-xs text-neutral-400 font-mono">{remaining.length} LISTED</span>
            </div>
            <div className="divide-y divide-white/10">
              {remaining.map((student, idx) => (
                <div
                  key={student.id}
                  className="px-5 py-3.5 flex items-center justify-between hover:bg-white/[0.03] transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-sm font-mono font-bold text-[#a855f7] w-7">
                      #{idx + 4}
                    </span>
                    <span className="ppv-sub text-lg text-white">
                      {student.student_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-[#39ff14]">
                      {student.total_wins}
                    </span>
                    <span className="text-[10px] ppv-sub text-neutral-400">
                      WINS
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Past Matches */}
        <div>
          <div className="flex items-end justify-between mb-5 pb-3 border-b border-white/15">
            <h2 className="text-2xl sm:text-3xl ppv-title">PAST WINNERS</h2>
            <Link href="/battles" className="ppv-sub text-xs text-[#39ff14] hover:underline">
              ALL BATTLES →
            </Link>
          </div>

          {history.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((h) => (
                <div
                  key={h.id}
                  className="ppv-card rounded-sm p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 ppv-sub text-[10px] text-neutral-400 mb-1">
                      <span className="text-[#d8b4fe]">{h.category}</span>
                      <span>•</span>
                      <span>{h.location?.name || 'Campus'}</span>
                    </div>
                    <p className="ppv-sub text-base text-white">
                      {h.person_one} <span className="text-[#39ff14]">VS</span> {h.person_two}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-sm bg-[#39ff14]/15 border border-[#39ff14] ppv-sub text-xs text-[#39ff14] shrink-0">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>{h.winner_name}</span>
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="ppv-card rounded-sm p-8 text-center text-xs text-neutral-400">
              No finished matches yet.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
