import React from 'react';
import Link from 'next/link';
import { ArrowRight, Plus, Trophy, Sparkles, MessageSquare, Zap } from 'lucide-react';
import { getPublicAnnouncements, getApprovedBattles, getLeaderboard } from '@/lib/db';
import AnnouncementPopup from '@/components/AnnouncementPopup';
import AuraTicker from '@/components/AuraTicker';
import BattleCard from '@/components/BattleCard';
import PpvSparks from '@/components/PpvSparks';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

export default async function HomePage() {
  const [announcements, battles, leaderboard] = await Promise.all([
    getPublicAnnouncements(),
    getApprovedBattles(),
    getLeaderboard(),
  ]);

  const liveBattles = battles.filter((b) => b.status === 'Live');
  const featuredBattle = liveBattles[0] || battles[0];
  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="relative flex flex-col items-center w-full min-h-screen bg-[#050408] text-white overflow-x-hidden">
      
      <PpvSparks />
      <AnnouncementPopup announcements={announcements} />

      {/* ================= BLOCK 1: CLEAN CENTERED PPV HERO ================= */}
      <section className="relative w-full overflow-hidden border-b-2 border-[#a855f7]/60">
        {/* Animated Stormy Lightning Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-60 animate-storm-drift"
          style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050408] via-[#050408]/65 to-[#050408]/45"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex flex-col items-center text-center animate-ppv-enter">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-black/85 border-2 border-[#39ff14] text-white ppv-sub text-sm sm:text-base mb-5 shadow-[4px_4px_0_#000] animate-ppv-float">
            <Zap className="w-4 h-4 text-[#39ff14]" />
            <span>DPSM OFFICIAL ARENA</span>
          </div>

          <h1 className="text-6xl sm:text-8xl md:text-9xl ppv-title leading-[0.88] tracking-wide">
            AURA BATTLES
          </h1>

          <p className="mt-5 text-xl sm:text-2xl md:text-3xl text-white ppv-sub max-w-2xl">
            PICK WHO HAS MORE AURA. VOTE LIVE. CLAIM THE CROWN.
          </p>

          {/* Two Clean Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/battles"
              className="ppv-btn-green px-8 py-4 rounded-sm text-xl sm:text-2xl gap-2 active:scale-95"
            >
              <span>SEE BATTLES ({battles.length})</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5]" />
            </Link>

            <Link
              href="/submit"
              className="ppv-btn-purple px-8 py-4 rounded-sm text-xl sm:text-2xl gap-2 active:scale-95"
            >
              <Plus className="w-5 h-5 stroke-[2.5]" />
              <span>START A BATTLE</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ================= BLOCK 2: BROADCAST TICKER ================= */}
      <section className="w-full relative z-10">
        <AuraTicker />
      </section>

      {/* ================= BLOCK 3: MAIN EVENT SPOTLIGHT CARD ================= */}
      {featuredBattle && (
        <section className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-4 animate-ppv-enter">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span className="text-sm sm:text-base text-neutral-300 ppv-sub block">
                FEATURED MATCHUP
              </span>
              <h2 className="text-4xl sm:text-5xl ppv-title">NEXT SHOWDOWN</h2>
            </div>
            <Link
              href="/battles"
              className="ppv-btn-purple px-4 py-2 rounded-sm text-base gap-1.5"
            >
              <span>ALL BATTLES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <BattleCard battle={featuredBattle} />
        </section>
      )}

      {/* ================= BLOCK 4: SIMPLE 3-CARD QUICK PORTAL + TOP 3 CHAMPIONS ================= */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/leaderboard"
            className="ppv-card p-6 rounded-sm flex flex-col justify-between group animate-ppv-enter"
            style={{ animationDelay: '60ms' }}
          >
            <div>
              <Trophy className="w-7 h-7 text-[#39ff14] mb-3" />
              <h3 className="text-3xl ppv-title">RANKINGS</h3>
              <p className="text-base text-neutral-200 mt-1">
                See who has the most wins.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-lg text-white ppv-sub group-hover:translate-x-1 transition-transform">
              VIEW STANDINGS <ArrowRight className="w-4 h-4 text-[#39ff14]" />
            </span>
          </Link>

          <Link
            href="/memes"
            className="ppv-card p-6 rounded-sm flex flex-col justify-between group animate-ppv-enter"
            style={{ animationDelay: '120ms' }}
          >
            <div>
              <Sparkles className="w-7 h-7 text-[#a855f7] mb-3" />
              <h3 className="text-3xl ppv-title">MEMES &amp; LORE</h3>
              <p className="text-base text-neutral-200 mt-1">
                Hypergamy stance, 3D spin &amp; video.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-lg text-white ppv-sub group-hover:translate-x-1 transition-transform">
              OPEN VAULT <ArrowRight className="w-4 h-4 text-[#a855f7]" />
            </span>
          </Link>

          <Link
            href="/gc"
            className="ppv-card p-6 rounded-sm flex flex-col justify-between group animate-ppv-enter"
            style={{ animationDelay: '180ms' }}
          >
            <div>
              <MessageSquare className="w-7 h-7 text-[#39ff14] mb-3" />
              <h3 className="text-3xl ppv-title">GROUP CHAT</h3>
              <p className="text-base text-neutral-200 mt-1">
                Live chat &amp; debate with campus.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-lg text-white ppv-sub group-hover:translate-x-1 transition-transform">
              JOIN CHAT <ArrowRight className="w-4 h-4 text-[#39ff14]" />
            </span>
          </Link>
        </div>

        {/* Simple Top 3 Champions Strip */}
        {topThree.length > 0 && (
          <div className="animate-ppv-enter" style={{ animationDelay: '220ms' }}>
            <div className="flex items-end justify-between mb-4">
              <div>
                <span className="text-sm text-neutral-300 ppv-sub block">HALL OF FAME</span>
                <h2 className="text-3xl sm:text-4xl ppv-title">TOP CHAMPIONS</h2>
              </div>
              <Link href="/leaderboard" className="text-lg text-white ppv-sub hover:underline">
                FULL LIST →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topThree.map((student, idx) => (
                <div
                  key={student.id}
                  className="ppv-card p-5 rounded-sm flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl ppv-title">
                      #{idx + 1}
                    </span>
                    <span className="text-2xl text-white uppercase">{student.student_name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl text-white font-bold">{student.total_wins}</span>
                    <span className="block text-sm text-neutral-300">WINS</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </section>

    </div>
  );
}
