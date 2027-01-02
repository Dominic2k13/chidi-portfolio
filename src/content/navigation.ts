import type { IconType } from 'react-icons';
import { FaBriefcase, FaCode, FaDumbbell, FaGraduationCap } from 'react-icons/fa';

export const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'Projects', id: 'projects' },
  { name: 'Teaching', id: 'teaching' },
  { name: 'Fitness', id: 'fitness' },
  { name: 'Experience', id: 'experience' },
  { name: 'About', id: 'about' },
];

export const areas: { title: string; text: string; id: string; icon: IconType }[] = [
  { title: 'Projects', text: "Web and mobile apps I've built", id: 'projects', icon: FaCode },
  { title: 'Teaching', text: 'Science lessons and video', id: 'teaching', icon: FaGraduationCap },
  { title: 'Fitness', text: 'Exercise and personal growth', id: 'fitness', icon: FaDumbbell },
  { title: 'Experience', text: "People and teams I've built for", id: 'experience', icon: FaBriefcase },
];
