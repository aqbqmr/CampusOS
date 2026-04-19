import { AttendanceRecord, Subject, User } from '../types';
import { MockAdapter } from './mock-adapter';
import { CollegeAdapter } from './college-adapter';

export interface CampusAPI {
  getStudentAttendance(studentId: string): Promise<AttendanceRecord[]>;
  getStudents(filters?: { department?: string; batchYear?: number; isAlumni?: boolean }): Promise<User[]>;
  getStudentProfile(rollNumber: string): Promise<User | null>;
  getSubjects(department?: string): Promise<Subject[]>;
}

const USE_REAL_API = typeof window !== 'undefined' &&
  process.env.NEXT_PUBLIC_USE_COLLEGE_API === 'true';

export const campusAPI: CampusAPI = USE_REAL_API
  ? new CollegeAdapter()
  : new MockAdapter();
