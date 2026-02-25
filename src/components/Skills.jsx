import { motion } from 'framer-motion';
import {
  SiJavascript, SiReact, SiSpringboot, SiMysql,
  SiMongodb, SiGit, SiGithub, SiPython, SiCplusplus,
  SiNodedotjs, SiExpress,
} from 'react-icons/si';
import { FaJava, FaServer } from 'react-icons/fa';

const skills = [
  { name: 'Java',       icon: FaJava,        color: 'text-orange-400',  bg: 'bg-orange-500/10  border-orange-500/20'  },
  { name: 'Python',     icon: SiPython,      color: 'text-yellow-400',  bg: 'bg-yellow-500/10  border-yellow-500/20'  },
  { name: 'C++',        icon: SiCplusplus,   color: 'text-blue-400',    bg: 'bg-blue-500/10    border-blue-500/20'    },
  { name: 'React.js',   icon: SiReact,       color: 'text-cyan-400',    bg: 'bg-cyan-500/10    border-cyan-500/20'    },
  { name: 'Spring Boot',icon: SiSpringboot,  color: 'text-green-400',   bg: 'bg-green-500/10   border-green-500/20'   },
  { name: 'Node.js',    icon: SiNodedotjs,   color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  { name: 'Express.js', icon: SiExpress,     color: 'text-gray-300',    bg: 'bg-gray-500/10    border-gray-500/20'    },
  { name: 'MySQL',      icon: SiMysql,       color: 'text-sky-400',     bg: 'bg-sky-500/10     border-sky-500/20'     },
  { name: 'MongoDB',    icon: SiMongodb,     color: 'text-green-500',   bg: 'bg-green-500/10   border-green-500/20'   },
  { name: 'REST APIs',  icon: FaServer,      color: 'text-purple-400',  bg: 'bg-purple-500/10  border-purple-500/20'  },
  { name: 'Git',        icon: SiGit,         color: 'text-red-400',     bg: 'bg-red-500/10     border-red-500/20'     },
  { name: 'GitHub',     icon: SiGithub,      color: 'text-gray-200',    bg: 'bg-gray-500/10    border-gray-500/20'    },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-gray-950">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">What I work with</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Skills & Technologies</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto" />
        </motion.div>

        {/* Skill badges */}
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ scale: 1.08, y: -3 }}
              className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-2xl border bg-gray-800/50 backdrop-blur cursor-default select-none
                          ${s.bg} hover:shadow-lg transition-all duration-200`}
            >
              <s.icon className={`w-5 h-5 ${s.color}`} />
              <span className="text-sm font-semibold text-gray-200">{s.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
