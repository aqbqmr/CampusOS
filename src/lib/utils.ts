import { AttendanceRecord, Subject, SubjectAttendance } from './types';

export function calculateSubjectAttendance(
  subject: Subject,
  records: AttendanceRecord[]
): SubjectAttendance {
  const subjectRecords = records.filter((r) => r.subjectId === subject.id);
  const attended = subjectRecords.filter((r) => r.status === 'present' || r.status === 'excused').length;
  const total = subjectRecords.length;
  const percentage = total > 0 ? Math.round((attended / total) * 100) : 0;

  const classesNeeded =
    percentage >= 75 ? 0 : Math.ceil((0.75 * total - attended) / 0.25);
  const canMiss =
    percentage >= 75 ? Math.floor((attended - 0.75 * total) / 0.75) : 0;

  return { subject, attended, total, percentage, classesNeeded, canMiss };
}

export function calculateOverallAttendance(
  subjects: SubjectAttendance[]
): number {
  const totalAttended = subjects.reduce((sum, s) => sum + s.attended, 0);
  const totalClasses = subjects.reduce((sum, s) => sum + s.total, 0);
  return totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(dateStr);
}

export function getDayName(dayOfWeek: number): string {
  return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayOfWeek];
}

export function getCurrentMealType(): 'breakfast' | 'lunch' | 'snacks' | 'dinner' {
  const hour = new Date().getHours();
  if (hour < 10) return 'breakfast';
  if (hour < 15) return 'lunch';
  if (hour < 18) return 'snacks';
  return 'dinner';
}

export const COMPLAINT_ROUTING: Record<string, string> = {
  hostel: 'Hostel Warden Office',
  mess: 'Mess Committee',
  academics: 'Dean Academics',
  infrastructure: 'Estate Office',
  ragging: 'Anti-Ragging Cell',
  wifi: 'IT Department',
  transport: 'Transport Office',
  other: 'Student Affairs',
};

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function getAttendanceColor(percentage: number): string {
  if (percentage >= 75) return 'text-success';
  if (percentage >= 65) return 'text-warning';
  return 'text-danger';
}

export function getAttendanceBgColor(percentage: number): string {
  if (percentage >= 75) return 'bg-success';
  if (percentage >= 65) return 'bg-warning';
  return 'bg-danger';
}
