import { User, Subject, AttendanceRecord, LostFoundItem, MessMenu, FoodRating, Complaint, CampusEvent } from './types';
import { buildCollegeEmail } from './branding';

export const MOCK_USERS: User[] = [
  {
    id: 'student-1',
    fullName: 'Aakib Siddiki',
    rollNumber: 'CS22B1045',
    email: buildCollegeEmail('aakib.19851'),
    phone: '+91 98765 43210',
    department: 'CSE',
    batchYear: 2022,
    role: 'student',
    isAlumni: false,
    password: 'demo1234',
  },
  {
    id: 'admin-1',
    fullName: 'Dr. Anand Kumar',
    rollNumber: 'admin',
    email: buildCollegeEmail('anand.kumar'),
    phone: '+91 98765 11111',
    department: 'CSE',
    batchYear: 2010,
    role: 'admin',
    isAlumni: false,
    password: 'admin1234',
  },
  {
    id: 'faculty-1',
    fullName: 'Prof. Meera Iyer',
    rollNumber: 'faculty',
    email: buildCollegeEmail('meera.iyer'),
    phone: '+91 98765 22222',
    department: 'CSE',
    batchYear: 2005,
    role: 'faculty',
    isAlumni: false,
    password: 'faculty1234',
  },
  // More students
  { id: 's2', fullName: 'Priya Patel', rollNumber: 'CS22B1012', email: buildCollegeEmail('priya'), phone: '+91 91234 56001', department: 'CSE', batchYear: 2022, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's3', fullName: 'Arjun Reddy', rollNumber: 'CS22B1023', email: buildCollegeEmail('arjun'), phone: '+91 91234 56002', department: 'CSE', batchYear: 2022, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's4', fullName: 'Sneha Gupta', rollNumber: 'EC22B1005', email: buildCollegeEmail('sneha'), phone: '+91 91234 56003', department: 'ECE', batchYear: 2022, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's5', fullName: 'Mohammed Irfan', rollNumber: 'ME22B1018', email: buildCollegeEmail('irfan'), phone: '+91 91234 56004', department: 'ME', batchYear: 2022, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's6', fullName: 'Ananya Singh', rollNumber: 'CS23B1007', email: buildCollegeEmail('ananya'), phone: '+91 91234 56005', department: 'CSE', batchYear: 2023, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's7', fullName: 'Vikram Joshi', rollNumber: 'CS23B1031', email: buildCollegeEmail('vikram'), phone: '+91 91234 56006', department: 'CSE', batchYear: 2023, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's8', fullName: 'Kavitha Menon', rollNumber: 'EC23B1014', email: buildCollegeEmail('kavitha'), phone: '+91 91234 56007', department: 'ECE', batchYear: 2023, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's9', fullName: 'Rajesh Kumar', rollNumber: 'ME23B1009', email: buildCollegeEmail('rajesh'), phone: '+91 91234 56008', department: 'ME', batchYear: 2023, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's10', fullName: 'Divya Nair', rollNumber: 'EE23B1022', email: buildCollegeEmail('divya'), phone: '+91 91234 56009', department: 'EE', batchYear: 2023, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's11', fullName: 'Arun Krishnan', rollNumber: 'CS24B1003', email: buildCollegeEmail('arun'), phone: '+91 91234 56010', department: 'CSE', batchYear: 2024, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's12', fullName: 'Meghna Das', rollNumber: 'CS24B1019', email: buildCollegeEmail('meghna'), phone: '+91 91234 56011', department: 'CSE', batchYear: 2024, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's13', fullName: 'Siddharth Rao', rollNumber: 'EC24B1008', email: buildCollegeEmail('sid'), phone: '+91 91234 56012', department: 'ECE', batchYear: 2024, role: 'student', isAlumni: false, password: 'pass123' },
  { id: 's14', fullName: 'Pooja Bhatt', rollNumber: 'CE24B1011', email: buildCollegeEmail('pooja'), phone: '+91 91234 56013', department: 'CE', batchYear: 2024, role: 'student', isAlumni: false, password: 'pass123' },
  // Alumni
  { id: 'a1', fullName: 'Karthik Subramanian', rollNumber: 'CS20B1002', email: 'karthik.s@google.com', phone: '+91 91234 77001', department: 'CSE', batchYear: 2020, role: 'student', isAlumni: true, alumniCompany: 'Google', alumniDesignation: 'SDE-2', linkedinUrl: 'https://linkedin.com/in/karthik-s', password: 'pass123' },
  { id: 'a2', fullName: 'Nisha Agarwal', rollNumber: 'CS20B1015', email: 'nisha.a@microsoft.com', phone: '+91 91234 77002', department: 'CSE', batchYear: 2020, role: 'student', isAlumni: true, alumniCompany: 'Microsoft', alumniDesignation: 'Product Manager', linkedinUrl: 'https://linkedin.com/in/nisha-a', password: 'pass123' },
  { id: 'a3', fullName: 'Deepak Verma', rollNumber: 'EC21B1008', email: 'deepak.v@tcs.com', phone: '+91 91234 77003', department: 'ECE', batchYear: 2021, role: 'student', isAlumni: true, alumniCompany: 'TCS', alumniDesignation: 'Systems Engineer', password: 'pass123' },
  { id: 'a4', fullName: 'Lakshmi Prasad', rollNumber: 'ME21B1020', email: 'lakshmi.p@infosys.com', phone: '+91 91234 77004', department: 'ME', batchYear: 2021, role: 'student', isAlumni: true, alumniCompany: 'Infosys', alumniDesignation: 'Consultant', password: 'pass123' },
  { id: 'a5', fullName: 'Rohan Mehta', rollNumber: 'CS21B1033', email: 'rohan.m@amazon.com', phone: '+91 91234 77005', department: 'CSE', batchYear: 2021, role: 'student', isAlumni: true, alumniCompany: 'Amazon', alumniDesignation: 'SDE-1', linkedinUrl: 'https://linkedin.com/in/rohan-m', password: 'pass123' },
];

