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
  const isHigh = activeAnnouncement.priority === 'High';

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        title="View School Announcements"
        className="fixed bottom-5 right-5 z-40 px-4 py-2 rounded-sm bg-[#0c0816]/95 border-2 border-[#39ff14] hover:bg-[#39ff14] hover:text-black text-white ppv-sub text-xs flex items-center gap-2 shadow-[4px_4px_0_#000,0_0_20px_rgba(57,255,20,0.4)] transition-all cursor-pointer active:scale-95"
      >
        <Bell className="w-3.5 h-3.5 text-[#a855f7]" />
        <span>ALERTS ({announcements.length})</span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={handleDismiss}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="ppv-announcement-title"
        className="m-auto w-[min(92vw,32rem)] rounded-sm bg-[#0b0714] border-2 border-[#39ff14] p-0 text-white shadow-[8px_8px_0_#000,0_0_50px_rgba(168,85,247,0.45)] overflow-hidden"
      >
        <div
          className={`h-2 w-full ${
            isUrgent ? 'bg-red-500' : isHigh ? 'bg-[#39ff14]' : 'bg-[#a855f7]'
          }`}
        />

        <div className="p-6 sm:p-8 relative">
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute top-4 right-4 p-2 rounded-sm bg-black border border-white/20 text-neutral-300 hover:text-[#39ff14] hover:border-[#39ff14] transition-colors cursor-pointer"
            aria-label="Close Announcement"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 mb-4 pr-10">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm ppv-sub text-[11px] border ${
                isUrgent
                  ? 'bg-red-950 text-red-300 border-red-500'
                  : 'bg-[#a855f7]/20 text-[#d8b4fe] border-[#a855f7]'
              }`}
            >
              {isUrgent ? <AlertTriangle className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
              {isUrgent ? 'URGENT BULLETIN' : 'ARENA BULLETIN'}
            </span>

            {activeAnnouncement.is_pinned && (
              <span className="text-[11px] ppv-sub text-[#39ff14] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> PINNED
              </span>
            )}
          </div>

          <h1 id="ppv-announcement-title" className="text-2xl sm:text-3xl ppv-title mb-3 leading-tight">
            {activeAnnouncement.title}
          </h1>

          <div className="text-sm text-neutral-200 leading-relaxed max-h-60 overflow-y-auto pr-1 mb-6 font-medium">
            {activeAnnouncement.message}
          </div>

          {announcements.length > 1 && (
            <div className="flex items-center justify-between text-xs text-neutral-400 mb-4 pt-3 border-t border-white/10">
              <span className="ppv-sub">
                NOTICE {activeIdx + 1} OF {announcements.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={activeIdx === 0}
                  onClick={() => setActiveIdx((i) => i - 1)}
                  className="px-3 py-1 rounded-sm bg-black border border-white/20 text-white disabled:opacity-30 ppv-sub text-xs cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={activeIdx === announcements.length - 1}
                  onClick={() => setActiveIdx((i) => i + 1)}
                  className="px-3 py-1 rounded-sm bg-black border border-white/20 text-white disabled:opacity-30 ppv-sub text-xs cursor-pointer"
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
              className="ppv-btn-green px-6 py-2.5 rounded-sm text-sm cursor-pointer w-full sm:w-auto"
            >
              GOT IT — ENTER ARENA
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
