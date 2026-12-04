'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Announcement } from '@/types/database';
import { Bell, X, Sparkles, AlertTriangle } from 'lucide-react';
import { playUnlockSound } from '@/lib/sounds';

interface AnnouncementPopupProps {
  announcements: Announcement[];
}

export default function AnnouncementPopup({ announcements }: AnnouncementPopupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeAnnouncement = announcements[activeIdx] || announcements[0];

  useEffect(() => {
    if (!activeAnnouncement) return;
    try {
      const dismissed = sessionStorage.getItem(`aura_announcement_dismissed_${activeAnnouncement.id}`);
      if (!dismissed) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 700);
        return () => clearTimeout(timer);
      }
    } catch {
      setIsOpen(true);
    }
  }, [activeAnnouncement]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback click-outside dismiss for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        handleDismiss();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  });

  if (!activeAnnouncement) return null;

  const handleDismiss = () => {
    try {
      sessionStorage.setItem(`aura_announcement_dismissed_${activeAnnouncement.id}`, 'true');
    } catch {
      // ignore
    }
    setIsOpen(false);
  };

  const handleOpen = () => {
    playUnlockSound();
    setIsOpen(true);
  };

  const isUrgent = activeAnnouncement.priority === 'Urgent';

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        title="View School Announcements"
        className="fixed bottom-[max(0.875rem,env(safe-area-inset-bottom,0px))] right-[max(0.875rem,env(safe-area-inset-right,0px))] z-40 px-3.5 sm:px-4 py-2 min-h-[44px] rounded-sm bg-[#0b1c10] border-2 border-[#39ff14] hover:bg-[#14331d] text-white text-sm sm:text-base flex items-center gap-2 shadow-[4px_4px_0_#000,0_0_20px_rgba(57,255,20,0.4)] transition-all cursor-pointer active:scale-95"
      >
        <Bell className="w-4 h-4 text-[#39ff14]" />
        <span>ALERTS ({announcements.length})</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={handleDismiss}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="ppv-announcement-title"
        className="m-auto w-[min(94vw,32rem)] max-h-[85dvh] overflow-y-auto rounded-sm bg-[#0b0714] border-2 border-[#39ff14] p-0 text-white shadow-[8px_8px_0_#000,0_0_45px_rgba(168,85,247,0.45)]"
      >
        <div
          className={`h-2 w-full ${
            isUrgent ? 'bg-red-500' : 'bg-gradient-to-r from-[#a855f7] to-[#39ff14]'
          }`}
        />

        <div className="p-5 sm:p-8 relative">
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute top-3.5 right-3.5 p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-sm bg-black border border-white/25 text-white hover:border-[#39ff14] transition-colors cursor-pointer"
            aria-label="Close Announcement"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-4 pr-12">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs sm:text-sm border text-white ${
                isUrgent
                  ? 'bg-red-950 border-red-500'
                  : 'bg-black border-[#a855f7]'
              }`}
            >
              {isUrgent ? <AlertTriangle className="w-4 h-4 text-red-400" /> : <Bell className="w-4 h-4 text-[#39ff14]" />}
              {isUrgent ? 'URGENT BULLETIN' : 'ARENA BULLETIN'}
            </span>

            {activeAnnouncement.is_pinned && (
              <span className="text-xs sm:text-sm text-white flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#39ff14]" /> PINNED
              </span>
            )}
          </div>

          <h1 id="ppv-announcement-title" className="text-[clamp(1.6rem,1rem+3vw,2.5rem)] ppv-title mb-3 leading-tight text-balance">
            {activeAnnouncement.title}
          </h1>

          <div className="text-base sm:text-lg text-neutral-100 leading-relaxed max-h-60 overflow-y-auto pr-1 mb-6">
            {activeAnnouncement.message}
          </div>

          {announcements.length > 1 && (
            <div className="flex items-center justify-between text-base text-neutral-200 mb-4 pt-3 border-t border-white/15">
              <span>
                NOTICE {activeIdx + 1} OF {announcements.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={activeIdx === 0}
                  onClick={() => setActiveIdx((i) => i - 1)}
                  className="px-3 py-1 rounded-sm bg-black border border-white/25 text-white disabled:opacity-30 text-base cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={activeIdx === announcements.length - 1}
                  onClick={() => setActiveIdx((i) => i + 1)}
                  className="px-3 py-1 rounded-sm bg-black border border-white/25 text-white disabled:opacity-30 text-base cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleDismiss}
              autoFocus
              className="ppv-btn-green px-6 py-2.5 rounded-sm text-xl cursor-pointer w-full sm:w-auto"
            >
              GOT IT — ENTER ARENA
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
