import React from 'react';
import Link from 'next/link';
import { Trophy, Medal, Crown } from 'lucide-react';
import { getLeaderboard, getCompletedBattleHistory } from '@/lib/db';
import PpvSparks from '@/components/PpvSparks';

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
    <div className="relative min-h-[100dvh] bg-[#050408] text-white">
      <PpvSparks />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none animate-storm-drift"
        style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
      />
      <div aria-hidden="true" className="fixed inset-0 bg-gradient-to-b from-[#050408]/60 via-[#050408]/85 to-[#050408] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        
        <div className="mb-8 sm:mb-10 pb-6 border-b-2 border-[#a855f7]/50 animate-ppv-enter">
          <span className="text-sm sm:text-base text-neutral-300 ppv-sub block mb-1">
            OFFICIAL STANDINGS
          </span>
          <h1 className="text-[clamp(2.1rem,1rem+5.5vw,4.5rem)] ppv-title text-balance">
            AURA RANKINGS
          </h1>
          <p className="text-base sm:text-lg text-neutral-200 mt-2">
            MOST WINNING CHALLENGERS ON CAMPUS.
          </p>
        </div>

        {/* Top 3 Podium */}
        {topThree.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-12 sm:mb-14 items-end">
            
            {topThree[1] && (
              <div className="order-2 md:order-1 ppv-card rounded-sm p-5 sm:p-6 text-center animate-ppv-enter" style={{ animationDelay: '60ms' }}>
                <Medal className="w-8 h-8 text-neutral-200 mx-auto mb-2" />
                <span className="text-sm text-white px-3 py-0.5 rounded-sm bg-black border border-[#a855f7]/70 inline-block">
                  #2 • RUNNER UP
                </span>
                <h3 className="text-2xl sm:text-3xl ppv-title mt-3 break-words">{topThree[1].student_name}</h3>
                <div className="mt-4 pt-3 border-t border-white/15">
                  <span className="text-3xl sm:text-4xl text-white font-bold">{topThree[1].total_wins}</span>
                  <span className="block text-sm text-neutral-300">WINS</span>
                </div>
              </div>
            )}

            {topThree[0] && (
              <div className="order-1 md:order-2 ppv-card rounded-sm p-6 sm:p-8 text-center border-[#39ff14] shadow-[8px_8px_0_#000,0_0_32px_rgba(57,255,20,0.28)] md:scale-105 z-10 animate-ppv-enter">
                <Crown className="w-10 h-10 text-[#39ff14] mx-auto mb-2 animate-ppv-float" />
                <span className="text-sm sm:text-base text-white px-3 py-1 rounded-sm bg-black border-2 border-[#39ff14] inline-block">
                  ★ #1 CHAMPION ★
                </span>
                <h3 className="text-3xl sm:text-5xl ppv-title mt-4 break-words">{topThree[0].student_name}</h3>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <span className="text-4xl sm:text-5xl text-white font-bold">{topThree[0].total_wins}</span>
                  <span className="block text-sm sm:text-base text-neutral-200 mt-0.5">TOTAL WINS</span>
                </div>
              </div>
            )}

            {topThree[2] && (
              <div className="order-3 ppv-card rounded-sm p-5 sm:p-6 text-center animate-ppv-enter" style={{ animationDelay: '120ms' }}>
                <Medal className="w-8 h-8 text-amber-300 mx-auto mb-2" />
                <span className="text-sm text-white px-3 py-0.5 rounded-sm bg-black border border-amber-400/70 inline-block">
                  #3 • CONTENDER
                </span>
                <h3 className="text-2xl sm:text-3xl ppv-title mt-3 break-words">{topThree[2].student_name}</h3>
                <div className="mt-4 pt-3 border-t border-white/15">
                  <span className="text-3xl sm:text-4xl text-white font-bold">{topThree[2].total_wins}</span>
                  <span className="block text-sm text-neutral-300">WINS</span>
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="ppv-card rounded-sm p-12 text-center max-w-md mx-auto mb-14">
            <Trophy className="w-10 h-10 text-[#a855f7] mx-auto mb-3" />
            <h3 className="text-3xl ppv-title mb-1">NO RANKINGS YET</h3>
            <p className="text-base text-neutral-300">Finished matches show up here.</p>
          </div>
        )}

        {/* Remaining List */}
        {remaining.length > 0 && (
          <div className="ppv-card rounded-sm overflow-hidden mb-14 animate-ppv-enter">
            <div className="px-5 py-3.5 border-b border-white/20 bg-black/80 flex items-center justify-between">
              <h3 className="text-2xl ppv-title">ALL CONTENDERS</h3>
              <span className="text-base text-neutral-200">{remaining.length} LISTED</span>
            </div>
            <div className="divide-y divide-white/10">
              {remaining.map((student, idx) => (
                <div
                  key={student.id}
                  className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.04] transition-colors"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span className="text-lg sm:text-xl text-neutral-300 w-8 shrink-0">
                      #{idx + 4}
                    </span>
                    <span className="text-xl sm:text-2xl text-white uppercase truncate">
                      {student.student_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <span className="text-xl sm:text-2xl text-white">
                      {student.total_wins}
                    </span>
                    <span className="text-xs sm:text-sm text-neutral-300">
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
          <div className="flex items-end justify-between mb-5 pb-3 border-b border-white/20">
            <h2 className="text-3xl sm:text-4xl ppv-title">PAST WINNERS</h2>
            <Link href="/battles" className="text-lg text-white hover:underline">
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
                    <div className="flex items-center gap-2 text-sm text-neutral-300 mb-1">
                      <span>{h.category}</span>
                      <span>•</span>
                      <span>{h.location?.name || 'Campus'}</span>
                    </div>
                    <p className="text-xl text-white uppercase">
                      {h.person_one} VS {h.person_two}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-black border border-[#39ff14] text-base text-white shrink-0">
                    <Trophy className="w-4 h-4 text-[#39ff14]" />
                    <span>{h.winner_name}</span>
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="ppv-card rounded-sm p-8 text-center text-base text-neutral-300">
              No finished matches yet.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
