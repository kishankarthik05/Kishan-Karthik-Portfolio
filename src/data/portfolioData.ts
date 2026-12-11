/**
 * Centralized resume data extracted directly from Kishan Karthik's CV.
 * Every name, institution, project, skill, certification, and link reflects
 * verified resume details without fabrication.
 */

export interface SkillItem {
  name: string;
  level: number; // Used for interactive visual bar display (grounded in resume emphasis)
  context: string;
}

export interface SkillCategory {
  id: 'programming' | 'web' | 'iot' | 'database' | 'tools';
  label: string;
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  category: string;
  highlights: string[];
}

export interface ProjectItem {
  id: 'aquapulse' | 'floranet';
  title: string;
  subtitle: string;
  category: string;
  description: string;
  architectureHighlights: string[];
  techStack: string[];
  tools: string[];
  githubUrl: string;
  demoLabel: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  duration: string;
}

export const PROFILE = {
  name: 'Kishan Karthik',
  headlineRole: 'Computer Science & Engineering Undergraduate',
  tagline: 'Building practical systems across web development, IoT hardware, and machine learning.',
  oneLiner:
    'Final-year Computer Science and Engineering student at Adi Shankara Institute of Engineering and Technology, bridging responsive web interfaces with embedded ESP32 systems and algorithmic software.',
  aboutParagraphs: [
    'I am a final-year Computer Science and Engineering undergraduate at Adi Shankara Institute of Engineering and Technology (CGPA 7.2) with hands-on experience across web development, IoT systems, and machine learning.',
    'I enjoy taking ideas from low-level hardware and custom data structures all the way to clean, usable interfaces—whether that means streaming real-time water quality telemetry from an ESP32 microcontroller to a responsive dashboard or structuring hierarchical classification trees in Python.',
    'Beyond coursework, I serve as an active Executive Committee (Execom) member across GDG ASIET, MuLearn, the Design & Animation Club, and the AFT Fashion Team, alongside volunteering and photographing technical and cultural events at ASIET.',
  ],
  resumePdfPath: `${import.meta.env.BASE_URL}assets/aistudio/KishanRESUME_50a82a2b.pdf`,
  contact: {
    email: 'kishancmcoco@gmail.com',
    phone: '+91 7736239300',
    linkedin: 'https://www.linkedin.com/in/kishan-karthik-282a93290',
    linkedinHandle: 'linkedin.com/in/kishan-karthik-282a93290',
    github: 'https://github.com/kishankarthik05',
    githubHandle: 'github.com/kishankarthik05',
  },
  highlights: [
    { label: 'Degree', value: 'B.Tech CSE' },
    { label: 'Academic Score', value: '7.2 CGPA' },
    { label: 'Certifications', value: '5 Completed' },
    { label: 'Campus Teams', value: '4 Execom Roles' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    summary: 'Core languages used across algorithmic frameworks, OOP design, and embedded firmware.',
    items: [
      { name: 'Python', level: 88, context: 'DSA with Python (ICT Academy), FloraNet classification framework & ML training' },
      { name: 'C / Embedded C', level: 84, context: 'Low-level programming & AquaPulse ESP32 microcontroller integration' },
      { name: 'C++', level: 80, context: 'Arduino IDE firmware for sensor acquisition and hardware actuation' },
      { name: 'Java', level: 76, context: 'Object-Oriented Programming fundamentals & CS coursework' },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    summary: 'Frontend interfaces and real-time client communication protocols.',
    items: [
      { name: 'HTML5 & CSS3', level: 90, context: 'Semantic layouts and responsive monitoring dashboards' },
      { name: 'JavaScript', level: 85, context: 'Interactive browser state, live telemetry updates & WebSocket clients' },
      { name: 'React / Next.js', level: 82, context: 'Component-driven web applications and modern UI architecture' },
      { name: 'Tailwind CSS', level: 86, context: 'Utility-first responsive styling and design systems' },
      { name: 'WebSockets / HTTP', level: 80, context: 'Real-time bidirectional communication in AquaPulse dashboard' },
    ],
  },
  {
    id: 'iot',
    label: 'IoT & Embedded',
    summary: 'Hardware-to-software integration connecting physical sensors to live web dashboards.',
    items: [
      { name: 'ESP32', level: 86, context: 'Wi-Fi enabled microcontroller hub powering AquaPulse monitoring & feeding' },
      { name: 'Sensors (pH, TDS, Turbidity, Temp)', level: 84, context: 'Continuous water quality sensing and calibration pipelines' },
      { name: 'Embedded Systems & Arduino IDE', level: 82, context: 'Unified hardware automation, servo actuation, and firmware workflows' },
    ],
  },
  {
    id: 'database',
    label: 'Database & ML',
    summary: 'Structured data management, algorithms, and applied machine learning foundations.',
    items: [
      { name: 'MySQL & DBMS', level: 82, context: 'NPTEL Database Management Systems certification & relational querying' },
      { name: 'Machine Learning', level: 80, context: '3-month Internshala certification & classification modeling' },
      { name: 'Data Structures & OOP', level: 86, context: 'Custom hierarchical tree design in Python for FloraNet' },
    ],
  },
  {
    id: 'tools',
    label: 'Developer Tools',
    summary: 'Everyday tooling for version control, authoring, and collaborative workflows.',
    items: [
      { name: 'Git', level: 84, context: 'Source control across IoT, web, and Python projects' },
      { name: 'VS Code', level: 90, context: 'Primary development environment for Python, web, and C/C++' },
      { name: 'Arduino IDE', level: 82, context: 'Firmware compilation, serial debugging, and ESP32 flashing' },
    ],
  },
];

export const SOFT_SKILLS: string[] = [
  'Problem Solving',
  'Communication',
  'Team Collaboration',
  'Leadership',
  'Creativity',
  'Event Coordination',
  'Adaptability',
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'execom',
    role: 'Executive Committee (Execom) Member',
    organization: 'GDG ASIET · MuLearn · Design & Animation Club · AFT Fashion Team',
    period: 'Campus Leadership',
    category: 'Extracurricular & Technical Communities',
    highlights: [
      'Contributed to the planning and coordination of technical events, workshops, and student activities across multiple campus chapters.',
      'Collaborated with cross-disciplinary team members to organize and support student-focused technology and creative initiatives.',
      'Bridged engineering communities (GDG ASIET, MuLearn) with design and creative production teams (D&A Club, AFT Fashion Team).',
    ],
  },
  {
    id: 'volunteer',
    role: 'Volunteer & Event Photographer',
    organization: 'Adi Shankara Institute of Engineering and Technology (ASIET)',
    period: 'College Initiatives',
    category: 'Event Operations & Media',
    highlights: [
      'Volunteered in organizing and executing technical and cultural events conducted across the ASIET campus.',
      'Served as an official photographer, capturing and documenting college events, sessions, and student activities.',
    ],
  },
  {
    id: 'academic-dev',
    role: 'Computer Science & Engineering Undergraduate',
    organization: 'Adi Shankara Institute of Engineering and Technology',
    period: 'Final Year · CGPA 7.2',
    category: 'Applied Engineering & Training',
    highlights: [
      'Completed intensive technical training across Machine Learning (Internshala), DSA with Python (ICT Academy), and DBMS (NPTEL).',
      'Built end-to-end engineering projects combining ESP32 embedded hardware, WebSockets web dashboards, and custom Python data structures.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aquapulse',
    title: 'AquaPulse',
    subtitle: 'IoT-Based Smart Aquarium Monitoring System',
    category: 'IoT · Embedded Systems · Real-Time Web',
    description:
      'An integrated IoT aquarium monitoring and automation platform built on the ESP32 microcontroller. Continuously samples pH, TDS, turbidity, and temperature sensors while exposing a responsive web dashboard for live telemetry tracking and automated fish feeding.',
    architectureHighlights: [
      'Unified hardware and software architecture linking ESP32 firmware with an interactive browser control panel.',
      'Real-time telemetry streaming over WebSockets / HTTP for instant water quality readings without manual polling.',
      'Automated feeding workflow triggered directly from hardware schedules and web dashboard controls.',
    ],
    techStack: ['ESP32', 'Embedded C', 'C++', 'HTML5', 'CSS3', 'JavaScript', 'WebSockets / HTTP'],
    tools: ['Arduino IDE', 'Git', 'VS Code'],
    githubUrl: 'https://github.com/kishankarthik05',
    demoLabel: 'Interactive Telemetry Preview',
  },
  {
    id: 'floranet',
    title: 'FloraNet',
    subtitle: 'Hierarchical Flower Classification & Prediction Framework',
    category: 'Python · Custom Data Structures · OOP',
    description:
      'A botanical classification and prediction framework engineered from scratch in Python using foundational Data Structures & Algorithms. Models species taxonomy through a custom tree data structure to systematically filter and classify flowers by physical attributes.',
    architectureHighlights: [
      'Built completely from scratch without relying on black-box classification wrappers, emphasizing algorithmic clarity.',
      'Custom hierarchical tree data structure enabling step-by-step traversal across observable physical traits.',
      'Modular Object-Oriented Programming (OOP) architecture designed for clean extensibility and attribute querying.',
    ],
    techStack: ['Python', 'Object-Oriented Programming (OOP)', 'Custom Data Structures', 'DSA'],
    tools: ['Git', 'VS Code'],
    githubUrl: 'https://github.com/kishankarthik05',
    demoLabel: 'Interactive Tree Explorer',
  },
];

export const EDUCATION = {
  institution: 'Adi Shankara Institute of Engineering and Technology',
  degree: 'B.Tech in Computer Science and Engineering',
  status: 'Final Year Undergraduate',
  cgpa: '7.2',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Machine Learning Certification',
    issuer: 'INTERNSHALA',
    duration: '3 Months',
  },
  {
    title: 'DSA with Python',
    issuer: 'ICT Academy',
    duration: '2 Months',
  },
  {
    title: 'NPTEL Database Management Systems',
    issuer: 'NPTEL',
    duration: '1 Month',
  },
  {
    title: 'Python Bootcamp',
    issuer: 'In-Campus',
    duration: '1 Week',
  },
  {
    title: 'Game Development Workshop',
    issuer: 'NIT Calicut',
    duration: '1 Day',
  },
];
