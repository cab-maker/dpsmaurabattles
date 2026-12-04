'use client';

import React, { useState } from 'react';
import { Battle, BattleCategory } from '@/types/database';
import BattleCard from '@/components/BattleCard';
import { Swords, Search, Filter } from 'lucide-react';
import { playUnlockSound } from '@/lib/sounds';

interface BattleFilterListProps {
  initialBattles: Battle[];
}

export default function BattleFilterList({ initialBattles }: BattleFilterListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | BattleCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Completed'>('All');

  const filteredBattles = initialBattles
    .filter((battle) => {
      if (categoryFilter !== 'All' && battle.category !== categoryFilter) return false;
      if (statusFilter === 'Active' && battle.status === 'Completed') return false;
      if (statusFilter === 'Completed' && battle.status !== 'Completed') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const p1 = battle.person_one.toLowerCase();
        const p2 = battle.person_two.toLowerCase();
        const desc = (battle.description || '').toLowerCase();
        const loc = (battle.location?.name || '').toLowerCase();
        if (!p1.includes(q) && !p2.includes(q) && !desc.includes(q) && !loc.includes(q)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return (
    <div className="space-y-6">
      
      {/* Simple Readable Filter Bar */}
      <div className="ppv-card p-3.5 sm:p-4 rounded-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 animate-ppv-enter">
        
        <div className="relative flex-1 md:max-w-md min-w-0">
          <Search className="w-4 h-4 text-[#a855f7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find a name or spot..."
            className="w-full min-h-[44px] pl-9 pr-4 py-2 rounded-sm bg-black border border-[#a855f7]/50 text-base text-white placeholder-neutral-400 focus:outline-none focus:border-[#39ff14]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 justify-between sm:justify-end">
          
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-sm bg-black border border-white/20 w-full sm:w-auto">
            {(['All', 'Aura Battle', 'Mog Battle'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat);
                  playUnlockSound();
                }}
                className={`flex-1 sm:flex-initial min-h-[44px] px-3 py-1.5 rounded-sm text-sm sm:text-base transition-all cursor-pointer border whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-[#122e19] border-[#39ff14] text-white'
                    : 'bg-black border-transparent text-neutral-300 hover:text-white'
                }`}
              >
                {cat === 'All' ? `ALL (${initialBattles.length})` : cat === 'Aura Battle' ? 'AURA ⚡' : 'MOG 🔥'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-[#39ff14] shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | 'Active' | 'Completed')}
              aria-label="Filter battle status"
              className="w-full sm:w-auto min-h-[44px] bg-black border border-[#a855f7]/60 text-white rounded-sm px-3 py-1.5 text-base focus:outline-none focus:border-[#39ff14]"
            >
              <option value="All">ALL ({initialBattles.length})</option>
              <option value="Active">LIVE &amp; UPCOMING</option>
              <option value="Completed">FINISHED</option>
            </select>
          </div>

        </div>
      </div>

      {/* Fight Card Grid */}
      {filteredBattles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBattles.map((battle, i) => (
            <div key={battle.id} className="animate-ppv-enter" style={{ animationDelay: `${Math.min(i * 45, 360)}ms` }}>
              <BattleCard battle={battle} />
            </div>
          ))}
        </div>
      ) : (
        <div className="ppv-card rounded-sm p-14 text-center max-w-md mx-auto animate-ppv-enter">
          <Swords className="w-10 h-10 text-[#a855f7] mx-auto mb-3" />
          <h3 className="text-3xl ppv-title mb-1">NO BATTLES FOUND</h3>
          <p className="text-base text-neutral-300">
            Clear your search or start a brand new battle!
          </p>
        </div>
      )}

    </div>
  );
}
