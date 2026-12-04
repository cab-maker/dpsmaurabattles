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
    <div className="ppv-card rounded-sm p-8 sm:p-10 max-w-md w-full mx-auto animate-ppv-enter">
      <div className="text-center mb-6">
        <div className="w-14 h-14 rounded-sm bg-black border-2 border-[#39ff14] mx-auto mb-4 flex items-center justify-center shadow-[0_0_20px_rgba(57,255,20,0.3)] animate-ppv-float">
          <Lock className="w-6 h-6 text-[#39ff14]" />
        </div>
        <h1 className="text-4xl ppv-title">ADMIN PANEL</h1>
        <p className="text-base text-neutral-200 mt-1">
          ENTER MASTER PASS TO MANAGE BATTLES
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded-sm bg-red-950/70 border border-red-500 text-white text-base">
          {error}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-base text-white mb-1.5">
            PASSWORD
          </label>
          <input
            type="password"
            required
            placeholder="••••••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-sm bg-black border-2 border-[#a855f7]/60 text-white placeholder-neutral-400 text-lg focus:border-[#39ff14] outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="ppv-btn-green w-full py-3 rounded-sm text-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <span>ENTER ADMIN</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
