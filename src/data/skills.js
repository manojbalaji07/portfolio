import { FaReact, FaNodeJs, FaGitAlt, FaDatabase } from 'react-icons/fa';
import { SiJavascript, SiHtml5, SiCss3, SiExpress, SiMongodb, SiTailwindcss, SiPostman, SiVite } from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';

export const skillCategories = [
  {
    id: 1,
    category: 'Frontend',
    icon: FaReact,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
    skills: [
      { name: 'React.js', icon: FaReact, color: 'text-cyan-400' },
      { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400' },
      { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500' },
      { name: 'CSS3', icon: SiCss3, color: 'text-blue-500' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-teal-400' },
      { name: 'Vite', icon: SiVite, color: 'text-purple-400' },
    ],
  },
  {
    id: 2,
    category: 'Backend',
    icon: FaNodeJs,
    color: 'text-green-400',
    bg: 'bg-green-500/10 border-green-500/20',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, color: 'text-green-400' },
      { name: 'Express.js', icon: SiExpress, color: 'text-gray-400' },
    ],
  },
  {
    id: 3,
    category: 'Database',
    icon: FaDatabase,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
    ],
  },
  {
    id: 4,
    category: 'Tools',
    icon: FaGitAlt,
    color: 'text-orange-400',
    bg: 'bg-orange-500/10 border-orange-500/20',
    skills: [
      { name: 'Git', icon: FaGitAlt, color: 'text-orange-500' },
      { name: 'VS Code', icon: VscCode, color: 'text-blue-400' },
      { name: 'Postman', icon: SiPostman, color: 'text-orange-400' },
    ],
  },
];
