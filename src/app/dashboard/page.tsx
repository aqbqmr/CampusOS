'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getLoggedInUser, getEvents, getComplaints, getLostFound, getAttendanceRecords } from '@/lib/store';
import { MOCK_SUBJECTS } from '@/lib/mock-data';
import { calculateSubjectAttendance, calculateOverallAttendance, getGreeting } from '@/lib/utils';
import { StatCard } from '@/components/ui/StatCard';
import { User } from '@/lib/types';

const QUICK_ACTIONS = [
  { href: '/dashboard/chatbot', label: 'AI Chat', color: 'bg-accent/10 text-accent', icon: <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /> },
  { href: '/dashboard/attendance', label: 'Attendance', color: 'bg-success/10 text-success', icon: <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /> },
  { href: '/dashboard/mess', label: 'Mess Menu', color: 'bg-warning/10 text-warning', icon: <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /> },
  { href: '/dashboard/lost-found', label: 'Lost & Found', color: 'bg-danger/10 text-danger', icon: <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /> },
  { href: '/dashboard/events', label: 'Events', color: 'bg-accent-light/10 text-accent-light', icon: <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /> },
  { href: '/dashboard/complaints', label: 'Complaints', color: 'bg-text-muted/10 text-text-dim', icon: <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /> },
];

export default function DashboardHome() {
  const [user, setUser] = useState<User | null>(null);
  const [overallAttendance, setOverallAttendance] = useState(0);
  const [upcomingEvents, setUpcomingEvents] = useState(0);
  const [myComplaints, setMyComplaints] = useState(0);
  const [openLostItems, setOpenLostItems] = useState(0);

  useEffect(() => {
    const u = getLoggedInUser();
    setUser(u);
    if (!u) return;

    const records = getAttendanceRecords();
    const studentRecords = records.filter((r) => r.studentId === u.id);
    const subjectData = MOCK_SUBJECTS.map((s) => calculateSubjectAttendance(s, studentRecords));
    setOverallAttendance(calculateOverallAttendance(subjectData));

    const events = getEvents();
    setUpcomingEvents(events.filter((e) => new Date(e.eventDate) > new Date()).length);

    const complaints = getComplaints();
    setMyComplaints(complaints.filter((c) => c.submittedBy === u.id).length);

    const lostFound = getLostFound();
    setOpenLostItems(lostFound.filter((i) => i.status === 'open').length);
  }, []);

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">
          {getGreeting()}, {user?.fullName?.split(' ')[0]}
        </h1>
        <p className="text-text-dim mt-1">{today}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Overall Attendance"
          value={`${overallAttendance}%`}
          color={overallAttendance >= 75 ? 'text-success' : 'text-danger'}
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
        />
        <StatCard
          label="Upcoming Events"
          value={upcomingEvents}
          color="text-accent"
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
        />
        <StatCard
          label="Your Complaints"
          value={myComplaints}
          color="text-warning"
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>}
        />
        <StatCard
          label="Open Lost Items"
          value={openLostItems}
          color="text-danger"
          icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-text mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2 p-4 bg-bg-secondary border border-border rounded-xl hover:border-accent/30 transition group"
            >
              <div className={`w-10 h-10 rounded-lg ${action.color} flex items-center justify-center`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {action.icon}
                </svg>
              </div>
              <span className="text-xs font-medium text-text-dim group-hover:text-text transition">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
