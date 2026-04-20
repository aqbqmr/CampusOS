import { MOCK_MESS_MENU, MOCK_EVENTS } from './mock-data';
import { COLLEGE_NAME } from './branding';
import { getDayName, getCurrentMealType } from './utils';

interface TopicResponse {
  keywords: string[];
  responses: string[];
}

const CAMPUS_KNOWLEDGE: TopicResponse[] = [
  {
    keywords: ['library', 'book', 'reading', 'study room'],
    responses: [
      '📚 **Central Library Hours:**\n- Mon–Sat: 8:00 AM – 10:00 PM\n- Sunday: 9:00 AM – 6:00 PM\n- During exams: Extended till midnight\n\n**Digital Library** (Block C, Room 201): Mon–Fri, 9:00 AM – 5:00 PM\n\nYou can reserve a study room via the library portal.',
    ],
  },
  {
    keywords: ['mess', 'food', 'lunch', 'dinner', 'breakfast', 'snack', 'eat', 'menu', 'canteen'],
    responses: ['__DYNAMIC_MESS__'],
  },
  {
    keywords: ['event', 'fest', 'hackathon', 'cultural', 'sports', 'tournament', 'workshop', 'lecture'],
    responses: ['__DYNAMIC_EVENTS__'],
  },
  {
    keywords: ['hostel', 'room', 'accommodation', 'warden'],
    responses: [
      '🏠 **Hostel Information:**\n- Boys: Opal, Sapphire, Emerald, Diamond hostels\n- Girls: Ruby, Topaz hostels\n- Warden Office Hours: 9:00 AM – 5:00 PM (weekdays)\n- Emergency contact: Hostel Office — +91 431 250 3000\n- Guest rooms available on request (book 3 days in advance)',
    ],
  },
  {
    keywords: ['wifi', 'internet', 'network', 'lan'],
    responses: [
      '🌐 **Campus WiFi:**\n- SSID: `DGI-Student` (for students) / `DGI-Faculty` (for staff)\n- Login with your roll number and institutional email password\n- Speed: Up to 50 Mbps\n- Issues? Contact IT Helpdesk: Block A, Room 102 or call +91 431 250 3100\n- LAN ports available in all hostel rooms',
    ],
  },
  {
    keywords: ['bus', 'transport', 'shuttle', 'route'],
    responses: [
      '🚌 **Campus Transport:**\n- Route 1 (City Center): 7:30 AM, 12:30 PM, 5:45 PM\n- Route 2 (Railway Station): 8:00 AM, 4:00 PM\n- Route 3 (Airport): 6:00 AM, 6:00 PM (weekends only)\n- Route 5 (Market Area): 9:00 AM, 5:45 PM\n\nAll buses depart from the Main Gate bus stop.',
    ],
  },
  {
    keywords: ['gym', 'fitness', 'sports complex', 'swimming', 'pool'],
    responses: [
      '💪 **Sports & Fitness:**\n- Gym: 6:00 AM – 8:00 AM, 5:00 PM – 8:00 PM (Mon–Sat)\n- Swimming Pool: 6:30 AM – 8:00 AM, 4:30 PM – 6:30 PM\n- Basketball/Volleyball courts: Open all day\n- Cricket Ground: Book via Sports Secretary\n- Indoor Badminton: 5:00 PM – 9:00 PM',
    ],
  },
  {
    keywords: ['medical', 'health', 'doctor', 'hospital', 'sick', 'medicine'],
    responses: [
      '🏥 **Health Centre:**\n- Location: Near Main Gate\n- OPD Hours: 8:30 AM – 1:00 PM, 2:00 PM – 5:00 PM (Mon–Sat)\n- Emergency: 24/7 (call +91 431 250 3200)\n- Ambulance available on campus\n- Free consultation and basic medicines for students',
    ],
  },
  {
    keywords: ['exam', 'test', 'grade', 'result', 'marks', 'cgpa', 'gpa'],
    responses: [
      '📝 **Exam Information:**\n- Mid-semester: Week 7–8 of each semester\n- End-semester: Last 2 weeks\n- Results published on the Student Portal within 2 weeks\n- Re-evaluation requests: Submit within 7 days of result publication\n- Contact: Exam Cell, Admin Block, 1st Floor',
    ],
  },
  {
    keywords: ['placement', 'job', 'internship', 'career', 'recruit'],
    responses: [
      '💼 **Placement Cell:**\n- Location: Admin Block, 2nd Floor\n- Placement season: Aug–Dec (final year), Jan–Mar (internships)\n- Average package (2025): ₹12.5 LPA\n- Highest package (2025): ₹45 LPA\n- Register on the Placement Portal for company updates\n- Pre-placement talks every Friday at 5:00 PM in Orion Hall',
    ],
  },
  {
    keywords: ['club', 'society', 'nss', 'ncc', 'coding', 'robotics', 'literary'],
    responses: [
      '🎯 **Student Clubs & Societies:**\n- **Technical:** Coding Club, Robotics Club, AI/ML Society, Electronics Club\n- **Cultural:** Music Club, Dance Troupe, Drama Society, Photography Club\n- **Service:** NSS, NCC, Rotaract Club\n- **Literary:** Debate Society, Quiz Club, Literary Circle\n\nClub fair happens every semester in Week 2. Follow the official DGI student clubs page for updates.',
    ],
  },
  {
    keywords: ['fee', 'payment', 'scholarship', 'financial'],
    responses: [
      '💰 **Fee & Scholarships:**\n- Fee payment portal: DGI student ERP\n- Semester fee deadline: Within 2 weeks of semester start\n- Merit scholarships: Top 10% in each department\n- Need-based aid: Apply through Dean of Students office\n- Contact: Accounts Section, Admin Block, Ground Floor',
    ],
  },
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'help'],
    responses: [
      `👋 Hello! I'm CampusOS AI, your smart campus assistant for ${COLLEGE_NAME}.\n\nI can help you with:\n- 📚 Library hours & facilities\n- 🍽️ Today's mess menu\n- 📅 Upcoming events\n- 🏠 Hostel info\n- 🌐 WiFi & IT support\n- 🚌 Bus schedules\n- 💼 Placement info\n- 🏥 Health centre\n\nJust ask me anything about campus!`,
    ],
  },
  {
    keywords: ['attendance', 'absent', 'present', 'shortage', '75'],
    responses: [
      '📊 **Attendance Info:**\n- Minimum requirement: 75% in each subject\n- Check your attendance dashboard in CampusOS for real-time tracking\n- Below 75%? The dashboard shows exactly how many classes you need to attend\n- Excused absences: Apply through the HOD office within 3 days\n- Medical leave: Submit certificate at Health Centre',
    ],
  },
  {
    keywords: ['complaint', 'issue', 'problem', 'report', 'feedback'],
    responses: [
      '📝 **How to File Complaints:**\n- Use the Complaints section in CampusOS — it\'s 100% anonymous\n- Your complaint is auto-routed to the right department\n- Track status in real-time\n- Common categories: Hostel, Mess, WiFi, Infrastructure, Transport\n- For emergencies, call the Control Room: +91 431 250 3000',
    ],
  },
];