export const MOCK_SUBJECTS: Subject[] = [
  { id: 'sub1', code: 'CS301', name: 'Database Systems', department: 'CSE', semester: 5, facultyName: 'Prof. Meera Iyer', totalClasses: 58 },
  { id: 'sub2', code: 'CS302', name: 'Operating Systems', department: 'CSE', semester: 5, facultyName: 'Prof. Rajan Nair', totalClasses: 55 },
  { id: 'sub3', code: 'CS303', name: 'Computer Networks', department: 'CSE', semester: 5, facultyName: 'Dr. Suresh Babu', totalClasses: 52 },
  { id: 'sub4', code: 'CS304', name: 'Machine Learning', department: 'CSE', semester: 5, facultyName: 'Dr. Priya Sharma', totalClasses: 50 },
  { id: 'sub5', code: 'CS305', name: 'Software Engineering', department: 'CSE', semester: 5, facultyName: 'Prof. Anil Gupta', totalClasses: 48 },
  { id: 'sub6', code: 'MA301', name: 'Probability & Statistics', department: 'CSE', semester: 5, facultyName: 'Dr. Ramesh Kumar', totalClasses: 45 },
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateAttendanceRecords(): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const studentId = 'student-1';
  const startDate = new Date('2026-01-13');

  const attendanceTargets: Record<string, { present: number; total: number }> = {
    sub1: { present: 42, total: 58 },  // 72% — below 75%!
    sub2: { present: 47, total: 55 },  // 85%
    sub3: { present: 41, total: 52 },  // 79%
    sub4: { present: 46, total: 50 },  // 92%
    sub5: { present: 33, total: 48 },  // 69% — below 75%
    sub6: { present: 37, total: 45 },  // 82%
  };

  MOCK_SUBJECTS.forEach((subject) => {
    const target = attendanceTargets[subject.id] || { present: 40, total: 50 };
    let presentLeft = target.present;
    let absentLeft = target.total - target.present;

    for (let i = 0; i < target.total; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + Math.floor(i * 1.5));
      if (date.getDay() === 0) date.setDate(date.getDate() + 1);

      let status: 'present' | 'absent';
      const remaining = presentLeft + absentLeft;
      if (absentLeft === 0) {
        status = 'present';
      } else if (presentLeft === 0) {
        status = 'absent';
      } else {
        status = seededRandom(i * 7 + subject.id.charCodeAt(3)) < (presentLeft / remaining) ? 'present' : 'absent';
      }

      if (status === 'present') presentLeft--;
      else absentLeft--;

      records.push({
        id: `att-${subject.id}-${i}`,
        studentId,
        subjectId: subject.id,
        date: date.toISOString().split('T')[0],
        status,
      });
    }
  });

  return records;
}

export const MOCK_ATTENDANCE: AttendanceRecord[] = generateAttendanceRecords();

