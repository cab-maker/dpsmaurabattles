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

  const liveCount = initialBattles.filter((b) => b.status === 'Live').length;

  return (
    <div className="space-y-6">
      
      {/* Simple 1-Row Search & Filter Bar */}
      <div className="ppv-card p-4 rounded-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#a855f7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find a name or spot..."
            className="w-full pl-9 pr-4 py-2 rounded-sm bg-black border border-[#a855f7]/40 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#39ff14]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 justify-between sm:justify-end">
          
          {/* Category Pills */}
          <div className="flex items-center gap-1 p-1 rounded-sm bg-black border border-white/15">
            {(['All', 'Aura Battle', 'Mog Battle'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat);
                  playUnlockSound();
                }}
                className={`px-3 py-1 rounded-sm ppv-sub text-xs transition-all cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#39ff14] text-black'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {cat === 'All' ? `ALL (${initialBattles.length})` : cat === 'Aura Battle' ? 'AURA ⚡' : 'MOG 🔥'}
              </button>
            ))}
          </div>

          {/* Simple Status Dropdown */}
          <div className="flex items-center gap-1.5 text-xs">
            <Filter className="w-3.5 h-3.5 text-[#39ff14]" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | 'Active' | 'Completed')}
              aria-label="Filter battle status"
              className="bg-black border border-[#a855f7]/50 text-white rounded-sm px-3 py-1.5 ppv-sub text-xs focus:outline-none focus:border-[#39ff14]"
            >
              <option value="All">ALL ({initialBattles.length})</option>
              <option value="Active">LIVE &amp; UPCOMING ({liveCount > 0 ? `${liveCount} LIVE` : 'OPEN'})</option>
              <option value="Completed">FINISHED</option>
            </select>
          </div>

        </div>
      </div>

      {/* Fight Card Grid */}
      {filteredBattles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredBattles.map((battle) => (
            <BattleCard key={battle.id} battle={battle} />
          ))}
        </div>
      ) : (
        <div className="ppv-card rounded-sm p-14 text-center max-w-md mx-auto">
          <Swords className="w-10 h-10 text-[#a855f7] mx-auto mb-3" />
          <h3 className="text-xl ppv-title mb-1">NO BATTLES FOUND</h3>
          <p className="text-xs text-neutral-400">
            Clear your search or start a brand new battle!
          </p>
        </div>
      )}

    </div>
  );
}