function getDynamicMessResponse(): string {
  const today = new Date().getDay();
  const dayName = getDayName(today);
  const currentMeal = getCurrentMealType();
  const todayMenu = MOCK_MESS_MENU.filter((m) => m.dayOfWeek === today);

  let response = `🍽️ **${dayName}'s Mess Menu:**\n\n`;
  const mealOrder: Array<'breakfast' | 'lunch' | 'snacks' | 'dinner'> = ['breakfast', 'lunch', 'snacks', 'dinner'];

  mealOrder.forEach((meal) => {
    const menuItem = todayMenu.find((m) => m.mealType === meal);
    const isCurrent = meal === currentMeal;
    const emoji = { breakfast: '🌅', lunch: '☀️', snacks: '🍪', dinner: '🌙' }[meal];
    response += `${emoji} **${meal.charAt(0).toUpperCase() + meal.slice(1)}**${isCurrent ? ' ← Current' : ''}:\n`;
    response += menuItem ? menuItem.items.join(', ') : 'Not available';
    response += '\n\n';
  });

  response += '**Mess Timings:** Breakfast 7:30–9:00 | Lunch 12:30–2:00 | Snacks 4:30–5:30 | Dinner 7:30–9:00';
  return response;
}

function getDynamicEventsResponse(): string {
  const upcoming = MOCK_EVENTS
    .filter((e) => new Date(e.eventDate) > new Date())
    .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime())
    .slice(0, 4);

  if (upcoming.length === 0) return 'No upcoming events at the moment. Check back soon!';

  let response = '📅 **Upcoming Events:**\n\n';
  upcoming.forEach((e) => {
    const date = new Date(e.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    const spotsLeft = e.maxParticipants - e.registeredCount;
    response += `**${e.title}**\n📍 ${e.location} | 📆 ${date} | 🎫 ${spotsLeft} spots left\n\n`;
  });
  response += 'Register for events in the Events section of CampusOS!';
  return response;
}

export function getChatbotResponse(userMessage: string): string {
  const input = userMessage.toLowerCase().trim();

  let bestMatch: TopicResponse | null = null;
  let bestScore = 0;

  for (const topic of CAMPUS_KNOWLEDGE) {
    let score = 0;
    for (const keyword of topic.keywords) {
      if (input.includes(keyword)) {
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = topic;
    }
  }

  if (bestMatch && bestScore > 0) {
    const response = bestMatch.responses[Math.floor(Math.random() * bestMatch.responses.length)];
    if (response === '__DYNAMIC_MESS__') return getDynamicMessResponse();
    if (response === '__DYNAMIC_EVENTS__') return getDynamicEventsResponse();
    return response;
  }

  return "I'm not sure about that. Try asking me about:\n- 📚 Library hours\n- 🍽️ Mess menu\n- 📅 Events\n- 🏠 Hostel info\n- 🌐 WiFi\n- 🚌 Transport\n- 💼 Placements\n- 🏥 Health centre\n\nOr type **help** for the full list!";
}
