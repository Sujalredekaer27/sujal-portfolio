import { LuCode, LuGraduationCap, LuFolderOpen, LuTrophy } from 'react-icons/lu'

export const SITE = {
  name: 'Sujal Redekar',
  firstName: 'Sujal',
  lastName: 'Redekar',
  role: 'B.Tech CSE Student | Aspiring Software Engineer',
  intro:
    'I build full-stack web applications and AI-powered tools using Java, Python and the MERN stack.',
  status: 'Open to SDE / Software Engineering Opportunities',
  email: 'sujalredekar27@gmail.com',
  phone: '+91 9657741168',
  location: 'Kolhapur, Maharashtra, India',
  resume: '/resume.pdf',
  year: 2026,
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'dsa', label: 'DSA' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export const NAV_IDS = NAV_LINKS.map((l) => l.id)

export const STATS = [
  { icon: LuCode, value: '250+', label: 'LeetCode Problems Solved' },
  { icon: LuGraduationCap, value: '8.46', label: 'CGPA · B.Tech CSE' },
  { icon: LuFolderOpen, value: '2', label: 'Major Projects' },
  { icon: LuTrophy, value: '2', label: 'First-Place Wins' },
]

export const EDUCATION = {
  degree: 'B.Tech – Computer Science Engineering',
  college: 'D.Y. Patil School of Engineering & Management, Kolhapur',
  years: 'Expected May 2027',
  cgpa: '8.46 / 10.0',
}

export const QUOTE = {
  text: 'Code is not just about writing programs, it’s about solving real world problems.',
  author: 'Sujal Redekar',
}

export const DSA_STATS = {
  username: 'sujalredekar2005',
  profileUrl: 'https://leetcode.com/u/sujalredekar2005/',
}
