'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLoggedInUser } from '@/lib/store';

export default function Home() {
  const router = useRouter();
  const user = useLoggedInUser();

  useEffect(() => {
    if (user) {
      router.replace(user.role === 'admin' || user.role === 'faculty' ? '/admin' : '/dashboard');
    } else {
      router.replace('/login');
    }
  }, [router, user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="animate-pulse flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        </div>
        <p className="text-text-dim text-sm">Loading CampusOS...</p>
      </div>
    </div>
  );
}
