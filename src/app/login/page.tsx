'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { COLLEGE_NAME } from '@/lib/branding';
import { login } from '@/lib/store';

export default function LoginPage() {
  const router = useRouter();
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const user = login(rollNumber, password);
      if (user) {
        router.push(user.role === 'admin' || user.role === 'faculty' ? '/admin' : '/dashboard');
      } else {
        setError('Invalid roll number or password');
        setLoading(false);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-4">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-text">CampusOS</h1>
          <p className="text-text-dim mt-1">Smart Campus Super-App — {COLLEGE_NAME}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-bg-secondary border border-border rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-dim mb-1.5">Roll Number / Username</label>
            <input
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="e.g. CS22B1045"
              className="w-full px-4 py-2.5 bg-bg-tertiary border border-border rounded-lg text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-dim mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2.5 bg-bg-tertiary border border-border rounded-lg text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition"
              required
            />
          </div>

          {error && (
            <p className="text-danger text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-accent hover:bg-accent-dim text-white rounded-lg font-medium transition disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-4 p-4 bg-accent/5 border border-accent/20 rounded-xl">
          <p className="text-xs text-text-dim text-center">
            <span className="font-medium text-accent">Demo Credentials</span><br />
            Student: <code className="text-text">CS22B1045</code> / <code className="text-text">demo1234</code><br />
            Admin: <code className="text-text">admin</code> / <code className="text-text">admin1234</code>
          </p>
        </div>
      </div>
    </div>
  );
}
