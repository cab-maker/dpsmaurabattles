'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BattleCategory } from '@/types/database';
import { Flame, Zap, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { firePpvSparks } from '@/lib/confetti';

export default function SubmitBattleForm() {
  const [personOne, setPersonOne] = useState('');
  const [personTwo, setPersonTwo] = useState('');
  const [category, setCategory] = useState<BattleCategory>('Aura Battle');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!personOne.trim()) {
      setError('Enter Fighter 1 name.');
      return;
    }
    if (!personTwo.trim()) {
      setError('Enter Fighter 2 name.');
      return;
    }
    if (personOne.trim().toLowerCase() === personTwo.trim().toLowerCase()) {
      setError('Pick two different people.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/battles/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          person_one: personOne.trim(),
          person_two: personTwo.trim(),
          category,
          description: description.trim() || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit battle.');
      }

      setSubmitted(true);
      firePpvSparks({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#39ff14', '#a855f7', '#ffffff'],
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setPersonOne('');
    setPersonTwo('');
    setDescription('');
    setSubmitted(false);
    setError(null);
  };

  if (submitted) {
    return (
      <div className="ppv-card rounded-sm p-8 sm:p-10 text-center max-w-lg mx-auto animate-ppv-enter">
        <div className="w-16 h-16 rounded-sm bg-black border-2 border-[#39ff14] flex items-center justify-center mx-auto mb-5 shadow-[0_0_20px_rgba(57,255,20,0.4)]">
          <CheckCircle2 className="w-8 h-8 text-[#39ff14]" />
        </div>

        <h3 className="text-4xl ppv-title mb-2">
          MATCH SENT!
        </h3>

        <p className="text-lg text-neutral-200 mb-7">
          {personOne} vs {personTwo} is waiting for admin approval.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="ppv-btn-purple w-full sm:w-auto px-5 py-2.5 rounded-sm text-lg cursor-pointer"
          >
            SUBMIT ANOTHER
          </button>
          <Link
            href="/battles"
            className="ppv-btn-green w-full sm:w-auto px-5 py-2.5 rounded-sm text-lg gap-1.5"
          >
            <span>VIEW FIGHT CARD</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ppv-card rounded-sm p-5 sm:p-10 max-w-xl mx-auto animate-ppv-enter">
      
      <div className="mb-6 sm:mb-7 pb-4 border-b border-white/20">
        <span className="text-sm sm:text-base text-neutral-300 ppv-sub block mb-1">
          BOOK A MATCH
        </span>
        <h1 className="text-[clamp(2rem,1rem+4.5vw,3.75rem)] ppv-title text-balance">
          START A BATTLE
        </h1>
      </div>

      {error && (
        <div className="mb-5 p-3 rounded-sm bg-red-950/80 border border-red-500 text-white text-base">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm sm:text-base text-white mb-1.5">
              FIGHTER 1
            </label>
            <input
              type="text"
              required
              placeholder="Name 1"
              value={personOne}
              onChange={(e) => setPersonOne(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-sm bg-black border-2 border-[#a855f7]/60 focus:border-[#39ff14] text-white placeholder-neutral-400 text-base sm:text-lg outline-none"
            />
          </div>

          <div>
            <label className="block text-sm sm:text-base text-white mb-1.5">
              FIGHTER 2
            </label>
            <input
              type="text"
              required
              placeholder="Name 2"
              value={personTwo}
              onChange={(e) => setPersonTwo(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-sm bg-black border-2 border-[#39ff14]/60 focus:border-[#39ff14] text-white placeholder-neutral-400 text-base sm:text-lg outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm sm:text-base text-white mb-2">
            BATTLE TYPE
          </label>
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setCategory('Aura Battle')}
              className={`p-3.5 min-h-[48px] rounded-sm border-2 flex items-center justify-center gap-2 text-base sm:text-lg cursor-pointer transition-all ${
                category === 'Aura Battle'
                  ? 'bg-[#1e0f36] border-[#39ff14]'
                  : 'bg-black border-white/20 opacity-75 hover:opacity-100'
              }`}
            >
              <Zap className="w-4 h-4 text-[#39ff14]" />
              <span>AURA BATTLE</span>
            </button>

            <button
              type="button"
              onClick={() => setCategory('Mog Battle')}
              className={`p-3.5 min-h-[48px] rounded-sm border-2 flex items-center justify-center gap-2 text-base sm:text-lg cursor-pointer transition-all ${
                category === 'Mog Battle'
                  ? 'bg-[#0b2613] border-[#39ff14]'
                  : 'bg-black border-white/20 opacity-75 hover:opacity-100'
              }`}
            >
              <Flame className="w-4 h-4 text-[#a855f7]" />
              <span>MOG BATTLE</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm sm:text-base text-white mb-1.5">
            NOTE (OPTIONAL)
          </label>
          <input
            type="text"
            placeholder="Reason or hype line..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-sm bg-black border border-white/25 focus:border-[#39ff14] text-white placeholder-neutral-400 text-base sm:text-lg outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="ppv-btn-green w-full min-h-[48px] py-3.5 rounded-sm text-lg sm:text-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>SENDING...</span>
            </>
          ) : (
            <span>SEND BATTLE REQUEST →</span>
          )}
        </button>

      </form>
    </div>
  );
}
