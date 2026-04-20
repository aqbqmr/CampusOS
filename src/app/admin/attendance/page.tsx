'use client';

import { useState, useCallback } from 'react';
import { markAttendance } from '@/lib/store';
import { MOCK_SUBJECTS, MOCK_USERS } from '@/lib/mock-data';

const STUDENTS = MOCK_USERS.filter((user) => user.role === 'student' && !user.isAlumni);

function createEmptyAttendanceMap(): Record<string, boolean> {
  const initial: Record<string, boolean> = {};

  STUDENTS.forEach((student) => {
    initial[student.id] = false;
  });

  return initial;
}

export default function AdminAttendancePage() {
  const [selectedSubjectId, setSelectedSubjectId] = useState(MOCK_SUBJECTS[0]?.id ?? '');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<Record<string, boolean>>(() => createEmptyAttendanceMap());
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const resetAttendance = useCallback(() => {
    setAttendance(createEmptyAttendanceMap());
    setSaved(false);
  }, []);

  const toggleStudent = useCallback((studentId: string) => {
    setAttendance((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
    setSaved(false);
  }, []);

  const markAllPresent = useCallback(() => {
    setAttendance((prev) => {
      const updated = { ...prev };
      STUDENTS.forEach((s) => {
        updated[s.id] = true;
      });
      return updated;
    });
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    setSaving(true);
    const records = STUDENTS.map((s) => ({
      studentId: s.id,
      subjectId: selectedSubjectId,
      date,
      status: (attendance[s.id] ? 'present' : 'absent') as 'present' | 'absent',
    }));
    markAttendance(records);

    // Brief delay to show saving state
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 400);
  }, [selectedSubjectId, date, attendance]);

  const selectedSubject = MOCK_SUBJECTS.find((s) => s.id === selectedSubjectId);
  const presentCount = Object.values(attendance).filter(Boolean).length;
  const totalStudents = STUDENTS.length;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-text">Mark Attendance</h1>
        <p className="text-text-dim mt-1">Record student attendance for a class</p>
      </div>

      {/* Controls */}
      <div className="bg-bg-secondary border border-border rounded-xl p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Subject Dropdown */}
          <div>
            <label htmlFor="subject-select" className="block text-sm font-medium text-text-dim mb-1.5">
              Subject
            </label>
            <select
              id="subject-select"
              value={selectedSubjectId}
              onChange={(e) => {
                setSelectedSubjectId(e.target.value);
                resetAttendance();
              }}
              className="w-full bg-bg-tertiary border border-border rounded-lg px-3 py-2.5 text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
            >
              {MOCK_SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} - {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date Picker */}
          <div>
            <label htmlFor="date-input" className="block text-sm font-medium text-text-dim mb-1.5">
              Date
            </label>
            <input
              id="date-input"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                resetAttendance();
              }}
              className="w-full bg-bg-tertiary border border-border rounded-lg px-3 py-2.5 text-text text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
            />
          </div>
        </div>

        {selectedSubject && (
          <p className="text-xs text-text-muted">
            Faculty: {selectedSubject.facultyName} &middot; Semester {selectedSubject.semester} &middot; {selectedSubject.department}
          </p>
        )}
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm text-text-dim">
            {presentCount}/{totalStudents} present
          </span>
          <div className="w-24 h-2 bg-bg-tertiary rounded-full overflow-hidden">
            <div
              className="h-full bg-success rounded-full transition-all duration-300"
              style={{ width: totalStudents > 0 ? `${(presentCount / totalStudents) * 100}%` : '0%' }}
            />
          </div>
        </div>

        <button
          onClick={markAllPresent}
          className="px-4 py-2 bg-success/10 text-success text-sm font-medium rounded-lg hover:bg-success/20 transition flex items-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          Mark All Present
        </button>
      </div>

      {/* Student List */}
      <div className="bg-bg-secondary border border-border rounded-xl overflow-hidden">
        <div className="grid grid-cols-[auto_1fr_auto_auto] gap-x-4 px-5 py-3 border-b border-border text-xs font-medium text-text-muted uppercase tracking-wide">
          <span>#</span>
          <span>Student</span>
          <span>Roll No.</span>
          <span>Status</span>
        </div>

        <div className="divide-y divide-border">
          {STUDENTS.map((student, idx) => {
            const isPresent = attendance[student.id] ?? false;
            return (
              <button
                key={student.id}
                type="button"
                onClick={() => toggleStudent(student.id)}
                className="w-full grid grid-cols-[auto_1fr_auto_auto] gap-x-4 items-center px-5 py-3.5 hover:bg-bg-tertiary/50 transition text-left"
              >
                <span className="text-xs text-text-muted w-6">{idx + 1}</span>
                <span className="text-sm font-medium text-text truncate">{student.fullName}</span>
                <span className="text-xs text-text-dim font-mono">{student.rollNumber}</span>
                <div
                  className={`w-10 h-6 rounded-full flex items-center transition-colors duration-200 ${
                    isPresent ? 'bg-success justify-end' : 'bg-bg-tertiary justify-start'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full mx-0.5 shadow transition-colors duration-200 flex items-center justify-center ${
                      isPresent ? 'bg-white' : 'bg-border'
                    }`}
                  >
                    {isPresent ? (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-success">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Save Button & Success Message */}
      <div className="flex flex-col items-center gap-3 pb-8">
        <button
          onClick={handleSave}
          disabled={saving}
          className={`w-full sm:w-auto px-8 py-3 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${
            saving
              ? 'bg-accent/50 text-white/70 cursor-wait'
              : 'bg-accent text-white hover:bg-accent/90 active:scale-[0.98]'
          }`}
        >
          {saving ? (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
                <circle cx="12" cy="12" r="10" strokeDasharray="32" strokeDashoffset="12" />
              </svg>
              Saving...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save Attendance
            </>
          )}
        </button>

        {saved && (
          <div className="flex items-center gap-2 text-success bg-success/10 border border-success/20 rounded-lg px-4 py-2.5 text-sm font-medium animate-fade-in">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Attendance saved successfully for {presentCount} student{presentCount !== 1 ? 's' : ''} on {new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </div>
        )}
      </div>

      {/* Fade-in animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
