import { FaReact, FaGitAlt, FaDatabase, FaGithub, FaJava } from 'react-icons/fa';
import { SiJavascript, SiHtml5, SiCss3, SiSpringboot, SiMysql, SiPython, SiOpencv } from 'react-icons/si';
import { TbBrandCpp } from 'react-icons/tb';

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
    ],
  },
  {
    id: 2,
    category: 'Backend',
    icon: FaJava,
    color: 'text-red-400',
    bg: 'bg-red-500/10 border-red-500/20',
    skills: [
      { name: 'Java', icon: FaJava, color: 'text-red-400' },
      { name: 'Spring Boot', icon: SiSpringboot, color: 'text-green-500' },
      { name: 'Python', icon: SiPython, color: 'text-yellow-400' },
      { name: 'C++', icon: TbBrandCpp, color: 'text-blue-500' },
    ],
  },
  {
    id: 3,
    category: 'Database',
    icon: FaDatabase,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: 'text-blue-500' },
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
      { name: 'GitHub', icon: FaGithub, color: 'text-gray-400' },
      { name: 'OpenCV', icon: SiOpencv, color: 'text-green-400' },
    ],
  },
];