export const MOCK_LOST_FOUND: LostFoundItem[] = [
  { id: 'lf1', type: 'lost', title: 'Blue JBL Earphones', description: 'Lost my blue JBL wireless earphones near the Central Library reading hall. Has a small scratch on the right bud.', location: 'Central Library', postedBy: 'student-1', postedByName: 'Rahul Sharma', status: 'open', createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: 'lf2', type: 'found', title: 'Black Wallet', description: 'Found a black leather wallet near Mega Mess entrance. Contains some cards. Contact to claim.', location: 'Mega Mess', postedBy: 's2', postedByName: 'Priya Patel', status: 'open', createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: 'lf3', type: 'lost', title: 'College ID Card', description: 'Lost my college ID card somewhere between Opal hostel and LHC. Roll number CS22B1023.', location: 'Campus Road', postedBy: 's3', postedByName: 'Arjun Reddy', status: 'open', createdAt: new Date(Date.now() - 18000000).toISOString() },
  { id: 'lf4', type: 'found', title: 'Casio Scientific Calculator', description: 'Found a Casio fx-991EX calculator in LHC Room 204 after the maths exam.', location: 'LHC Room 204', postedBy: 's4', postedByName: 'Sneha Gupta', status: 'open', createdAt: new Date(Date.now() - 43200000).toISOString() },
  { id: 'lf5', type: 'lost', title: 'Red Water Bottle', description: 'Milton red water bottle (500ml). Left it in the basketball court area.', location: 'Basketball Court', postedBy: 's5', postedByName: 'Mohammed Irfan', status: 'resolved', createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 'lf6', type: 'found', title: 'USB Drive (16GB)', description: 'Found a SanDisk 16GB USB drive plugged into a computer in the Computer Lab.', location: 'Computer Lab', postedBy: 's6', postedByName: 'Ananya Singh', status: 'open', createdAt: new Date(Date.now() - 172800000).toISOString() },
];

export const MOCK_MESS_MENU: MessMenu[] = [
  // Monday
  { id: 'mm-1-b', dayOfWeek: 1, mealType: 'breakfast', items: ['Idli', 'Sambar', 'Coconut Chutney', 'Bread & Butter', 'Banana', 'Tea/Coffee'] },
  { id: 'mm-1-l', dayOfWeek: 1, mealType: 'lunch', items: ['Rice', 'Dal Tadka', 'Paneer Butter Masala', 'Roti', 'Mixed Raita', 'Salad', 'Gulab Jamun'] },
  { id: 'mm-1-s', dayOfWeek: 1, mealType: 'snacks', items: ['Samosa', 'Tomato Sauce', 'Tea'] },
  { id: 'mm-1-d', dayOfWeek: 1, mealType: 'dinner', items: ['Rice', 'Rajma Curry', 'Aloo Gobi', 'Roti', 'Salad', 'Ice Cream'] },
  // Tuesday
  { id: 'mm-2-b', dayOfWeek: 2, mealType: 'breakfast', items: ['Poha', 'Boiled Eggs', 'Toast', 'Jam', 'Banana', 'Tea/Coffee'] },
  { id: 'mm-2-l', dayOfWeek: 2, mealType: 'lunch', items: ['Rice', 'Sambar', 'Chicken Curry', 'Roti', 'Curd', 'Pickle', 'Papad'] },
  { id: 'mm-2-s', dayOfWeek: 2, mealType: 'snacks', items: ['Vada Pav', 'Green Chutney', 'Tea'] },
  { id: 'mm-2-d', dayOfWeek: 2, mealType: 'dinner', items: ['Rice', 'Dal Fry', 'Egg Curry', 'Roti', 'Salad', 'Kheer'] },
  // Wednesday
  { id: 'mm-3-b', dayOfWeek: 3, mealType: 'breakfast', items: ['Upma', 'Vada', 'Coconut Chutney', 'Bread & Jam', 'Tea/Coffee'] },
  { id: 'mm-3-l', dayOfWeek: 3, mealType: 'lunch', items: ['Rice', 'Rasam', 'Chole Masala', 'Roti', 'Boondi Raita', 'Salad'] },
  { id: 'mm-3-s', dayOfWeek: 3, mealType: 'snacks', items: ['Bread Pakora', 'Mint Chutney', 'Tea'] },
  { id: 'mm-3-d', dayOfWeek: 3, mealType: 'dinner', items: ['Biryani', 'Mirchi Ka Salan', 'Raita', 'Salad', 'Phirni'] },
  // Thursday
  { id: 'mm-4-b', dayOfWeek: 4, mealType: 'breakfast', items: ['Dosa', 'Sambar', 'Coconut Chutney', 'Peanut Chutney', 'Tea/Coffee'] },
  { id: 'mm-4-l', dayOfWeek: 4, mealType: 'lunch', items: ['Rice', 'Dal Palak', 'Matar Paneer', 'Roti', 'Salad', 'Jalebi'] },
  { id: 'mm-4-s', dayOfWeek: 4, mealType: 'snacks', items: ['Pav Bhaji', 'Tea'] },
  { id: 'mm-4-d', dayOfWeek: 4, mealType: 'dinner', items: ['Rice', 'Kadhi Pakora', 'Aloo Matar', 'Roti', 'Salad', 'Fruit Custard'] },
  // Friday
  { id: 'mm-5-b', dayOfWeek: 5, mealType: 'breakfast', items: ['Paratha', 'Curd', 'Pickle', 'Boiled Eggs', 'Tea/Coffee'] },
  { id: 'mm-5-l', dayOfWeek: 5, mealType: 'lunch', items: ['Rice', 'Sambar', 'Fish Curry', 'Roti', 'Salad', 'Rasgulla'] },
  { id: 'mm-5-s', dayOfWeek: 5, mealType: 'snacks', items: ['Aloo Bonda', 'Coconut Chutney', 'Tea'] },
  { id: 'mm-5-d', dayOfWeek: 5, mealType: 'dinner', items: ['Rice', 'Dal Makhani', 'Chicken Tikka', 'Naan', 'Salad', 'Kulfi'] },
  // Saturday
  { id: 'mm-6-b', dayOfWeek: 6, mealType: 'breakfast', items: ['Pongal', 'Vada', 'Sambar', 'Chutney', 'Tea/Coffee'] },
  { id: 'mm-6-l', dayOfWeek: 6, mealType: 'lunch', items: ['Rice', 'Rasam', 'Mixed Veg', 'Roti', 'Curd Rice', 'Papad'] },
  { id: 'mm-6-s', dayOfWeek: 6, mealType: 'snacks', items: ['Maggi', 'Tea'] },
  { id: 'mm-6-d', dayOfWeek: 6, mealType: 'dinner', items: ['Fried Rice', 'Manchurian', 'Noodles', 'Soup', 'Salad'] },
  // Sunday
  { id: 'mm-0-b', dayOfWeek: 0, mealType: 'breakfast', items: ['Chole Bhature', 'Pickle', 'Lassi', 'Tea/Coffee'] },
  { id: 'mm-0-l', dayOfWeek: 0, mealType: 'lunch', items: ['Rice', 'Dal Tadka', 'Shahi Paneer', 'Roti', 'Salad', 'Gulab Jamun'] },
  { id: 'mm-0-s', dayOfWeek: 0, mealType: 'snacks', items: ['Momos', 'Schezwan Sauce', 'Tea'] },
  { id: 'mm-0-d', dayOfWeek: 0, mealType: 'dinner', items: ['Biryani', 'Raita', 'Mirchi Ka Salan', 'Salad', 'Ice Cream'] },
];

