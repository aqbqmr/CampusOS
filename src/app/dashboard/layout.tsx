'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getLoggedInUser } from '@/lib/store';
import { StudentSidebar } from '@/components/dashboard/StudentSidebar';
import { ChatWidget } from '@/components/dashboard/ChatWidget';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const user = getLoggedInUser();
    if (!user || user.role === 'admin' || user.role === 'faculty') {
      router.replace(user ? '/admin' : '/login');
    } else {
      setReady(true);
    }
  }, [router]);

  if (!ready) return null;

  return (
    <div className="min-h-screen bg-background">
      <StudentSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border px-4 py-3 lg:hidden">
          <button onClick={() => setSidebarOpen(true)} className="text-text-dim hover:text-text">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </header>
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
      <ChatWidget />
    </div>
  );
}
