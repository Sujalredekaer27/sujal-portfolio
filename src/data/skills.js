import { FaJava, FaHtml5, FaCss3Alt, FaGithub } from 'react-icons/fa'
import {
  SiJavascript,
  SiPython,
  SiC,
  SiBootstrap,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiGit,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import {
  LuCode,
  LuGlobe,
  LuDatabase,
  LuWrench,
  LuLayers,
  LuUsers,
  LuNetwork,
  LuBox,
  LuHardDrive,
  LuPuzzle,
  LuMessageSquare,
  LuLightbulb,
  LuLanguages,
} from 'react-icons/lu'

export const skills = [
  {
    title: 'Programming Languages',
    icon: LuCode,
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'Python', icon: SiPython },
      { name: 'C', icon: SiC },
      { name: 'JavaScript', icon: SiJavascript },
    ],
    card: 'tint',
    iconWrap: 'chip',
  },
  {
    title: 'Web Technologies',
    icon: LuGlobe,
    items: [
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'MERN Stack', icon: LuLayers },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Express.js', icon: SiExpress },
      { name: 'React.js', icon: SiReact },
      { name: 'Node.js', icon: SiNodedotjs },
    ],
    card: 'tint-accent',
    iconWrap: 'chip-accent',
  },
  {
    title: 'Databases',
    icon: LuDatabase,
    items: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
    card: 'tint',
    iconWrap: 'chip',
  },
  {
    title: 'Tools & IDEs',
    icon: LuWrench,
    items: [
      { name: 'VS Code', icon: VscVscode },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: FaGithub },
    ],
    card: 'tint-accent',
    iconWrap: 'chip-accent',
  },
  {
    title: 'CS Fundamentals',
    icon: LuLayers,
    items: [
      { name: 'Data Structures & Algorithms', icon: LuNetwork },
      { name: 'OOP', icon: LuBox },
      { name: 'Operating Systems', icon: LuHardDrive },
      { name: 'DBMS', icon: LuDatabase },
    ],
    card: 'tint',
    iconWrap: 'chip',
  },
  {
    title: 'Soft Skills & Languages',
    icon: LuUsers,
    items: [
      { name: 'Problem-Solving', icon: LuPuzzle },
      { name: 'Teamwork', icon: LuUsers },
      { name: 'Communication', icon: LuMessageSquare },
      { name: 'Creativity', icon: LuLightbulb },
      { name: 'English', icon: LuLanguages },
      { name: 'Hindi', icon: LuLanguages },
      { name: 'Marathi', icon: LuLanguages },
    ],
    card: 'tint-accent',
    iconWrap: 'chip-accent',
  },
]
