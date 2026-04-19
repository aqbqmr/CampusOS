'use client';

import { useState, useMemo } from 'react';
import { MOCK_USERS } from '@/lib/mock-data';
import { User } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

const DEPARTMENTS = ['All', 'CSE', 'ECE', 'ME', 'EE', 'CE'] as const;
const BATCH_YEARS = ['All', 2024, 2023, 2022, 2021, 2020] as const;

const AVATAR_COLORS = [
  'bg-accent/20 text-accent',
  'bg-success/20 text-success',
  'bg-warning/20 text-warning',
  'bg-danger/20 text-danger',
  'bg-accent-light/20 text-accent-light',
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

function getAvatarColor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  );
}

function ArchiveIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 14l-2-2m0 0l2-2m-2 2h12m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
    </svg>
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-[slideUp_0.3s_ease-out] max-w-sm">
      <div className="bg-panel border border-border rounded-xl shadow-lg p-4 flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text">{message}</p>
        </div>
        <button onClick={onClose} className="text-text-muted hover:text-text transition shrink-0">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function AdminUserCard({
  user,
  onArchive,
}: {
  user: User;
  onArchive: (user: User) => void;
}) {
  return (
    <div className="bg-bg-secondary border border-border rounded-xl p-5 flex flex-col gap-4 hover:border-accent/30 transition">
      <div className="flex items-start gap-3">
        <div className={`w-12 h-12 rounded-full ${getAvatarColor(user.id)} flex items-center justify-center text-sm font-semibold shrink-0`}>
          {getInitials(user.fullName)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-text truncate">{user.fullName}</h3>
            {user.isAlumni && <Badge variant="green">Alumni</Badge>}
          </div>
          <p className="text-sm text-text-dim mt-0.5">{user.rollNumber}</p>
          {user.isAlumni && user.alumniDesignation && user.alumniCompany && (
            <p className="text-sm text-text-muted mt-1">
              {user.alumniDesignation} at {user.alumniCompany}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Badge variant="blue">{user.department}</Badge>
        <Badge variant="gray">Batch {user.batchYear}</Badge>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-3">
          <a
            href={`tel:${user.phone}`}
            className="p-2 rounded-lg bg-bg-tertiary text-text-dim hover:text-accent hover:bg-accent/10 transition"
            title="Call"
          >
            <PhoneIcon />
          </a>
          <a
            href={`mailto:${user.email}`}
            className="p-2 rounded-lg bg-bg-tertiary text-text-dim hover:text-accent hover:bg-accent/10 transition"
            title="Email"
          >
            <EmailIcon />
          </a>
          {user.linkedinUrl && (
            <a
              href={user.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-bg-tertiary text-text-dim hover:text-accent hover:bg-accent/10 transition"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          )}
        </div>

        {!user.isAlumni && (
          <button
            onClick={() => onArchive(user)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-warning/10 text-warning hover:bg-warning/20 transition"
          >
            <ArchiveIcon />
            Archive as Alumni
          </button>
        )}
      </div>
    </div>
  );
}

export default function AdminDirectoryPage() {
  const [activeTab, setActiveTab] = useState<'students' | 'alumni'>('students');
  const [selectedYear, setSelectedYear] = useState<string | number>('All');
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const allStudents = useMemo(
    () => MOCK_USERS.filter((u) => u.role === 'student'),
    [],
  );

  // Stats
  const stats = useMemo(() => {
    const students = allStudents.filter((u) => !u.isAlumni);
    const alumni = allStudents.filter((u) => u.isAlumni);
    const deptCounts: Record<string, number> = {};
    students.forEach((u) => {
      deptCounts[u.department] = (deptCounts[u.department] || 0) + 1;
    });
    return { totalStudents: students.length, totalAlumni: alumni.length, deptCounts };
  }, [allStudents]);

  const filteredUsers = useMemo(() => {
    return allStudents.filter((u) => {
      if (activeTab === 'students' && u.isAlumni) return false;
      if (activeTab === 'alumni' && !u.isAlumni) return false;

      if (selectedYear !== 'All' && u.batchYear !== selectedYear) return false;
      if (selectedDept !== 'All' && u.department !== selectedDept) return false;

      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const matchesName = u.fullName.toLowerCase().includes(q);
        const matchesRoll = u.rollNumber.toLowerCase().includes(q);
        if (!matchesName && !matchesRoll) return false;
      }

      return true;
    });
  }, [allStudents, activeTab, selectedYear, selectedDept, search]);

  function handleArchive(user: User) {
    setToast(`In production, ${user.fullName} would be archived as alumni`);
    setTimeout(() => setToast(null), 4000);
  }

  const label = activeTab === 'students' ? 'students' : 'alumni';

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Directory Management</h1>
        <p className="text-text-dim mt-1">Manage student and alumni records</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        <div className="bg-bg-secondary border border-border rounded-xl p-4">
          <p className="text-xs text-text-muted uppercase tracking-wide">Students</p>
          <p className="text-2xl font-bold text-text mt-1">{stats.totalStudents}</p>
        </div>
        <div className="bg-bg-secondary border border-border rounded-xl p-4">
          <p className="text-xs text-text-muted uppercase tracking-wide">Alumni</p>
          <p className="text-2xl font-bold text-text mt-1">{stats.totalAlumni}</p>
        </div>
        {(['CSE', 'ECE', 'ME', 'EE', 'CE'] as const).map((dept) => (
          <div key={dept} className="bg-bg-secondary border border-border rounded-xl p-4">
            <p className="text-xs text-text-muted uppercase tracking-wide">{dept}</p>
            <p className="text-2xl font-bold text-text mt-1">{stats.deptCounts[dept] || 0}</p>
          </div>
        ))}
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-bg-secondary border border-border rounded-xl p-1 w-fit">
        <button
          onClick={() => setActiveTab('students')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'students'
              ? 'bg-accent text-white'
              : 'text-text-dim hover:text-text hover:bg-bg-tertiary'
          }`}
        >
          Students
        </button>
        <button
          onClick={() => setActiveTab('alumni')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
            activeTab === 'alumni'
              ? 'bg-accent text-white'
              : 'text-text-dim hover:text-text hover:bg-bg-tertiary'
          }`}
        >
          Alumni
        </button>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Year pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm text-text-dim font-medium mr-1">Year:</span>
          {BATCH_YEARS.map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
                selectedYear === year
                  ? 'bg-accent text-white'
                  : 'bg-bg-secondary border border-border text-text-dim hover:text-text hover:border-accent/30'
              }`}
            >
              {year}
            </button>
          ))}
        </div>

        {/* Department dropdown + Search */}
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-bg-secondary border border-border text-text text-sm focus:outline-none focus:border-accent transition"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept === 'All' ? 'All Departments' : dept}
              </option>
            ))}
          </select>

          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-text-muted">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or roll number..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-bg-secondary border border-border text-text text-sm placeholder:text-text-muted focus:outline-none focus:border-accent transition"
            />
          </div>
        </div>
      </div>

      {/* Result count */}
      <p className="text-sm text-text-dim">
        Showing <span className="font-semibold text-text">{filteredUsers.length}</span> {label}
      </p>

      {/* Card grid */}
      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((user) => (
            <AdminUserCard key={user.id} user={user} onArchive={handleArchive} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 bg-bg-secondary border border-border rounded-xl">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted mb-4">
            <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <p className="text-text-dim font-medium">No {label} found</p>
          <p className="text-text-muted text-sm mt-1">Try adjusting your filters or search query</p>
        </div>
      )}

      {/* Toast notification */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Slide-up animation keyframe */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
