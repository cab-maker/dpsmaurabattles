import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Plus, Trophy, Sparkles, MessageSquare, Zap } from 'lucide-react';
import { getPublicAnnouncements, getApprovedBattles, getLeaderboard } from '@/lib/db';
import AnnouncementPopup from '@/components/AnnouncementPopup';
import AuraTicker from '@/components/AuraTicker';
import BattleCard from '@/components/BattleCard';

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
      
      {/* Native Dialog Announcement Popup */}
      <AnnouncementPopup announcements={announcements} />

      {/* ================= BLOCK 1: PPV MAIN EVENT HERO ================= */}
      <section className="relative w-full overflow-hidden border-b-2 border-[#a855f7]/50">
        {/* Stormy Neon Lightning Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050408] via-[#050408]/60 to-[#050408]/40"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Aggressive Distressed Title + Simple Action Buttons */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-black/80 border border-[#39ff14] text-[#39ff14] ppv-sub text-xs shadow-[3px_3px_0_#000]">
              <Zap className="w-3.5 h-3.5 fill-[#39ff14]" />
              <span>DPSM OFFICIAL PPV ARENA</span>
            </div>

            <h1 className="text-5xl sm:text-7xl md:text-8xl ppv-title leading-[0.9]">
              AURA <br />
              <span className="ppv-title-green">BATTLES</span>
            </h1>

            <p className="ppv-sub text-base sm:text-xl text-neutral-100 max-w-xl mx-auto lg:mx-0 drop-shadow-[0_3px_0_#000]">
              PICK WHO HAS MORE AURA. VOTE LIVE. CLAIM THE CROWN.
            </p>

            {/* Only 2 Big Simple Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link
                href="/battles"
                className="ppv-btn-green px-7 py-3.5 rounded-sm text-base inline-flex items-center gap-2 active:scale-95"
              >
                <span>SEE BATTLES ({battles.length})</span>
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </Link>

              <Link
                href="/submit"
                className="ppv-btn-purple px-7 py-3.5 rounded-sm text-base inline-flex items-center gap-2 active:scale-95"
              >
                <Plus className="w-5 h-5 stroke-[2.5]" />
                <span>START A BATTLE</span>
              </Link>
            </div>
          </div>

          {/* Right: Cutout-Style Face-Off Collage Poster */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-square rounded-sm overflow-hidden border-2 border-[#a855f7] shadow-[8px_8px_0_#000,0_0_50px_rgba(168,85,247,0.45)]">
              <Image
                src="/ppv-mascot-clash.jpg"
                alt="Main Event Showdown"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 360px, 420px"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/75 to-transparent flex items-center justify-between">
                <span className="ppv-sub text-xs text-[#d8b4fe]">PURPLE CORNER</span>
                <span className="ppv-title-green text-lg">VS</span>
                <span className="ppv-sub text-xs text-[#39ff14]">TOXIC CORNER</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= BLOCK 2: BROADCAST TICKER ================= */}
      <section className="w-full">
        <AuraTicker />
      </section>

      {/* ================= BLOCK 3: MAIN EVENT SPOTLIGHT CARD ================= */}
      {featuredBattle && (
        <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span className="ppv-sub text-xs text-[#39ff14] block">FEATURED MATCHUP</span>
              <h2 className="text-3xl sm:text-4xl ppv-title">NEXT SHOWDOWN</h2>
            </div>
            <Link
              href="/battles"
              className="ppv-sub text-sm text-[#d8b4fe] hover:text-[#39ff14] flex items-center gap-1"
            >
              <span>ALL BATTLES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <BattleCard battle={featuredBattle} />
        </section>
      )}

      {/* ================= BLOCK 4: SIMPLE 3-CARD QUICK PORTAL + TOP 3 CHAMPIONS ================= */}
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        
        {/* Simple 3-Shortcut Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/leaderboard" className="ppv-card p-6 rounded-sm flex flex-col justify-between group">
            <div>
              <Trophy className="w-7 h-7 text-[#39ff14] mb-3" />
              <h3 className="text-2xl ppv-title group-hover:text-[#39ff14] transition-colors">RANKINGS</h3>
              <p className="text-xs text-neutral-300 mt-1">See who holds the most aura wins.</p>
            </div>
            <span className="ppv-sub text-xs text-[#39ff14] mt-4 inline-flex items-center gap-1">
              VIEW STANDINGS <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link href="/memes" className="ppv-card p-6 rounded-sm flex flex-col justify-between group">
            <div>
              <Sparkles className="w-7 h-7 text-[#a855f7] mb-3" />
              <h3 className="text-2xl ppv-title group-hover:text-[#d8b4fe] transition-colors">MEMES &amp; LORE</h3>
              <p className="text-xs text-neutral-300 mt-1">Hypergamy rule, 3D meme spin &amp; video.</p>
            </div>
            <span className="ppv-sub text-xs text-[#d8b4fe] mt-4 inline-flex items-center gap-1">
              OPEN MEME VAULT <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link href="/gc" className="ppv-card p-6 rounded-sm flex flex-col justify-between group">
            <div>
              <MessageSquare className="w-7 h-7 text-[#39ff14] mb-3" />
              <h3 className="text-2xl ppv-title group-hover:text-[#39ff14] transition-colors">GROUP CHAT</h3>
              <p className="text-xs text-neutral-300 mt-1">Live student chat &amp; fight banter.</p>
            </div>
            <span className="ppv-sub text-xs text-[#39ff14] mt-4 inline-flex items-center gap-1">
              JOIN CHAT <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

        {/* Simple Top 3 Champions Strip */}
        {topThree.length > 0 && (
          <div>
            <div className="flex items-end justify-between mb-4">
              <div>
                <span className="ppv-sub text-xs text-[#a855f7] block">HALL OF FAME</span>
                <h2 className="text-2xl sm:text-3xl ppv-title">TOP CHAMPIONS</h2>
              </div>
              <Link href="/leaderboard" className="ppv-sub text-xs text-[#39ff14] hover:underline">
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
                    <span className={`text-2xl ppv-title ${idx === 0 ? 'text-[#39ff14]' : 'text-[#d8b4fe]'}`}>
                      #{idx + 1}
                    </span>
                    <span className="ppv-sub text-lg text-white">{student.student_name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-[#39ff14]">{student.total_wins}</span>
                    <span className="block text-[10px] ppv-sub text-neutral-400">WINS</span>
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
