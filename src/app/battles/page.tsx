import React from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { getApprovedBattles } from '@/lib/db';
import BattleFilterList from '@/components/BattleFilterList';
import PpvSparks from '@/components/PpvSparks';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

export default async function BattlesPage() {
  const battles = await getApprovedBattles();

  return (
    <div className="relative min-h-screen bg-[#050408] text-white overflow-hidden">
      <PpvSparks />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-25 pointer-events-none animate-storm-drift"
        style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
      />
      <div aria-hidden="true" className="fixed inset-0 bg-gradient-to-b from-[#050408]/60 via-[#050408]/85 to-[#050408] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b-2 border-[#a855f7]/50 animate-ppv-enter">
          <div>
            <span className="text-base text-neutral-300 ppv-sub block mb-1">
              DPSM OFFICIAL FIGHT CARD
            </span>
            <h1 className="text-5xl sm:text-7xl ppv-title">
              ALL BATTLES
            </h1>
            <p className="text-lg text-neutral-200 mt-2">
              TAP TO VOTE WHO TAKES THE WIN.
            </p>
          </div>

          <Link
            href="/submit"
            className="ppv-btn-green px-6 py-3 rounded-sm text-xl gap-2 self-start sm:self-auto active:scale-95"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
            <span>START A BATTLE</span>
          </Link>
        </div>

        <BattleFilterList initialBattles={battles} />

      </div>
    </div>
  );
}
