'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ArrowRight, Loader2 } from 'lucide-react';

export default function AdminLoginForm({ onLoginSuccess }: { onLoginSuccess?: () => void }) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Wrong password');
      }

      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ppv-card rounded-sm p-8 sm:p-10 max-w-md w-full mx-auto">
      <div className="text-center mb-6">
        <div className="w-14 h-14 rounded-sm bg-black border-2 border-[#39ff14] mx-auto mb-4 flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.3)]">
          <Lock className="w-6 h-6 text-[#39ff14]" />
        </div>
        <h1 className="text-3xl ppv-title">ADMIN PANEL</h1>
        <p className="ppv-sub text-xs text-[#d8b4fe] mt-1">
          ENTER MASTER PASS TO MANAGE BATTLES
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-sm bg-red-950/60 border border-red-500 text-red-200 text-xs font-mono">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block ppv-sub text-xs text-neutral-300 mb-1.5">
            PASSWORD
          </label>
          <input
            type="password"
            required
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-sm bg-black border-2 border-[#a855f7]/50 text-white placeholder-neutral-500 text-sm focus:border-[#39ff14] outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="ppv-btn-green w-full py-3 rounded-sm text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <span>ENTER ADMIN</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
