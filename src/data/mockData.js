// Sample mock data used by CampusConnect frontend.
// In the future, this data will be fetched from Express.js REST APIs backed by MongoDB.

export const initialUsers = [
  {
    id: 1,
    name: 'Aarav Sharma',
    usn: '1CC22CS001',
    email: 'aarav@campus.edu',
    password: 'password123',
    department: 'Computer Science',
    semester: '5',
  },
];

export const clubsData = [
  {
    id: 1,
    name: 'Coding Club',
    category: 'Technical',
    description:
      'Practice competitive programming, build web and mobile projects, and prepare for hackathons together.',
  },
  {
    id: 2,
    name: 'Photography Club',
    category: 'Creative',
    description:
      'Learn camera basics, photo editing, and campus event photography through weekly photo walks.',
  },
  {
    id: 3,
    name: 'Robotics Club',
    category: 'Engineering',
    description:
      'Design, build, and program Arduino and autonomous robots for inter-college tech competitions.',
  },
  {
    id: 4,
    name: 'Entrepreneurship Club',
    category: 'Business',
    description:
      'Explore startup ideas, attend founder talks, and develop pitching and product-building skills.',
  },
  {
    id: 5,
    name: 'Cultural Club',
    category: 'Arts & Culture',
    description:
      'Celebrate music, dance, drama, and literature through annual college fests and cultural evenings.',
  },
];

export const studyGroupsData = [
  {
    id: 1,
    subject: 'Data Structures',
    schedule: 'Mon & Wed, 4:00 PM',
    description:
      'Collaborative problem-solving on arrays, linked lists, trees, graphs, and sorting algorithms.',
  },
  {
    id: 2,
    subject: 'DBMS',
    schedule: 'Tue & Thu, 5:00 PM',
    description:
      'Discuss ER diagrams, normalization, SQL queries, and transaction management for exams and labs.',
  },
  {
    id: 3,
    subject: 'Web Technologies',
    schedule: 'Wed & Fri, 4:30 PM',
    description:
      'Learn HTML5, CSS3, JavaScript, and React.js together by building small college web projects.',
  },
  {
    id: 4,
    subject: 'Mathematics',
    schedule: 'Tue & Sat, 10:00 AM',
    description:
      'Peer revision sessions for linear algebra, discrete mathematics, probability, and calculus.',
  },
  {
    id: 5,
    subject: 'Operating Systems',
    schedule: 'Thu & Sat, 3:00 PM',
    description:
      'Understand process scheduling, deadlocks, memory management, and Linux commands with peers.',
  },
];

export const studyPartnersData = [
  {
    id: 1,
    name: 'Ananya Verma',
    department: 'Computer Science',
    semester: '4',
    interests: ['React.js', 'Data Structures', 'UI Design'],
  },
  {
    id: 2,
    name: 'Rohan Kulkarni',
    department: 'Information Science',
    semester: '5',
    interests: ['DBMS', 'Python', 'Backend APIs'],
  },
  {
    id: 3,
    name: 'Sneha Nair',
    department: 'Electronics & Communication',
    semester: '3',
    interests: ['Embedded Systems', 'Mathematics', 'Robotics'],
  },
  {
    id: 4,
    name: 'Karthik Reddy',
    department: 'Computer Science',
    semester: '6',
    interests: ['Operating Systems', 'Java', 'Cloud Basics'],
  },
  {
    id: 5,
    name: 'Meera Iyer',
    department: 'Mechanical Engineering',
    semester: '4',
    interests: ['CAD Modeling', 'Mathematics', 'Entrepreneurship'],
  },
];

export const mentorsData = [
  {
    id: 1,
    name: 'Vikram Desai',
    department: 'Computer Science (Final Year)',
    skills: ['Web Development', 'React.js', 'Internship Prep'],
  },
  {
    id: 2,
    name: 'Priya Menon',
    department: 'Information Science (Final Year)',
    skills: ['Data Structures', 'DBMS', 'Resume Review'],
  },
  {
    id: 3,
    name: 'Aditya Joshi',
    department: 'Electronics & Communication (7th Sem)',
    skills: ['Robotics', 'IoT Projects', 'Hackathon Guidance'],
  },
  {
    id: 4,
    name: 'Neha Bhat',
    department: 'Computer Science (7th Sem)',
    skills: ['Python', 'Machine Learning Basics', 'Academic Planning'],
  },
];

export const supportServicesData = [
  {
    id: 1,
    title: 'Academic Support',
    description:
      'Get help with subject doubts, exam preparation tips, lab record guidance, and faculty office hours.',
    contact: 'academics@campus.edu',
  },
  {
    id: 2,
    title: 'Student Counselling',
    description:
      'Confidential support for managing academic stress, personal challenges, and adapting to campus life.',
    contact: 'counselling@campus.edu',
  },
  {
    id: 3,
    title: 'Career Guidance',
    description:
      'Guidance on internships, resume writing, placement preparation, and higher studies planning.',
    contact: 'careers@campus.edu',
  },
  {
    id: 4,
    title: 'Technical Support',
    description:
      'Assistance with campus Wi-Fi, student portal logins, college email accounts, and lab software.',
    contact: 'techhelp@campus.edu',
  },
  {
    id: 5,
    title: 'Student Welfare',
    description:
      'Information on scholarships, hostel facilities, anti-ragging cell, and student grievance support.',
    contact: 'welfare@campus.edu',
  },
];

export const feedbackCategories = [
  'Academic Support',
  'Campus Facilities',
  'Technical Support',
  'Student Welfare',
  'Clubs & Events',
  'Other',
];
