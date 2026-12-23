import { LuHouse, LuScanFace } from 'react-icons/lu'

export const projects = [
  {
    id: 'wonderlist',
    title: 'WonderList – A property Listing Platform',
    period: 'Feb 2026 – Mar 2026',
    description:
      'A full-stack property listing platform with user authentication, property browsing and complete CRUD operations, built with MVC architecture. Uses MongoDB for storage, RESTful APIs with Express.js and a responsive UI.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'MVC', 'HTML', 'CSS', 'JavaScript'],
    icon: LuHouse,
    image: '/projects/wonderlist.png',
    liveUrl: 'https://wonderlist-uri6.onrender.com/listings',
    githubUrl: 'https://github.com/Sujalredekaer27/WonderList',
    card: 'tint',
    iconWrap: 'chip',
    tag: 'chip',
  },
  {
    id: 'deepscan',
    title: 'DeepScan – Deepfake Detection',
    period: 'Apr 2026',
    description:
      'An AI-powered platform that detects deepfakes in images and videos using an EfficientNet model that analyses six key facial features, and returns real-time predictions with confidence scores through a Flask web app.',
    tags: ['Python', 'Flask', 'OpenCV', 'EfficientNet', 'Computer Vision', 'JavaScript'],
    icon: LuScanFace,
    image: '/projects/deepscan.jpeg',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sujalredekaer27',
    card: 'tint-accent',
    iconWrap: 'chip-accent',
    tag: 'chip-accent',
  },
  {
    id: 'examvault',
    title: 'EXAMVAULT: SECURE AND TAMPER-PROOF EXAMINATION PAPER MANAGEMENT',
    period: 'June 2026 - Dec 2026',
    description:
      'An exam department platform that builds question papers automatically and uses encryption and blockchain to keep them sealed and tamper-proof until exam day.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'JavaScript'],
    icon: LuScanFace,
    image: '/projects/examvault.png',
    liveUrl: '#',
    githubUrl: 'https://github.com/Sujalredekaer27',
    card: 'tint-accent',
    iconWrap: 'chip-accent',
    tag: 'chip-accent',
  },
]
