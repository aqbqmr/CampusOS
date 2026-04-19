import { CampusAPI } from './adapter';
import { AttendanceRecord, Subject, User } from '../types';

const BASE_URL = process.env.NEXT_PUBLIC_COLLEGE_API_URL || '';

export class CollegeAdapter implements CampusAPI {
  private async fetchAPI<T>(endpoint: string): Promise<T> {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
  }

  async getStudentAttendance(studentId: string): Promise<AttendanceRecord[]> {
    return this.fetchAPI<AttendanceRecord[]>(`/attendance/${studentId}`);
  }

  async getStudents(filters?: { department?: string; batchYear?: number; isAlumni?: boolean }): Promise<User[]> {
    const params = new URLSearchParams();
    if (filters?.department) params.set('department', filters.department);
    if (filters?.batchYear) params.set('batch_year', String(filters.batchYear));
    if (filters?.isAlumni !== undefined) params.set('is_alumni', String(filters.isAlumni));
    return this.fetchAPI<User[]>(`/students?${params}`);
  }

  async getStudentProfile(rollNumber: string): Promise<User | null> {
    return this.fetchAPI<User | null>(`/students/${rollNumber}`);
  }

  async getSubjects(department?: string): Promise<Subject[]> {
    const params = department ? `?department=${department}` : '';
    return this.fetchAPI<Subject[]>(`/subjects${params}`);
  }
}
