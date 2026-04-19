'use client';

import { useEffect, useState } from 'react';
import { getLoggedInUser, getAttendanceRecords } from '@/lib/store';
import { MOCK_SUBJECTS } from '@/lib/mock-data';
import { calculateSubjectAttendance, calculateOverallAttendance, getAttendanceColor, getAttendanceBgColor } from '@/lib/utils';
import { SubjectAttendance } from '@/lib/types';

function CircularProgress({ percentage, size = 180, strokeWidth = 12 }: { percentage: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const center = size / 2;

  const colorClass = percentage >= 75 ? 'text-success' : percentage >= 65 ? 'text-warning' : 'text-danger';
  const trackClass = percentage >= 75 ? 'text-success/15' : percentage >= 65 ? 'text-warning/15' : 'text-danger/15';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className={trackClass}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`${colorClass} transition-all duration-1000 ease-out`}
          style={{
            transition: 'stroke-dashoffset 1.2s ease-out',
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-bold ${colorClass}`}>{percentage}%</span>
        <span className="text-xs text-text-muted mt-1">Overall</span>
      </div>
    </div>
  );
}

function SubjectCard({ data }: { data: SubjectAttendance }) {
  const colorClass = getAttendanceColor(data.percentage);
  const bgColorClass = getAttendanceBgColor(data.percentage);
  const barWidth = Math.min(data.percentage, 100);

  return (
    <div className="bg-bg-secondary border border-border rounded-xl p-5 hover:border-accent/20 transition">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-text">{data.subject.name}</h3>
          <p className="text-xs text-text-muted mt-0.5">{data.subject.code} &middot; {data.subject.facultyName}</p>
        </div>
        <span className={`text-lg font-bold ${colorClass}`}>{data.percentage}%</span>
      </div>

      <p className="text-sm text-text-dim mb-3">
        {data.attended}/{data.total} classes attended
      </p>

      <div className="w-full h-2.5 bg-bg-tertiary rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full ${bgColorClass} transition-all duration-700 ease-out`}
          style={{ width: `${barWidth}%` }}
        />
      </div>

      {data.percentage < 75 ? (
        <p className="text-xs text-danger font-medium flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          Need {data.classesNeeded} more class{data.classesNeeded !== 1 ? 'es' : ''} to reach 75%
        </p>
      ) : (
        <p className="text-xs text-success font-medium flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Can safely miss {data.canMiss} more class{data.canMiss !== 1 ? 'es' : ''}
        </p>
      )}
    </div>
  );
}

export default function StudentAttendancePage() {
  const [subjectData, setSubjectData] = useState<SubjectAttendance[]>([]);
  const [overall, setOverall] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const user = getLoggedInUser();
    if (!user) return;

    const records = getAttendanceRecords();
    const studentRecords = records.filter((r) => r.studentId === user.id);
    const data = MOCK_SUBJECTS.map((s) => calculateSubjectAttendance(s, studentRecords));
    setSubjectData(data);
    setOverall(calculateOverallAttendance(data));

    // Delay for animation mount
    requestAnimationFrame(() => setMounted(true));
  }, []);

  const shortSubjects = subjectData.filter((s) => s.percentage < 75);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Attendance</h1>
        <p className="text-text-dim mt-1">Track your attendance across all subjects</p>
      </div>

      {/* Overall Progress Ring */}
      <div className="flex justify-center">
        <div
          className={`bg-bg-secondary border border-border rounded-2xl p-8 flex flex-col items-center gap-4 transition-all duration-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          <CircularProgress percentage={overall} />
          <p className="text-sm text-text-dim">
            {overall >= 75
              ? 'Your attendance is on track'
              : 'Your attendance needs improvement'}
          </p>
        </div>
      </div>

      {/* Shortage Alerts */}
      {shortSubjects.length > 0 && (
        <div className="space-y-3">
          {shortSubjects.map((s) => (
            <div
              key={s.subject.id}
              className="bg-danger/10 border border-danger/30 rounded-xl p-4 flex items-start gap-3 animate-pulse-border"
            >
              <div className="shrink-0 mt-0.5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-danger">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-danger">
                  Shortage Alert: {s.subject.name} ({s.percentage}%)
                </p>
                <p className="text-xs text-text-dim mt-1">
                  You are short in {s.subject.name} ({s.percentage}%). Attend {s.classesNeeded} more class{s.classesNeeded !== 1 ? 'es' : ''} to reach 75%.
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subject Cards */}
      <div>
        <h2 className="text-lg font-semibold text-text mb-4">Subject-wise Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {subjectData.map((data) => (
            <SubjectCard key={data.subject.id} data={data} />
          ))}
        </div>
      </div>

      {/* Pulsing border animation */}
      <style jsx>{`
        @keyframes pulse-border {
          0%, 100% {
            border-color: var(--color-danger, #ef4444);
            box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.3);
          }
          50% {
            border-color: rgba(239, 68, 68, 0.4);
            box-shadow: 0 0 8px 2px rgba(239, 68, 68, 0.15);
          }
        }
        .animate-pulse-border {
          animation: pulse-border 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
