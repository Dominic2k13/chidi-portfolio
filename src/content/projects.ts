import type { Project } from '../types';
import { CLASS_PROFILE } from './contact';

export const classProfile = {
  title: 'Class Profile',
  description:
    'A social learning network where Nigerian students study for JAMB, WAEC, NECO and GCE together. They learn from tutors, practise, compete and keep each other going.',
  categories: ['Web app', 'Mobile app', 'Backend'] as Project['categories'],
  live: CLASS_PROFILE,
  features: [
    { title: 'Classrooms', text: 'Tutors run classes with lessons, homework, files, quizzes and Q&A in one place.' },
    { title: 'JAMB League', text: 'Students earn League Points and climb from Bronze to Diamond.' },
    { title: 'Study Squads', text: 'Friends team up in small squads and compete every week.' },
    { title: 'Quiz Arena', text: 'Quiz battles turn revision into a game against friends.' },
    { title: 'Feed, chat and communities', text: 'Students post, message each other and join their school community.' },
    { title: 'Study planner', text: 'Exams and study sessions stay on one schedule.' },
  ],
  stack: [
    { part: 'Web app', tech: 'Next.js, React, Tailwind CSS' },
    { part: 'Mobile app', tech: 'Flutter, Riverpod' },
    { part: 'Backend', tech: 'Go, Gin, PostgreSQL' },
  ],
};

export const projects: Project[] = [
  {
    title: 'RosyMax Pharmacy',
    description: 'A pharmacy website with a product catalogue and wholesale supplies.',
    categories: ['Website'],
    live: 'https://rosymaxpharmacy.com/',
    tech: 'React, Tailwind CSS',
    image: '/work/rosymax.webp',
  },
  {
    title: 'Highscore EdTech',
    description: 'An education platform focused on academic excellence and student success.',
    categories: ['Web app', 'Backend'],
    // Was https://highscoreedtech.com/ (the domain stopped resolving, checked 28 Dec 2026).
    tech: 'React, Go, PostgreSQL, Tailwind CSS',
    image: '/work/highscore.webp',
    fit: 'center',
  },
  {
    title: 'Venny Designo',
    description: 'A creative agency website with smooth animations and a modern design system.',
    categories: ['Website'],
    live: 'https://venny-designo.netlify.app/',
    tech: 'React, Tailwind CSS, Framer Motion',
    image: '/work/venny.webp',
  },
  {
    title: 'JDPC Enugu',
    description:
      'The website of the Justice, Development and Peace Commission, Enugu Diocese, a faith-based NGO working on social justice, good governance and community development.',
    categories: ['Website'],
    live: 'https://jdpc.netlify.app/',
    tech: 'React, TypeScript, Tailwind CSS, Framer Motion',
    image: '/work/jdpc.webp',
    fit: 'logo',
  },
  {
    title: 'Lushosa',
    description: 'An elegant storefront for hair bundles and wigs.',
    categories: ['Website'],
    live: 'https://lushosafrontend.vercel.app/',
    tech: 'React, TypeScript, Tailwind CSS',
    image: '/work/lushosa.webp',
  },
  {
    title: 'Maria Rosa Mystica Parish',
    description: 'The parish website, with events, sermons and community information.',
    categories: ['Website'],
    // Was https://mariarosamysticaparish.org/ (the domain stopped resolving, checked 28 Dec 2026).
    tech: 'React, Tailwind CSS',
    image: '/work/maria-rosa.webp',
  },
];
