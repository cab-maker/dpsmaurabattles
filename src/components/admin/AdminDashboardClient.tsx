'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Swords,
  Trophy,
  MapPin,
  Bell,
  Plus,
  CheckCircle,
  Trash2,
  Edit2,
  RefreshCw,
  ExternalLink,
  Calendar,
  Sparkles,
  LogOut,
  X,
} from 'lucide-react';
import { Battle, BattleCategory, Location, LeaderboardEntry, Announcement, AdminStats, Meme } from '@/types/database';
import { formatScheduledDate, toDatetimeLocal } from '@/lib/dateUtils';

export default function AdminDashboardClient() {
  const [activeTab, setActiveTab] = useState<'battles' | 'leaderboard' | 'announcements' | 'locations' | 'memes'>('battles');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [memes, setMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Direct Admin Create Battle Form
  const [createP1, setCreateP1] = useState('');
  const [createP2, setCreateP2] = useState('');
  const [createCat, setCreateCat] = useState<BattleCategory>('Aura Battle');
  const [createStatus, setCreateStatus] = useState<'Upcoming' | 'Live'>('Upcoming');
  const [isCreatingBattle, setIsCreatingBattle] = useState(false);

  // Modals State + Native Dialog Refs
  const [approvalModalBattle, setApprovalModalBattle] = useState<Battle | null>(null);
  const [approveLocationId, setApproveLocationId] = useState('');
  const [approveScheduledDate, setApproveScheduledDate] = useState('');
  const [approveStatus, setApproveStatus] = useState<'Upcoming' | 'Live'>('Upcoming');
  const approvalDialogRef = useRef<HTMLDialogElement>(null);

  const [winnerModalBattle, setWinnerModalBattle] = useState<Battle | null>(null);
  const [selectedWinner, setSelectedWinner] = useState('');
  const winnerDialogRef = useRef<HTMLDialogElement>(null);

  const [rescheduleBattle, setRescheduleBattle] = useState<Battle | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('');
  const [isSavingSchedule, setIsSavingSchedule] = useState(false);
  const rescheduleDialogRef = useRef<HTMLDialogElement>(null);

  // Quick Add Forms
  const [newLocName, setNewLocName] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentWins, setNewStudentWins] = useState(0);
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnMessage, setNewAnnMessage] = useState('');
  const [newAnnPriority, setNewAnnPriority] = useState<'Normal' | 'High' | 'Urgent'>('Normal');
  const [newAnnPinned, setNewAnnPinned] = useState(false);
  const [newMemeTitle, setNewMemeTitle] = useState('');
  const [newMemeImageUrl, setNewMemeImageUrl] = useState('');
  const [newMemeSubtitle, setNewMemeSubtitle] = useState('');

  // Sync React modal state with native <dialog> top-layer modal (MWG dialog guide)
  useEffect(() => {
    const dlg = approvalDialogRef.current;
    if (!dlg) return;
    if (approvalModalBattle && !dlg.open) dlg.showModal();
    if (!approvalModalBattle && dlg.open) dlg.close();
  }, [approvalModalBattle]);

  useEffect(() => {
    const dlg = winnerDialogRef.current;
    if (!dlg) return;
    if (winnerModalBattle && !dlg.open) dlg.showModal();
    if (!winnerModalBattle && dlg.open) dlg.close();
  }, [winnerModalBattle]);

  useEffect(() => {
    const dlg = rescheduleDialogRef.current;
    if (!dlg) return;
    if (rescheduleBattle && !dlg.open) dlg.showModal();
    if (!rescheduleBattle && dlg.open) dlg.close();
  }, [rescheduleBattle]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resStats, resBattles, resLocs, resLead, resAnn, resMemes] = await Promise.all([
        fetch('/api/admin/stats').then((r) => r.json()),
        fetch('/api/admin/battles').then((r) => r.json()),
        fetch('/api/admin/locations').then((r) => r.json()),
        fetch('/api/admin/leaderboard').then((r) => r.json()),
        fetch('/api/admin/announcements').then((r) => r.json()),
        fetch('/api/admin/memes').then((r) => r.json()),
      ]);

      if (resStats.stats) setStats(resStats.stats);
      if (resBattles.battles) setBattles(resBattles.battles);
      if (resLocs.locations) setLocations(resLocs.locations);
      if (resLead.leaderboard) setLeaderboard(resLead.leaderboard);
      if (resAnn.announcements) setAnnouncements(resAnn.announcements);
      if (resMemes?.memes) setMemes(resMemes.memes);
    } catch {
      showToast('Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    window.location.reload();
  };

  const handleCreateBattle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createP1.trim() || !createP2.trim()) return;
    setIsCreatingBattle(true);
    try {
      const res = await fetch('/api/admin/battles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          person_one: createP1.trim(),
          person_two: createP2.trim(),
          category: createCat,
          status: createStatus,
          location_id: locations[0]?.id || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not create battle');
      setCreateP1('');
      setCreateP2('');
      showToast('✓ Battle created!');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    } finally {
      setIsCreatingBattle(false);
    }
  };

  const confirmApproval = async () => {
    if (!approvalModalBattle) return;
    try {
      const res = await fetch('/api/admin/battles', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: approvalModalBattle.id,
          status: approveStatus,
          location_id: approveLocationId || null,
          scheduled_at: approveScheduledDate ? new Date(approveScheduledDate).toISOString() : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(`✓ Approved as ${approveStatus}!`);
      setApprovalModalBattle(null);
      fetchData();
    } catch (err: any) {
      showToast(err.message || 'Failed to approve');
    }
  };

  const updateBattleField = async (id: string, updates: Record<string, unknown>) => {
    try {
      const res = await fetch('/api/admin/battles', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...updates }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast('✓ Saved!');
      fetchData();
    } catch (err: any) {
      showToast(err.message || 'Update failed');
    }
  };

  const openRescheduleModal = (b: Battle) => {
    setRescheduleBattle(b);
    setRescheduleDate(toDatetimeLocal(b.scheduled_at));
  };

  const saveReschedule = async () => {
    if (!rescheduleBattle) return;
    setIsSavingSchedule(true);
    try {
      const newScheduledAt = rescheduleDate ? new Date(rescheduleDate).toISOString() : null;
      await updateBattleField(rescheduleBattle.id, { scheduled_at: newScheduledAt });
      setRescheduleBattle(null);
    } finally {
      setIsSavingSchedule(false);
    }
  };

  const setQuickPresetTime = (hours: number, minutes: number, daysFromNow = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + daysFromNow);
    d.setHours(hours, minutes, 0, 0);
    setRescheduleDate(toDatetimeLocal(d.toISOString()));
  };

  const deleteBattle = async (id: string) => {
    if (!confirm('Delete this battle?')) return;
    try {
      const res = await fetch(`/api/admin/battles?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('Battle deleted.');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const handleAwardWinner = async () => {
    if (!winnerModalBattle || !selectedWinner.trim()) return;
    try {
      const res = await fetch('/api/admin/battles', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: winnerModalBattle.id,
          action: 'complete_with_winner',
          winner_name: selectedWinner.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast(`🏆 ${selectedWinner} won! (+1 Win)`);
      setWinnerModalBattle(null);
      setSelectedWinner('');
      fetchData();
    } catch (err: any) {
      showToast(err.message || 'Failed to save winner');
    }
  };

  const revertCompletion = async (id: string) => {
    if (!confirm('Undo this win? (-1 Win from leaderboard)')) return;
    try {
      const res = await fetch('/api/admin/battles', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action: 'revert_completion' }),
      });
      if (!res.ok) throw new Error('Failed to undo');
      showToast('Win undone.');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const createStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    try {
      const res = await fetch('/api/admin/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_name: newStudentName.trim(), total_wins: newStudentWins }),
      });
      if (!res.ok) throw new Error('Failed to add person');
      setNewStudentName('');
      setNewStudentWins(0);
      showToast('✓ Added to rankings!');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const adjustStudentWin = async (id: string, action: 'increment_win' | 'decrement_win') => {
    try {
      await fetch('/api/admin/leaderboard', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, action }),
      });
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const deleteStudent = async (id: string) => {
    if (!confirm('Delete from rankings?')) return;
    try {
      await fetch(`/api/admin/leaderboard?id=${id}`, { method: 'DELETE' });
      showToast('Removed.');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const createAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle.trim() || !newAnnMessage.trim()) return;
    try {
      const res = await fetch('/api/admin/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newAnnTitle.trim(),
          message: newAnnMessage.trim(),
          priority: newAnnPriority,
          is_pinned: newAnnPinned,
        }),
      });
      if (!res.ok) throw new Error('Failed to post');
      setNewAnnTitle('');
      setNewAnnMessage('');
      setNewAnnPinned(false);
      showToast('✓ Popup posted!');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const togglePinAnnouncement = async (id: string, currentPin: boolean) => {
    try {
      await fetch('/api/admin/announcements', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, is_pinned: !currentPin }),
      });
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const deleteAnnouncement = async (id: string) => {
    if (!confirm('Delete popup?')) return;
    try {
      await fetch(`/api/admin/announcements?id=${id}`, { method: 'DELETE' });
      showToast('Deleted.');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const createLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocName.trim()) return;
    try {
      const res = await fetch('/api/admin/locations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newLocName.trim(), description: null }),
      });
      if (!res.ok) throw new Error('Failed to save spot');
      setNewLocName('');
      showToast('✓ Spot added!');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const deleteLocation = async (id: string) => {
    if (!confirm('Remove this spot?')) return;
    try {
      await fetch(`/api/admin/locations?id=${id}`, { method: 'DELETE' });
      showToast('Removed.');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const createMeme = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemeTitle.trim() || !newMemeImageUrl.trim()) return;
    try {
      const res = await fetch('/api/admin/memes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newMemeTitle.trim(),
          subtitle: newMemeSubtitle.trim() || null,
          image_url: newMemeImageUrl.trim(),
          caption: null,
          is_pinned: false,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      showToast('✓ Meme added!');
      setNewMemeTitle('');
      setNewMemeSubtitle('');
      setNewMemeImageUrl('');
      fetchData();
    } catch (err: any) {
      showToast(err.message || 'Failed to post meme');
    }
  };

  const deleteMeme = async (id: string) => {
    if (!confirm('Delete meme?')) return;
    try {
      const res = await fetch('/api/admin/memes', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error('Failed to delete');
      showToast('Meme removed.');
      fetchData();
    } catch (err: any) {
      showToast(err.message);
    }
  };

  const pendingBattles = battles.filter((b) => b.status === 'Pending');
  const activeAndLiveBattles = battles.filter((b) => b.status === 'Upcoming' || b.status === 'Live');
  const completedBattles = battles.filter((b) => b.status === 'Completed');

  const tabs = [
    { id: 'battles' as const, label: 'BATTLES', icon: Swords, badge: pendingBattles.length > 0 ? pendingBattles.length : undefined },
    { id: 'leaderboard' as const, label: 'WINNERS', icon: Trophy },
    { id: 'announcements' as const, label: 'POPUPS', icon: Bell },
    { id: 'locations' as const, label: 'SPOTS', icon: MapPin },
    { id: 'memes' as const, label: 'MEMES', icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-[#050408] pb-20 text-white relative overflow-x-hidden">
      {/* Subtle Stormy Backdrop */}
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-cover bg-center opacity-15 pointer-events-none"
        style={{ backgroundImage: "url('/ppv-storm-bg.jpg')" }}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-sm bg-[#39ff14] text-black ppv-sub text-xs shadow-[4px_4px_0_#000] border-2 border-white flex items-center gap-2">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Simple Top Bar */}
      <header className="border-b-2 border-[#a855f7]/60 bg-[#080510]/95 backdrop-blur-md px-4 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-7 h-7 text-[#39ff14] shrink-0" />
          <div>
            <h1 className="text-xl sm:text-2xl ppv-title">
              SIMPLE <span className="ppv-title-green">ADMIN</span>
            </h1>
            <p className="text-[11px] ppv-sub text-[#d8b4fe]">
              EASY BATTLES, DATES &amp; WINNERS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/battles"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black border border-[#a855f7]/60 text-white hover:border-[#39ff14] ppv-sub text-xs"
          >
            <span>SITE</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#39ff14]" />
          </Link>
          <button
            type="button"
            onClick={fetchData}
            title="Refresh"
            className="p-2 rounded-sm bg-black border border-white/20 text-neutral-300 hover:text-[#39ff14] cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-sm bg-red-950/70 border border-red-500 text-red-200 hover:bg-red-900 ppv-sub text-xs flex items-center gap-1 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>OUT</span>
          </button>
        </div>
      </header>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        
        {/* Only 3 Clear Big Numbers */}
        {stats && (
          <div className="grid grid-cols-3 gap-3">
            <div className="ppv-card p-4 rounded-sm text-center">
              <span className="ppv-sub text-[10px] sm:text-xs text-neutral-400">WAITING APPROVAL</span>
              <p className={`text-2xl sm:text-4xl font-black mt-1 ${stats.pendingSubmissions > 0 ? 'text-[#39ff14]' : 'text-white'}`}>
                {stats.pendingSubmissions}
              </p>
            </div>
            <div className="ppv-card p-4 rounded-sm text-center">
              <span className="ppv-sub text-[10px] sm:text-xs text-neutral-400">ACTIVE BATTLES</span>
              <p className="text-2xl sm:text-4xl font-black text-[#d8b4fe] mt-1">{stats.activeBattles}</p>
            </div>
            <div className="ppv-card p-4 rounded-sm text-center">
              <span className="ppv-sub text-[10px] sm:text-xs text-neutral-400">COMPLETED</span>
              <p className="text-2xl sm:text-4xl font-black text-white mt-1">{stats.completedBattles}</p>
            </div>
          </div>
        )}

        {/* Single-Row Scrollable Tab Bar (WCAG non-color underline + aria-selected per MWG) */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex items-center gap-2 border-b-2 border-white/15 pb-3 overflow-x-auto"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-sm ppv-sub text-xs sm:text-sm cursor-pointer transition-colors border-b-[3px] ${
                  isSelected
                    ? 'bg-[#a855f7]/25 text-[#39ff14] border-[#39ff14]'
                    : 'bg-black/60 text-neutral-300 border-transparent hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span className="px-1.5 py-0.5 rounded-sm bg-[#39ff14] text-black text-[10px] not-italic font-black">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ================= TAB 1: BATTLES (DEAD SIMPLE) ================= */}
        {activeTab === 'battles' && (
          <div className="space-y-8">
            
            {/* 1. Quick 1-Row Create Battle Bar */}
            <form onSubmit={handleCreateBattle} className="ppv-card p-4 rounded-sm space-y-3">
              <span className="ppv-sub text-xs text-[#39ff14] block">+ QUICK CREATE BATTLE</span>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="Person 1"
                  value={createP1}
                  onChange={(e) => setCreateP1(e.target.value)}
                  className="px-3 py-2 rounded-sm bg-black border border-[#a855f7]/50 text-sm text-white outline-none focus:border-[#39ff14]"
                />
                <input
                  type="text"
                  required
                  placeholder="Person 2"
                  value={createP2}
                  onChange={(e) => setCreateP2(e.target.value)}
                  className="px-3 py-2 rounded-sm bg-black border border-[#39ff14]/50 text-sm text-white outline-none focus:border-[#39ff14]"
                />
                <select
                  value={createCat}
                  onChange={(e) => setCreateCat(e.target.value as BattleCategory)}
                  className="px-3 py-2 rounded-sm bg-black border border-white/20 text-xs text-white outline-none"
                >
                  <option value="Aura Battle">Aura Battle</option>
                  <option value="Mog Battle">Mog Battle</option>
                </select>
                <select
                  value={createStatus}
                  onChange={(e) => setCreateStatus(e.target.value as 'Upcoming' | 'Live')}
                  className="px-3 py-2 rounded-sm bg-black border border-white/20 text-xs text-white outline-none"
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Live">● LIVE NOW</option>
                </select>
                <button
                  type="submit"
                  disabled={isCreatingBattle}
                  className="ppv-btn-green px-4 py-2 rounded-sm text-xs flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isCreatingBattle ? 'ADDING...' : 'CREATE'}</span>
                </button>
              </div>
            </form>

            {/* 2. Pending Requests Queue */}
            {pendingBattles.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-xl ppv-title text-[#39ff14]">
                  NEW REQUESTS ({pendingBattles.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingBattles.map((b) => (
                    <div key={b.id} className="ppv-card p-5 rounded-sm border-[#39ff14]/60 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="ppv-sub text-[#d8b4fe]">{b.category}</span>
                          <span className="text-neutral-400 font-mono text-[11px]">
                            {new Date(b.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-xl ppv-sub text-white">
                          {b.person_one} <span className="text-[#39ff14]">VS</span> {b.person_two}
                        </p>
                        {b.description && (
                          <p className="text-xs text-neutral-300 mt-1 italic">&ldquo;{b.description}&rdquo;</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            setApprovalModalBattle(b);
                            setApproveLocationId(locations[0]?.id || '');
                            setApproveStatus('Upcoming');
                            setApproveScheduledDate('');
                          }}
                          className="ppv-btn-green flex-1 py-2 rounded-sm text-xs cursor-pointer"
                        >
                          ✓ APPROVE &amp; PICK DATE
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteBattle(b.id)}
                          className="px-3 py-2 rounded-sm bg-red-950/70 border border-red-500 text-red-200 hover:bg-red-900 ppv-sub text-xs cursor-pointer"
                        >
                          REJECT
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Active Battles Table (Scrollable accessible container per MWG) */}
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl ppv-title">
                LIVE &amp; UPCOMING ({activeAndLiveBattles.length})
              </h2>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="active-battles-caption"
                className="table-wrapper ppv-card rounded-sm"
              >
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <caption id="active-battles-caption" className="sr-only">
                    Active Aura Battles
                  </caption>
                  <thead className="sticky top-0 bg-[#120b21] border-b-2 border-[#a855f7]/60 ppv-sub text-[11px] text-[#d8b4fe]">
                    <tr>
                      <th scope="col" className="px-4 py-3">Matchup</th>
                      <th scope="col" className="px-4 py-3">Status</th>
                      <th scope="col" className="px-4 py-3">Spot</th>
                      <th scope="col" className="px-4 py-3">Date</th>
                      <th scope="col" className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {activeAndLiveBattles.length > 0 ? activeAndLiveBattles.map((b) => (
                      <tr key={b.id} className="hover:bg-white/[0.03]">
                        <td className="px-4 py-3.5">
                          <p className="ppv-sub text-base text-white whitespace-nowrap">
                            {b.person_one} <span className="text-[#39ff14]">VS</span> {b.person_two}
                          </p>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-[10px] ppv-sub text-[#d8b4fe]">{b.category}</span>
                            {b.scheduled_at && (
                              <span className="text-[10px] font-mono text-[#39ff14]">
                                • {formatScheduledDate(b.scheduled_at)}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <select
                            value={b.status}
                            onChange={(e) => updateBattleField(b.id, { status: e.target.value })}
                            aria-label="Status"
                            className="bg-black border border-[#a855f7]/50 text-xs text-white rounded-sm px-2.5 py-1.5 outline-none font-bold"
                          >
                            <option value="Upcoming">Upcoming</option>
                            <option value="Live">● LIVE</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>

                        <td className="px-4 py-3.5">
                          <select
                            value={b.location_id || ''}
                            onChange={(e) => updateBattleField(b.id, { location_id: e.target.value || null })}
                            aria-label="Spot"
                            className="bg-black border border-white/20 text-xs text-neutral-200 rounded-sm px-2.5 py-1.5 outline-none"
                          >
                            <option value="">No Spot</option>
                            {locations.map((loc) => (
                              <option key={loc.id} value={loc.id}>{loc.name}</option>
                            ))}
                          </select>
                        </td>

                        <td className="px-4 py-3.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => openRescheduleModal(b)}
                            className="px-3 py-1.5 rounded-sm bg-black hover:bg-[#1a0d2e] border border-[#a855f7]/60 text-xs font-semibold text-[#39ff14] flex items-center gap-1.5 cursor-pointer"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{b.scheduled_at ? formatScheduledDate(b.scheduled_at) : 'Set Date'}</span>
                            <Edit2 className="w-3 h-3 text-neutral-400" />
                          </button>
                        </td>

                        <td className="px-4 py-3.5 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setWinnerModalBattle(b);
                              setSelectedWinner(b.person_one);
                            }}
                            className="ppv-btn-green px-3 py-1.5 rounded-sm text-xs cursor-pointer"
                          >
                            PICK WINNER 🏆
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteBattle(b.id)}
                            className="p-1.5 rounded-sm text-red-400 hover:bg-red-500/20 cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 inline" />
                          </button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-xs text-neutral-400">
                          No active battles. Create one above!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 4. Completed Archive (Collapsed cleanly to keep admin uncluttered) */}
            {completedBattles.length > 0 && (
              <details className="ppv-card rounded-sm p-4">
                <summary className="ppv-sub text-sm text-neutral-300 cursor-pointer select-none flex items-center justify-between">
                  <span>FINISHED BATTLES ARCHIVE ({completedBattles.length}) — CLICK TO EXPAND</span>
                </summary>
                <div className="mt-4 divide-y divide-white/10">
                  {completedBattles.map((b) => (
                    <div key={b.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="ppv-sub text-sm text-white">
                          {b.person_one} vs {b.person_two}
                        </p>
                        <span className="text-xs text-[#39ff14] font-bold">
                          Winner: {b.winner_name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openRescheduleModal(b)}
                          className="px-2.5 py-1 rounded-sm bg-black border border-white/20 text-xs text-neutral-300 hover:text-white cursor-pointer"
                        >
                          Edit Date
                        </button>
                        <button
                          type="button"
                          onClick={() => revertCompletion(b.id)}
                          className="px-2.5 py-1 rounded-sm bg-black border border-white/20 text-xs text-neutral-300 hover:text-white cursor-pointer"
                        >
                          Undo Win
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteBattle(b.id)}
                          className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-sm cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </details>
            )}

          </div>
        )}

        {/* ================= TAB 2: WINNERS (SIMPLE LEADERBOARD) ================= */}
        {activeTab === 'leaderboard' && (
          <div className="space-y-6">
            <form onSubmit={createStudent} className="ppv-card p-4 rounded-sm flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                placeholder="Student Name"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-sm bg-black border border-[#a855f7]/50 text-sm text-white outline-none focus:border-[#39ff14]"
              />
              <input
                type="number"
                min="0"
                placeholder="Wins"
                value={newStudentWins}
                onChange={(e) => setNewStudentWins(Number(e.target.value))}
                className="w-24 px-3 py-2.5 rounded-sm bg-black border border-white/20 text-sm text-white outline-none"
              />
              <button type="submit" className="ppv-btn-green px-5 py-2.5 rounded-sm text-xs cursor-pointer">
                + ADD WINNER
              </button>
            </form>

            <div className="ppv-card rounded-sm divide-y divide-white/10">
              {leaderboard.map((student, idx) => (
                <div key={student.id} className="p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-[#a855f7]">#{idx + 1}</span>
                    <span className="ppv-sub text-lg text-white">{student.student_name}</span>
                    <span className="text-base font-black text-[#39ff14] ml-2">{student.total_wins} Wins</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => adjustStudentWin(student.id, 'increment_win')}
                      className="px-3 py-1 rounded-sm bg-[#39ff14] text-black font-black text-xs cursor-pointer"
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustStudentWin(student.id, 'decrement_win')}
                      className="px-3 py-1 rounded-sm bg-black border border-white/20 text-white font-bold text-xs cursor-pointer"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteStudent(student.id)}
                      className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: POPUPS (ANNOUNCEMENTS) ================= */}
        {activeTab === 'announcements' && (
          <div className="space-y-6">
            <form onSubmit={createAnnouncement} className="ppv-card p-5 rounded-sm space-y-3">
              <h2 className="text-xl ppv-title">NEW POPUP NOTICE</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Title"
                  value={newAnnTitle}
                  onChange={(e) => setNewAnnTitle(e.target.value)}
                  className="px-4 py-2.5 rounded-sm bg-black border border-[#a855f7]/50 text-sm text-white outline-none focus:border-[#39ff14]"
                />
                <select
                  value={newAnnPriority}
                  onChange={(e) => setNewAnnPriority(e.target.value as 'Normal' | 'High' | 'Urgent')}
                  className="px-4 py-2.5 rounded-sm bg-black border border-white/20 text-sm text-white outline-none"
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High (Green)</option>
                  <option value="Urgent">Urgent (Red)</option>
                </select>
              </div>
              <textarea
                rows={2}
                required
                placeholder="Popup message..."
                value={newAnnMessage}
                onChange={(e) => setNewAnnMessage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-sm bg-black border border-white/20 text-sm text-white outline-none resize-none"
              />
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-neutral-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newAnnPinned}
                    onChange={(e) => setNewAnnPinned(e.target.checked)}
                  />
                  <span>Pin First</span>
                </label>
                <button type="submit" className="ppv-btn-green px-5 py-2 rounded-sm text-xs cursor-pointer">
                  POST POPUP
                </button>
              </div>
            </form>

            <div className="space-y-3">
              {announcements.map((ann) => (
                <div key={ann.id} className="ppv-card p-4 rounded-sm flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] ppv-sub text-[#39ff14]">
                      {ann.priority} {ann.is_pinned ? '• PINNED' : ''}
                    </span>
                    <h4 className="ppv-sub text-lg text-white">{ann.title}</h4>
                    <p className="text-xs text-neutral-300 mt-1">{ann.message}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => togglePinAnnouncement(ann.id, ann.is_pinned)}
                      className="px-3 py-1 rounded-sm bg-black border border-white/20 text-xs font-bold cursor-pointer"
                    >
                      {ann.is_pinned ? 'Unpin' : 'Pin'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteAnnouncement(ann.id)}
                      className="p-2 text-red-400 hover:bg-red-500/20 rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: SPOTS (LOCATIONS) ================= */}
        {activeTab === 'locations' && (
          <div className="space-y-6">
            <form onSubmit={createLocation} className="ppv-card p-4 rounded-sm flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                required
                placeholder="New Spot Name (e.g. Courtyard, Basketball Court)"
                value={newLocName}
                onChange={(e) => setNewLocName(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-sm bg-black border border-[#a855f7]/50 text-sm text-white outline-none focus:border-[#39ff14]"
              />
              <button type="submit" className="ppv-btn-green px-5 py-2.5 rounded-sm text-xs cursor-pointer">
                + ADD SPOT
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {locations.map((loc) => (
                <div key={loc.id} className="ppv-card p-4 rounded-sm flex items-center justify-between">
                  <span className="ppv-sub text-lg text-white">{loc.name}</span>
                  <button
                    type="button"
                    onClick={() => deleteLocation(loc.id)}
                    className="p-1.5 text-red-400 hover:bg-red-500/20 rounded-sm cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 5: MEMES & GIFS ================= */}
        {activeTab === 'memes' && (
          <div className="space-y-6">
            <form onSubmit={createMeme} className="ppv-card p-5 rounded-sm space-y-3">
              <h2 className="text-xl ppv-title">ADD MEME OR GIF</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Title"
                  value={newMemeTitle}
                  onChange={(e) => setNewMemeTitle(e.target.value)}
                  className="px-4 py-2.5 rounded-sm bg-black border border-[#a855f7]/50 text-sm text-white outline-none"
                />
                <input
                  type="text"
                  placeholder="Subtitle (optional)"
                  value={newMemeSubtitle}
                  onChange={(e) => setNewMemeSubtitle(e.target.value)}
                  className="px-4 py-2.5 rounded-sm bg-black border border-white/20 text-sm text-white outline-none"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Direct Image / GIF URL (e.g. https://media1.tenor.com/...)"
                value={newMemeImageUrl}
                onChange={(e) => setNewMemeImageUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-sm bg-black border border-white/20 text-xs font-mono text-white outline-none"
              />
              <button type="submit" className="ppv-btn-green px-6 py-2.5 rounded-sm text-xs cursor-pointer">
                + POST TO CAROUSEL
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {memes.map((m) => (
                <div key={m.id} className="ppv-card p-4 rounded-sm flex items-center justify-between gap-4">
                  <div className="w-16 h-16 rounded-sm overflow-hidden bg-black border border-[#a855f7]/50 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.image_url} alt={m.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="ppv-sub text-base text-white truncate">{m.title}</h4>
                    {m.subtitle && <p className="text-xs text-[#39ff14] truncate">{m.subtitle}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteMeme(m.id)}
                    className="p-2 text-red-400 hover:bg-red-500/20 rounded-sm cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ================= NATIVE <dialog>: APPROVE BATTLE ================= */}
      <dialog
        ref={approvalDialogRef}
        onClose={() => setApprovalModalBattle(null)}
        aria-labelledby="approve-dlg-title"
        className="m-auto w-[min(92vw,28rem)] rounded-sm bg-[#0b0714] border-2 border-[#39ff14] p-6 text-white shadow-[8px_8px_0_#000]"
      >
        {approvalModalBattle && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 id="approve-dlg-title" className="text-2xl ppv-title">
                APPROVE MATCH
              </h1>
              <button
                type="button"
                onClick={() => setApprovalModalBattle(null)}
                className="p-1 text-neutral-400 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="ppv-sub text-lg text-[#39ff14]">
              {approvalModalBattle.person_one} VS {approvalModalBattle.person_two}
            </p>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setApproveStatus('Upcoming')}
                className={`py-2 px-3 rounded-sm ppv-sub text-xs border-2 cursor-pointer ${
                  approveStatus === 'Upcoming' ? 'bg-[#a855f7] border-white text-white' : 'bg-black border-white/20 text-neutral-400'
                }`}
              >
                UPCOMING
              </button>
              <button
                type="button"
                onClick={() => setApproveStatus('Live')}
                className={`py-2 px-3 rounded-sm ppv-sub text-xs border-2 cursor-pointer ${
                  approveStatus === 'Live' ? 'bg-[#39ff14] border-white text-black' : 'bg-black border-white/20 text-neutral-400'
                }`}
              >
                ● LIVE NOW
              </button>
            </div>

            <select
              value={approveLocationId}
              onChange={(e) => setApproveLocationId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-sm bg-black border border-white/20 text-xs text-white"
            >
              <option value="">Select Spot</option>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.id}>{loc.name}</option>
              ))}
            </select>

            <input
              type="datetime-local"
              value={approveScheduledDate}
              onChange={(e) => setApproveScheduledDate(e.target.value)}
              className="w-full px-3 py-2.5 rounded-sm bg-black border border-white/20 text-xs text-white"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setApprovalModalBattle(null)}
                className="px-4 py-2 text-xs text-neutral-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmApproval}
                className="ppv-btn-green px-5 py-2 rounded-sm text-xs cursor-pointer"
              >
                APPROVE NOW
              </button>
            </div>
          </div>
        )}
      </dialog>

      {/* ================= NATIVE <dialog>: PICK WINNER ================= */}
      <dialog
        ref={winnerDialogRef}
        onClose={() => setWinnerModalBattle(null)}
        aria-labelledby="winner-dlg-title"
        className="m-auto w-[min(92vw,26rem)] rounded-sm bg-[#0b0714] border-2 border-[#39ff14] p-6 text-white shadow-[8px_8px_0_#000]"
      >
        {winnerModalBattle && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 id="winner-dlg-title" className="text-2xl ppv-title">
                PICK WINNER
              </h1>
              <button
                type="button"
                onClick={() => setWinnerModalBattle(null)}
                className="p-1 text-neutral-400 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              {[winnerModalBattle.person_one, winnerModalBattle.person_two].map((person) => (
                <button
                  key={person}
                  type="button"
                  onClick={() => setSelectedWinner(person)}
                  className={`w-full flex items-center justify-between p-4 rounded-sm border-2 ppv-sub text-base cursor-pointer ${
                    selectedWinner === person
                      ? 'border-[#39ff14] bg-[#39ff14]/20 text-[#39ff14]'
                      : 'border-white/15 bg-black text-neutral-300'
                  }`}
                >
                  <span>{person}</span>
                  {selectedWinner === person && <CheckCircle className="w-5 h-5 text-[#39ff14]" />}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setWinnerModalBattle(null)}
                className="px-4 py-2 text-xs text-neutral-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAwardWinner}
                className="ppv-btn-green px-5 py-2 rounded-sm text-xs cursor-pointer"
              >
                SAVE WINNER 🏆
              </button>
            </div>
          </div>
        )}
      </dialog>

      {/* ================= NATIVE <dialog>: EDIT MATCH DATE ================= */}
      <dialog
        ref={rescheduleDialogRef}
        onClose={() => setRescheduleBattle(null)}
        aria-labelledby="date-dlg-title"
        className="m-auto w-[min(92vw,28rem)] rounded-sm bg-[#0b0714] border-2 border-[#a855f7] p-6 text-white shadow-[8px_8px_0_#000]"
      >
        {rescheduleBattle && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 id="date-dlg-title" className="text-2xl ppv-title">
                CHANGE DATE
              </h1>
              <button
                type="button"
                onClick={() => setRescheduleBattle(null)}
                className="p-1 text-neutral-400 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="ppv-sub text-base text-[#39ff14]">
              {rescheduleBattle.person_one} VS {rescheduleBattle.person_two}
            </p>

            <input
              type="datetime-local"
              value={rescheduleDate}
              onChange={(e) => setRescheduleDate(e.target.value)}
              className="w-full px-3 py-2.5 rounded-sm bg-black border-2 border-[#a855f7]/60 text-xs text-white"
            />

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setQuickPresetTime(14, 30, 0)}
                className="py-2 rounded-sm bg-black border border-white/20 text-xs hover:border-[#39ff14] cursor-pointer"
              >
                Today 2:30 PM
              </button>
              <button
                type="button"
                onClick={() => setQuickPresetTime(15, 30, 0)}
                className="py-2 rounded-sm bg-black border border-white/20 text-xs hover:border-[#39ff14] cursor-pointer"
              >
                Today 3:30 PM
              </button>
              <button
                type="button"
                onClick={() => setQuickPresetTime(12, 0, 1)}
                className="py-2 rounded-sm bg-black border border-white/20 text-xs hover:border-[#39ff14] cursor-pointer"
              >
                Tomorrow 12 PM
              </button>
              <button
                type="button"
                onClick={() => setRescheduleDate('')}
                className="py-2 rounded-sm bg-red-950/60 border border-red-500 text-xs text-red-200 cursor-pointer"
              >
                Clear (TBA)
              </button>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRescheduleBattle(null)}
                className="px-4 py-2 text-xs text-neutral-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveReschedule}
                disabled={isSavingSchedule}
                className="ppv-btn-green px-5 py-2 rounded-sm text-xs cursor-pointer"
              >
                {isSavingSchedule ? 'SAVING...' : 'SAVE DATE'}
              </button>
            </div>
          </div>
        )}
      </dialog>

    </div>
  );
}
