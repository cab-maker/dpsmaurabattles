import React from 'react';
import Link from 'next/link';
import { ArrowRight, Plus, Trophy, Sparkles, MessageSquare, Zap } from 'lucide-react';
import { getPublicAnnouncements, getApprovedBattles, getLeaderboard } from '@/lib/db';
import AnnouncementPopup from '@/components/AnnouncementPopup';
import AuraTicker from '@/components/AuraTicker';
import BattleCard from '@/components/BattleCard';
import PpvSparks from '@/components/PpvSparks';
import HeroAuraCharge from '@/components/HeroAuraCharge';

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
  const totalVotesCast = battles.reduce(
    (sum, b) => sum + (b.votes_person_one || 0) + (b.votes_person_two || 0),
    0
  );

  return (
    <div className="relative flex flex-col items-center w-full min-h-[100dvh] bg-[#050408] text-white">
      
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

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 flex flex-col items-center text-center animate-ppv-enter">
          {/* PPV Cyber Corner Reticles */}
          <span aria-hidden="true" className="hidden sm:block absolute top-6 left-6 w-8 h-8 border-t-4 border-l-4 border-[#39ff14]/80 pointer-events-none" />
          <span aria-hidden="true" className="hidden sm:block absolute top-6 right-6 w-8 h-8 border-t-4 border-r-4 border-[#a855f7]/80 pointer-events-none" />
          <span aria-hidden="true" className="hidden sm:block absolute bottom-6 left-6 w-8 h-8 border-b-4 border-l-4 border-[#a855f7]/80 pointer-events-none" />
          <span aria-hidden="true" className="hidden sm:block absolute bottom-6 right-6 w-8 h-8 border-b-4 border-r-4 border-[#39ff14]/80 pointer-events-none" />
          
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-sm bg-black/85 border-2 border-[#39ff14] text-white ppv-sub text-xs sm:text-base mb-4 sm:mb-5 shadow-[4px_4px_0_#000,0_0_20px_rgba(57,255,20,0.3)] animate-ppv-float">
            <Zap className="w-4 h-4 text-[#39ff14] shrink-0" />
            <span>DPSM OFFICIAL ARENA</span>
          </div>

          <h1 className="text-[clamp(2.2rem,1rem+6vw,4.25rem)] md:text-[clamp(3.75rem,2rem+5.5vw,8rem)] ppv-title leading-[0.94] text-balance">
            AURA BATTLES
          </h1>

          <p className="mt-4 sm:mt-5 text-base min-[380px]:text-lg sm:text-2xl md:text-3xl text-white ppv-sub max-w-2xl">
            PICK WHO HAS MORE AURA. VOTE LIVE. CLAIM THE CROWN.
          </p>

          {/* Two Clean Action Buttons */}
          <div className="mt-6 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/battles"
              className="ppv-btn-green w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] rounded-sm text-lg sm:text-2xl gap-2 active:scale-95"
            >
              <span>SEE BATTLES ({battles.length})</span>
              <ArrowRight className="w-5 h-5 stroke-[2.5] shrink-0" />
            </Link>

            <Link
              href="/submit"
              className="ppv-btn-purple w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] rounded-sm text-lg sm:text-2xl gap-2 active:scale-95"
            >
              <Plus className="w-5 h-5 stroke-[2.5] shrink-0" />
              <span>START A BATTLE</span>
            </Link>
          </div>

          <HeroAuraCharge
            battleCount={battles.length}
            liveCount={liveBattles.length}
            totalVotes={totalVotesCast}
            championCount={leaderboard.length}
          />

        </div>
      </section>

      {/* ================= BLOCK 2: BROADCAST TICKER ================= */}
      <section className="w-full relative z-10">
        <AuraTicker />
      </section>

      {/* ================= BLOCK 3: MAIN EVENT SPOTLIGHT CARD ================= */}
      {featuredBattle && (
        <section className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-4 animate-ppv-enter">
          <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4 mb-5">
            <div>
              <span className="text-xs sm:text-base text-neutral-300 ppv-sub block">
                FEATURED MATCHUP
              </span>
              <h2 className="text-3xl sm:text-5xl ppv-title">NEXT SHOWDOWN</h2>
            </div>
            <Link
              href="/battles"
              className="ppv-btn-purple px-4 py-2 min-h-[44px] rounded-sm text-sm sm:text-base gap-1.5"
            >
              <span>ALL BATTLES</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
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
            className="ppv-card overflow-hidden p-6 rounded-sm flex flex-col justify-between group animate-ppv-scroll"
          >
            <span aria-hidden="true" className="absolute -right-2 -top-3 text-7xl font-black italic text-white/[0.04] group-hover:text-[#39ff14]/15 transition-colors select-none pointer-events-none">
              01
            </span>
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#39ff14] to-transparent" />
            <div className="relative">
              <Trophy className="w-7 h-7 text-[#39ff14] mb-3 group-hover:scale-110 transition-transform" />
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
            className="ppv-card overflow-hidden p-6 rounded-sm flex flex-col justify-between group animate-ppv-scroll"
          >
            <span aria-hidden="true" className="absolute -right-2 -top-3 text-7xl font-black italic text-white/[0.04] group-hover:text-[#a855f7]/20 transition-colors select-none pointer-events-none">
              02
            </span>
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#a855f7] to-transparent" />
            <div className="relative">
              <Sparkles className="w-7 h-7 text-[#a855f7] mb-3 group-hover:rotate-12 transition-transform" />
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
            className="ppv-card overflow-hidden p-6 rounded-sm flex flex-col justify-between group animate-ppv-scroll"
          >
            <span aria-hidden="true" className="absolute -right-2 -top-3 text-7xl font-black italic text-white/[0.04] group-hover:text-[#39ff14]/15 transition-colors select-none pointer-events-none">
              03
            </span>
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#39ff14] via-[#a855f7] to-transparent" />
            <div className="relative">
              <MessageSquare className="w-7 h-7 text-[#39ff14] mb-3 group-hover:scale-110 transition-transform" />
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
          <div className="animate-ppv-scroll">
            <div className="flex flex-wrap items-end justify-between gap-2 mb-4">
              <div>
                <span className="text-xs sm:text-sm text-neutral-300 ppv-sub block">HALL OF FAME</span>
                <h2 className="text-2xl sm:text-4xl ppv-title">TOP CHAMPIONS</h2>
              </div>
              <Link href="/leaderboard" className="text-base sm:text-lg text-white ppv-sub hover:underline py-1 inline-flex items-center min-h-[44px]">
                FULL LIST →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topThree.map((student, idx) => (
                <div
                  key={student.id}
                  className={`ppv-card p-4 sm:p-5 rounded-sm flex items-center justify-between gap-3 ${
                    idx === 0 ? 'ppv-champion-card' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-2xl sm:text-3xl ppv-title shrink-0">
                      #{idx + 1}
                    </span>
                    <span className="text-xl sm:text-2xl text-white uppercase truncate">{student.student_name}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-2xl sm:text-3xl text-white font-bold">{student.total_wins}</span>
                    <span className="block text-xs sm:text-sm text-neutral-300">WINS</span>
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
