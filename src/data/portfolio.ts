export interface Education {
  school: string;
  period: string;
  level: string;
  details?: string;
}

export interface Experience {
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  category: 'technical' | 'soft';
}

export const profile = {
  name: 'Omary Abeid Mwimbe',
  title: 'Mechanical Engineer | Aviation Enthusiast | Educator',
  tagline:
    'Bachelor of Engineering in Mechanical Engineering with a passion for aviation, teaching, and engineering excellence.',
  email: 'mwimbeomary@gmail.com',
  phones: ['+255 624 191 233', '+255 654 786 113'],
  location: 'Tanzania',
};

export const about = `I am a mechanical engineer with a deep love for aviation and a strong foundation in teaching. After completing my Advanced Level studies in Physics, Geography, and Mathematics (PGM), I dedicated time to educating students at Makoka Education Center and volunteering at schools including Tambaza High School and Kongowe Primary School.

I pursued my Bachelor of Engineering in Mechanical Engineering at St. Joseph University in Tanzania — College of Engineering and Technology. My field placements include TAZARA (2024) and Precision Air AMO (Approved Maintenance Organization) in 2025, where I continue to grow my expertise in aviation maintenance and engineering.`;

export const education: Education[] = [
  {
    school: 'Makoka Primary School',
    period: '2006 – 2012',
    level: 'Primary Education',
  },
  {
    school: 'Kibasila High School',
    period: '2013 – 2016',
    level: 'Ordinary Level (O-Level)',
  },
  {
    school: 'Tambaza High School',
    period: '2017 – 2019',
    level: 'Advanced Level (A-Level)',
    details: 'Combination: PGM — Physics, Geography & Mathematics',
  },
  {
    school: 'St. Joseph University in Tanzania — College of Engineering and Technology',
    period: '2020 – 2024',
    level: 'Bachelor of Engineering',
    details: 'Mechanical Engineering',
  },
];

export const experience: Experience[] = [
  {
    title: 'Educator & Center Founder',
    organization: 'Makoka Education Center',
    period: '2019 – 2020',
    description:
      'Founded and taught students at my education center, specializing in Physics, Geography, and Mathematics — the subjects from my A-Level PGM combination.',
  },
  {
    title: 'Volunteer Teacher',
    organization: 'Tambaza High School & Kongowe Primary School',
    period: '2019 – 2020',
    description:
      'Volunteered at multiple schools, sharing knowledge and supporting students in science and mathematics.',
  },
  {
    title: 'Field Placement',
    organization: 'TAZARA (Tanzania-Zambia Railway Authority)',
    period: '2024',
    description:
      'First industrial field placement, applying mechanical engineering principles in a large-scale railway operations environment.',
  },
  {
    title: 'Field Placement — Aviation',
    organization: 'Precision Air (AMO — Approved Maintenance Organization)',
    period: '2025',
    description:
      'Second field placement in aviation maintenance, deepening hands-on experience in aircraft maintenance and engineering processes.',
  },
];

export const skills: Skill[] = [
  { name: 'Physics', category: 'technical' },
  { name: 'Geography', category: 'technical' },
  { name: 'Mathematics', category: 'technical' },
  { name: 'Mechanical Engineering', category: 'technical' },
  { name: 'Aviation Maintenance', category: 'technical' },
  { name: 'Teaching & Tutoring', category: 'technical' },
  { name: 'Leadership', category: 'soft' },
  { name: 'Management', category: 'soft' },
  { name: 'Project Management', category: 'soft' },
  { name: 'Planning', category: 'soft' },
  { name: 'Communication', category: 'soft' },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