export const MOCK_FOOD_RATINGS: FoodRating[] = [
  { id: 'fr1', mealDate: new Date().toISOString().split('T')[0], mealType: 'breakfast', rating: 4, comment: 'Idli was fresh and soft!', ratedBy: 's2' },
  { id: 'fr2', mealDate: new Date().toISOString().split('T')[0], mealType: 'lunch', rating: 3, comment: 'Dal was a bit cold', ratedBy: 's3' },
  { id: 'fr3', mealDate: new Date().toISOString().split('T')[0], mealType: 'lunch', rating: 2, comment: 'Paneer was too spicy', ratedBy: 's4' },
  { id: 'fr4', mealDate: new Date().toISOString().split('T')[0], mealType: 'lunch', rating: 4, ratedBy: 's5' },
  { id: 'fr5', mealDate: new Date().toISOString().split('T')[0], mealType: 'dinner', rating: 5, comment: 'Best biryani ever!', ratedBy: 's2' },
  { id: 'fr6', mealDate: new Date().toISOString().split('T')[0], mealType: 'breakfast', rating: 3, ratedBy: 's6' },
];

export const MOCK_COMPLAINTS: Complaint[] = [
  { id: 'c1', category: 'wifi', subject: 'WiFi in Hostel Block C is extremely slow', description: 'The WiFi speed in Hostel Block C has been less than 1 Mbps for the past 3 days. We cannot even load basic websites. Multiple students are affected.', status: 'in_progress', departmentRouted: 'IT Department', adminResponse: 'IT team has been notified. Router replacement scheduled for this week.', submittedBy: 'student-1', createdAt: new Date(Date.now() - 259200000).toISOString() },
  { id: 'c2', category: 'mess', subject: 'Unhygienic conditions in Mega Mess', description: 'Found a cockroach in the dining area near counter 3. The floor was also unclean during dinner time.', status: 'resolved', departmentRouted: 'Mess Committee', adminResponse: 'Deep cleaning conducted. Pest control scheduled monthly now.', submittedBy: 's2', createdAt: new Date(Date.now() - 604800000).toISOString(), resolvedAt: new Date(Date.now() - 432000000).toISOString() },
  { id: 'c3', category: 'infrastructure', subject: 'Broken chair in LHC Room 301', description: 'Three chairs in the last row of LHC Room 301 are broken. Students have to stand during lectures.', status: 'pending', departmentRouted: 'Estate Office', submittedBy: 's3', createdAt: new Date(Date.now() - 172800000).toISOString() },
  { id: 'c4', category: 'hostel', subject: 'Water leakage in Room 214, Sapphire Hostel', description: 'There is continuous water leakage from the ceiling of Room 214. It gets worse during rain. Furniture is getting damaged.', status: 'pending', departmentRouted: 'Hostel Warden Office', submittedBy: 's5', createdAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 'c5', category: 'transport', subject: 'Bus timing change request for Route 5', description: 'The evening bus on Route 5 leaves at 5:00 PM but labs end at 5:30 PM. Many students miss the bus daily. Please change timing to 5:45 PM.', status: 'resolved', departmentRouted: 'Transport Office', adminResponse: 'Timing changed to 5:45 PM from next Monday. Thanks for the feedback.', submittedBy: 's4', createdAt: new Date(Date.now() - 1209600000).toISOString(), resolvedAt: new Date(Date.now() - 864000000).toISOString() },
];

