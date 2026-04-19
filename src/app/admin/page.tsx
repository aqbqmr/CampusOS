'use client';

import { useEffect, useState } from 'react';
import { getLoggedInUser, getComplaints, getEvents, getLostFound } from '@/lib/store';
import { MOCK_USERS } from '@/lib/mock-data';
import { StatCard } from '@/components/ui/StatCard';
import { User } from '@/lib/types';

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({ students: 0, pendingComplaints: 0, upcomingEvents: 0, openLostItems: 0 });

  useEffect(() => {
    setUser(getLoggedInUser());
    const students = MOCK_USERS.filter((u) => u.role === 'student' && !u.isAlumni).length;
    const pendingComplaints = getComplaints().filter((c) => c.status === 'pending' || c.status === 'in_progress').length;
    const upcomingEvents = getEvents().filter((e) => new Date(e.eventDate) > new Date()).length;
    const openLostItems = getLostFound().filter((i) => i.status === 'open').length;
    setStats({ students, pendingComplaints, upcomingEvents, openLostItems });
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Admin Dashboard</h1>
        <p className="text-text-dim mt-1">Welcome back, {user?.fullName}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Students"
          value={stats.students}
          color="text-accent"
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
        <StatCard
          label="Pending Complaints"
          value={stats.pendingComplaints}
          color="text-warning"
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>}
        />
        <StatCard
          label="Upcoming Events"
          value={stats.upcomingEvents}
          color="text-accent"
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
        />
        <StatCard
          label="Open Lost Items"
          value={stats.openLostItems}
          color="text-danger"
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>}
        />
      </div>
    </div>
  );
}
