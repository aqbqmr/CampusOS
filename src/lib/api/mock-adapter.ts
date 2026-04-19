import { CampusAPI } from './adapter';
import { AttendanceRecord, Subject, User } from '../types';
import { MOCK_USERS, MOCK_SUBJECTS, MOCK_ATTENDANCE } from '../mock-data';

export class MockAdapter implements CampusAPI {
  private delay(ms = 200): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async getStudentAttendance(studentId: string): Promise<AttendanceRecord[]> {
    await this.delay();
    return MOCK_ATTENDANCE.filter((r) => r.studentId === studentId);
  }

  async getStudents(filters?: { department?: string; batchYear?: number; isAlumni?: boolean }): Promise<User[]> {
    await this.delay();
    let students = MOCK_USERS.filter((u) => u.role === 'student');
    if (filters?.department) students = students.filter((u) => u.department === filters.department);
    if (filters?.batchYear) students = students.filter((u) => u.batchYear === filters.batchYear);
    if (filters?.isAlumni !== undefined) students = students.filter((u) => u.isAlumni === filters.isAlumni);
    return students.map((u) => ({ ...u, password: '' }));
  }

  async getStudentProfile(rollNumber: string): Promise<User | null> {
    await this.delay();
    const user = MOCK_USERS.find((u) => u.rollNumber === rollNumber);
    return user ? { ...user, password: '' } : null;
  }

  async getSubjects(department?: string): Promise<Subject[]> {
    await this.delay();
    if (department) return MOCK_SUBJECTS.filter((s) => s.department === department);
    return MOCK_SUBJECTS;
  }
}
