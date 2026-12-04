'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BattleCategory } from '@/types/database';
import { Flame, Zap, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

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
      confetti({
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
      <div className="ppv-card rounded-sm p-8 sm:p-10 text-center max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-sm bg-black border-2 border-[#39ff14] flex items-center justify-center mx-auto mb-5 shadow-[0_0_25px_rgba(57,255,20,0.4)]">
          <CheckCircle2 className="w-8 h-8 text-[#39ff14]" />
        </div>

        <h3 className="text-3xl sm:text-4xl ppv-title mb-2">
          MATCH SENT!
        </h3>

        <p className="text-sm text-neutral-300 mb-7">
          <strong className="text-[#d8b4fe]">{personOne}</strong> vs{' '}
          <strong className="text-[#39ff14]">{personTwo}</strong> is waiting for admin approval.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={resetForm}
            className="ppv-btn-purple w-full sm:w-auto px-5 py-2.5 rounded-sm text-xs cursor-pointer"
          >
            SUBMIT ANOTHER
          </button>
          <Link
            href="/battles"
            className="ppv-btn-green w-full sm:w-auto px-5 py-2.5 rounded-sm text-xs inline-flex items-center justify-center gap-1.5"
          >
            <span>VIEW FIGHT CARD</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ppv-card rounded-sm p-6 sm:p-10 max-w-xl mx-auto">
      
      <div className="mb-7 pb-4 border-b border-white/15">
        <span className="ppv-sub text-xs text-[#39ff14] block mb-1">
          BOOK A MATCH
        </span>
        <h1 className="text-3xl sm:text-5xl ppv-title">
          START A <span className="ppv-title-green">BATTLE</span>
        </h1>
      </div>

      {error && (
        <div className="mb-5 p-3 rounded-sm bg-red-950/70 border border-red-500 text-red-200 text-xs font-mono">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Fighter Names */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block ppv-sub text-xs text-[#d8b4fe] mb-1.5">
              FIGHTER 1 (PURPLE)
            </label>
            <input
              type="text"
              required
              placeholder="Name 1"
              value={personOne}
              onChange={(e) => setPersonOne(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-sm bg-black border-2 border-[#a855f7]/50 focus:border-[#a855f7] text-white placeholder-neutral-500 text-sm outline-none"
            />
          </div>

          <div>
            <label className="block ppv-sub text-xs text-[#39ff14] mb-1.5">
              FIGHTER 2 (GREEN)
            </label>
            <input
              type="text"
              required
              placeholder="Name 2"
              value={personTwo}
              onChange={(e) => setPersonTwo(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-sm bg-black border-2 border-[#39ff14]/50 focus:border-[#39ff14] text-white placeholder-neutral-500 text-sm outline-none"
            />
          </div>
        </div>

        {/* Simple Type Picker */}
        <div>
          <label className="block ppv-sub text-xs text-neutral-300 mb-2">
            BATTLE TYPE
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setCategory('Aura Battle')}
              className={`p-3.5 rounded-sm border-2 flex items-center justify-center gap-2 ppv-sub text-sm cursor-pointer transition-all ${
                category === 'Aura Battle'
                  ? 'bg-[#a855f7]/25 border-[#39ff14] text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                  : 'bg-black border-white/15 text-neutral-400 hover:border-white/40'
              }`}
            >
              <Zap className="w-4 h-4 text-[#39ff14]" />
              <span>AURA BATTLE</span>
            </button>

            <button
              type="button"
              onClick={() => setCategory('Mog Battle')}
              className={`p-3.5 rounded-sm border-2 flex items-center justify-center gap-2 ppv-sub text-sm cursor-pointer transition-all ${
                category === 'Mog Battle'
                  ? 'bg-[#39ff14]/20 border-[#39ff14] text-[#39ff14] shadow-[0_0_20px_rgba(57,255,20,0.3)]'
                  : 'bg-black border-white/15 text-neutral-400 hover:border-white/40'
              }`}
            >
              <Flame className="w-4 h-4 text-[#a855f7]" />
              <span>MOG BATTLE</span>
            </button>
          </div>
        </div>

        {/* Optional Note */}
        <div>
          <label className="block ppv-sub text-xs text-neutral-300 mb-1.5">
            NOTE (OPTIONAL)
          </label>
          <input
            type="text"
            placeholder="Reason or hype line..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-sm bg-black border border-white/20 focus:border-[#39ff14] text-white placeholder-neutral-500 text-sm outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="ppv-btn-green w-full py-3.5 rounded-sm text-base flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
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
