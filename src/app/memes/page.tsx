import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getPublicMemes } from '@/lib/db';
import CircularCarousel, { CarouselItem } from '@/components/CircularCarousel';
import AuraVideoSection from '@/components/AuraVideoSection';
import { AlertTriangle, Sparkles, ArrowRight, Play, ExternalLink } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

export const metadata = {
  title: 'Meme Vault & Hypergamy Directive — Aura Battles',
  description: 'Official Aura Battles Corp position on hypergamy, video briefing, and 3D meme carousel.',
};

export default async function MemesPage() {
  const memes = await getPublicMemes();

  const carouselItems: CarouselItem[] = memes.map((m) => ({
    src: m.image_url,
    alt: m.title,
    title: m.title,
    subtitle: m.subtitle || m.caption || undefined,
  }));

  if (!carouselItems.some((item) => item.src.includes('hypergamy'))) {
    carouselItems.unshift({
      src: '/memes/hypergamy.png',
      alt: 'Hypergamy Diagram',
      title: 'Hypergamy Is Bad',
      subtitle: 'Aura Battles Corp Is Strictly Against It',
    });
  }

  if (!carouselItems.some((item) => item.src.includes('5ctTVpQstC0'))) {
    carouselItems.unshift({
      src: 'https://i.ytimg.com/vi/5ctTVpQstC0/hqdefault.jpg',
      alt: 'Aura Farm Battles Are Here - Lessons in Meme Culture',
      title: 'Aura Farm Battles Video',
      subtitle: 'Official Lore by Lessons in Meme Culture',
    });
  }

  return (
    <div className="relative min-h-screen bg-[#050408] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
      />
      <div aria-hidden="true" className="fixed inset-0 bg-gradient-to-b from-[#050408]/60 via-[#050408]/85 to-[#050408] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        
        {/* Top Jump Banner */}
        <div className="ppv-card p-4 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-white">
            <span className="px-2 py-0.5 rounded-sm bg-[#39ff14] text-black ppv-sub text-[10px] shrink-0">
              VIDEO LORE
            </span>
            <span className="ppv-sub text-sm">
              LESSONS IN MEME CULTURE — AURA FARM BATTLES
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#aura-video-briefing"
              className="ppv-btn-green px-4 py-1.5 rounded-sm text-xs flex items-center gap-1"
            >
              <Play className="w-3 h-3 fill-black" />
              <span>WATCH VIDEO</span>
            </a>
            <a
              href="https://www.youtube.com/watch?v=5ctTVpQstC0"
              target="_blank"
              rel="noopener noreferrer"
              className="ppv-btn-purple px-3.5 py-1.5 rounded-sm text-xs flex items-center gap-1"
            >
              <span>YOUTUBE</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* HYPERGAMY IS BAD */}
        <section className="ppv-card rounded-sm p-6 sm:p-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-black border border-[#39ff14] ppv-sub text-[11px] text-[#39ff14] mb-5">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>ARENA RULE #001</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-4xl sm:text-6xl ppv-title">
                HYPERGAMY <span className="ppv-title-green">IS BAD.</span>
              </h1>
              <p className="ppv-sub text-sm sm:text-base text-[#d8b4fe]">
                AURA BATTLES CORP IS STRICTLY AGAINST HYPERGAMY.
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-xl">
                Aura is earned fairly face-to-face on the fight card—never skewed 80/20 hype. Respect all challengers.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link href="/battles" className="ppv-btn-green px-5 py-2.5 rounded-sm text-xs inline-flex items-center gap-1.5">
                  <span>FIGHT CARD</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/submit" className="ppv-btn-purple px-5 py-2.5 rounded-sm text-xs">
                  BOOK A BATTLE
                </Link>
              </div>
            </div>

            {/* White High-Contrast Card so diagram arrows stay crisp & readable */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[290px] rounded-sm p-5 bg-white border-4 border-[#a855f7] shadow-[6px_6px_0_#000,0_0_25px_rgba(168,85,247,0.4)] flex flex-col items-center">
                <span className="text-[11px] font-black text-black uppercase tracking-wider mb-2">
                  Figure 1.0: Hypergamic Skew
                </span>
                <div className="relative w-full aspect-[1/2] bg-white">
                  <Image
                    src="/memes/hypergamy.png"
                    alt="Hypergamy Diagram"
                    fill
                    priority
                    className="object-contain"
                    sizes="290px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* YouTube Video Section */}
        <section>
          <AuraVideoSection />
        </section>

        {/* 3D Meme Carousel */}
        <section className="ppv-card rounded-sm p-6 sm:p-10">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-white/15">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[#39ff14] ppv-sub text-xs mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>3D INTERACTIVE CAROUSEL</span>
              </div>
              <h2 className="text-3xl sm:text-4xl ppv-title">MEME ORBIT</h2>
            </div>

            <Link href="/admin" className="ppv-btn-purple px-4 py-2 rounded-sm text-xs">
              ADMIN ADD MEMES
            </Link>
          </div>

          <div className="w-full h-[460px] sm:h-[540px] relative select-none">
            <CircularCarousel
              items={carouselItems}
              preset="cylinder"
              intro="rise"
              cardWidth={230}
              aspectRatio={1}
              speed={13}
              captions={true}
              draggable={true}
              pauseOnHover={true}
              fadeColor="#0a0812"
            />
          </div>
        </section>

      </div>
    </div>
  );
}
