export type UserRole = 'student' | 'faculty' | 'admin';

export interface User {
  id: string;
  fullName: string;
  rollNumber: string;
  email: string;
  phone: string;
  department: string;
  batchYear: number;
  role: UserRole;
  isAlumni: boolean;
  alumniCompany?: string;
  alumniDesignation?: string;
  linkedinUrl?: string;
  password: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  department: string;
  semester: number;
  facultyName: string;
  totalClasses: number;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  subjectId: string;
  date: string;
  status: 'present' | 'absent' | 'excused';
}

export interface SubjectAttendance {
  subject: Subject;
  attended: number;
  total: number;
  percentage: number;
  classesNeeded: number;
  canMiss: number;
}

export interface LostFoundItem {
  id: string;
  type: 'lost' | 'found';
  title: string;
  description: string;
  imageUrl?: string;
  location: string;
  contactInfo?: string;
  postedBy: string;
  postedByName: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface MessMenu {
  id: string;
  dayOfWeek: number;
  mealType: 'breakfast' | 'lunch' | 'snacks' | 'dinner';
  items: string[];
}

export interface FoodRating {
  id: string;
  mealDate: string;
  mealType: 'breakfast' | 'lunch' | 'snacks' | 'dinner';
  rating: number;
  comment?: string;
  ratedBy: string;
}

export type ComplaintCategory =
  | 'hostel'
  | 'mess'
  | 'academics'
  | 'infrastructure'
  | 'ragging'
  | 'wifi'
  | 'transport'
  | 'other';

export interface Complaint {
  id: string;
  category: ComplaintCategory;
  subject: string;
  description: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'dismissed';
  departmentRouted: string;
  adminResponse?: string;
  submittedBy: string;
  createdAt: string;
  resolvedAt?: string;
}

export type EventCategory =
  | 'cultural'
  | 'technical'
  | 'sports'
  | 'workshop'
  | 'fest'
  | 'other';

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  endDate?: string;
  location: string;
  category: EventCategory;
  maxParticipants: number;
  registeredCount: number;
  registeredStudents: string[];
  createdBy: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}
