import React from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getApprovedBattles } from '@/lib/db';
import BattleFilterList from '@/components/BattleFilterList';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

export default async function BattlesPage() {
  const battles = await getApprovedBattles();

  return (
    <div className="relative min-h-screen bg-[#050408] text-white overflow-hidden">
      {/* Stormy Lightning Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none"
        style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
      />
      <div aria-hidden="true" className="fixed inset-0 bg-gradient-to-b from-[#050408]/60 via-[#050408]/85 to-[#050408] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {/* Simple Bold PPV Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b-2 border-[#a855f7]/40">
          <div>
            <span className="ppv-sub text-xs text-[#39ff14] block mb-1">
              DPSM OFFICIAL FIGHT CARD
            </span>
            <h1 className="text-4xl sm:text-6xl ppv-title">
              ALL <span className="ppv-title-green">BATTLES</span>
            </h1>
            <p className="ppv-sub text-xs sm:text-sm text-neutral-300 mt-2">
              TAP TO VOTE WHO TAKES THE WIN.
            </p>
          </div>

          <Link
            href="/submit"
            className="ppv-btn-green px-5 py-3 rounded-sm text-sm inline-flex items-center gap-2 self-start sm:self-auto active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>START A BATTLE</span>
          </Link>
        </div>

        {/* Simplified Battle Cards */}
        <BattleFilterList initialBattles={battles} />

      </div>
    </div>
  );
}
