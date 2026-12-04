'use client';

import React from 'react';
import Link from 'next/link';
import { Play, ExternalLink, Sparkles, BookOpen, ArrowRight } from 'lucide-react';

interface AuraVideoSectionProps {
  compact?: boolean;
}

export default function AuraVideoSection({ compact = false }: AuraVideoSectionProps) {
  return (
    <div
      id="aura-video-briefing"
      className="ppv-card rounded-sm p-6 sm:p-10 relative overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-black border border-[#a855f7] text-[#d8b4fe] ppv-sub text-xs">
          <BookOpen className="w-3.5 h-3.5 text-[#39ff14]" />
          <span>OFFICIAL VIDEO SYLLABUS</span>
        </div>

        <a
          href="https://www.youtube.com/watch?v=5ctTVpQstC0"
          target="_blank"
          rel="noopener noreferrer"
          className="ppv-btn-green px-4 py-1.5 rounded-sm text-xs inline-flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5 fill-black" />
          <span>OPEN ON YOUTUBE</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col space-y-3">
          <div className="relative aspect-video w-full rounded-sm overflow-hidden border-2 border-[#a855f7] shadow-[0_0_30px_rgba(168,85,247,0.3)] bg-black">
            <div
              className="absolute inset-0 bg-cover bg-center pointer-events-none opacity-40"
              style={{ backgroundImage: `url('https://i.ytimg.com/vi/5ctTVpQstC0/hqdefault.jpg')` }}
            />
            <iframe
              src="https://www.youtube.com/embed/5ctTVpQstC0?rel=0&modestbranding=1"
              title="Lessons in Meme Culture — Aura Farm Battles Are Here"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full border-0 absolute inset-0 z-10"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between text-xs text-neutral-300 font-mono">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#39ff14]" />
              <strong>Lessons in Meme Culture</strong>
            </span>
            <a
              href="https://www.youtube.com/watch?v=5ctTVpQstC0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#39ff14] hover:underline font-bold"
            >
              Direct Link (5ctTVpQstC0) ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-3xl sm:text-4xl ppv-title">
            AURA FARM <span className="ppv-title-green">BATTLES</span>
          </h3>
          <p className="text-sm text-neutral-300 leading-relaxed">
            How hallway standoffs, poise checks, and +1,000,000 aura points turned into campus PPV battles.
          </p>

          {!compact && (
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/battles" className="ppv-btn-green px-5 py-2.5 rounded-sm text-xs inline-flex items-center gap-1.5">
                <span>GO TO BATTLES</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link href="/gc" className="ppv-btn-purple px-5 py-2.5 rounded-sm text-xs">
                DISCUSS IN /GC
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
