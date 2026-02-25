import { motion } from 'framer-motion';
import {
  SiReact, SiSpringboot, SiMysql, SiMongodb, SiGit, SiGithub,
  SiPython, SiCplusplus, SiNodedotjs, SiExpress,
} from 'react-icons/si';
import { FaJava, FaServer } from 'react-icons/fa';

const skills = [
  { name: 'Java',        icon: FaJava,       color: 'text-orange-500 dark:text-orange-400', bg: 'bg-orange-50  dark:bg-orange-500/10  border-orange-200  dark:border-orange-500/20'  },
  { name: 'Python',      icon: SiPython,     color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50  dark:bg-yellow-500/10  border-yellow-200  dark:border-yellow-500/20'  },
  { name: 'C++',         icon: SiCplusplus,  color: 'text-blue-600   dark:text-blue-400',   bg: 'bg-blue-50    dark:bg-blue-500/10    border-blue-200    dark:border-blue-500/20'    },
  { name: 'React.js',    icon: SiReact,      color: 'text-cyan-600   dark:text-cyan-400',   bg: 'bg-cyan-50    dark:bg-cyan-500/10    border-cyan-200    dark:border-cyan-500/20'    },
  { name: 'Spring Boot', icon: SiSpringboot, color: 'text-green-600  dark:text-green-400',  bg: 'bg-green-50   dark:bg-green-500/10   border-green-200   dark:border-green-500/20'   },
  { name: 'Node.js',     icon: SiNodedotjs,  color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20' },
  { name: 'Express.js',  icon: SiExpress,    color: 'text-gray-700   dark:text-gray-300',   bg: 'bg-gray-100   dark:bg-gray-500/10    border-gray-300    dark:border-gray-500/20'    },
  { name: 'MySQL',       icon: SiMysql,      color: 'text-sky-600    dark:text-sky-400',    bg: 'bg-sky-50     dark:bg-sky-500/10     border-sky-200     dark:border-sky-500/20'     },
  { name: 'MongoDB',     icon: SiMongodb,    color: 'text-green-600  dark:text-green-500',  bg: 'bg-green-50   dark:bg-green-500/10   border-green-200   dark:border-green-500/20'   },
  { name: 'REST APIs',   icon: FaServer,     color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50  dark:bg-purple-500/10  border-purple-200  dark:border-purple-500/20'  },
  { name: 'Git',         icon: SiGit,        color: 'text-red-600    dark:text-red-400',    bg: 'bg-red-50     dark:bg-red-500/10     border-red-200     dark:border-red-500/20'     },
  { name: 'GitHub',      icon: SiGithub,     color: 'text-gray-800   dark:text-gray-200',   bg: 'bg-gray-100   dark:bg-gray-500/10    border-gray-300    dark:border-gray-500/20'    },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">What I work with</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">Skills & Technologies</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.08, y: -3 }}
              className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl border ${s.bg} cursor-default select-none hover:shadow-md transition-all duration-200`}
            >
              <s.icon className={`w-5 h-5 ${s.color}`} />
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{s.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