export const MOCK_EVENTS: CampusEvent[] = [
  { id: 'e1', title: 'TechFest 2026 — Annual Hackathon', description: 'A 36-hour coding marathon where teams build innovative solutions to real-world problems. Prizes worth Rs 2,00,000. Open to all departments.', eventDate: new Date(Date.now() + 604800000).toISOString(), location: 'Main Auditorium + Computer Labs', category: 'technical', maxParticipants: 100, registeredCount: 47, registeredStudents: ['student-1', 's2', 's3'], createdBy: 'admin-1', createdAt: new Date(Date.now() - 1209600000).toISOString() },
  { id: 'e2', title: 'Festember Cultural Night', description: 'Annual cultural extravaganza featuring music, dance, drama, and stand-up comedy. Top performers from each department. Guest artist TBA.', eventDate: new Date(Date.now() + 1209600000).toISOString(), location: 'Open Air Theatre', category: 'cultural', maxParticipants: 500, registeredCount: 234, registeredStudents: ['student-1'], createdBy: 'admin-1', createdAt: new Date(Date.now() - 864000000).toISOString() },
  { id: 'e3', title: 'Inter-Hostel Cricket Tournament', description: 'Annual cricket tournament between all hostels. Knockout format. Registration per hostel team (11 players + 4 substitutes).', eventDate: new Date(Date.now() + 259200000).toISOString(), location: 'Cricket Ground', category: 'sports', maxParticipants: 200, registeredCount: 156, registeredStudents: [], createdBy: 'admin-1', createdAt: new Date(Date.now() - 604800000).toISOString() },
  { id: 'e4', title: 'Workshop: Introduction to Cloud Computing (AWS)', description: 'Hands-on workshop covering EC2, S3, Lambda, and deployment pipelines. Bring your laptop. AWS free-tier account required.', eventDate: new Date(Date.now() + 432000000).toISOString(), location: 'Seminar Hall, Block C', category: 'workshop', maxParticipants: 60, registeredCount: 42, registeredStudents: ['student-1', 's6'], createdBy: 'faculty-1', createdAt: new Date(Date.now() - 432000000).toISOString() },
  { id: 'e5', title: 'Blood Donation Drive', description: 'Organized by NSS-DGI GN in collaboration with Greater Noida Blood Bank. Free health checkup for all donors. Refreshments provided.', eventDate: new Date(Date.now() + 172800000).toISOString(), location: 'Health Centre', category: 'other', maxParticipants: 150, registeredCount: 67, registeredStudents: [], createdBy: 'admin-1', createdAt: new Date(Date.now() - 259200000).toISOString() },
  { id: 'e6', title: 'Guest Lecture: AI in Healthcare', description: 'Distinguished lecture by Dr. Padma Venkatesh, Chief AI Officer at Apollo Hospitals. Q&A session after the talk.', eventDate: new Date(Date.now() + 864000000).toISOString(), location: 'Orion Auditorium', category: 'technical', maxParticipants: 300, registeredCount: 189, registeredStudents: ['s2', 's7'], createdBy: 'faculty-1', createdAt: new Date(Date.now() - 172800000).toISOString() },
];
