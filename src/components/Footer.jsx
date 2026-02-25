import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHeart, FaEnvelope } from 'react-icons/fa';

const links = [
  { icon: FaGithub,   href: 'https://github.com/manojbalaji07',        label: 'GitHub'   },
  { icon: FaLinkedin, href: 'https://linkedin.com/in/manojbalaji2005', label: 'LinkedIn' },
  { icon: FaEnvelope, href: 'mailto:manojbalaji216@gmail.com',         label: 'Email'    },
];

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <div>
          <span className="text-xl font-black gradient-text">&lt;Manoj/&gt;</span>
          <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">Full Stack Developer · AI & Data Science</p>
        </div>

        <p className="text-sm text-gray-400 dark:text-gray-500 flex items-center gap-1 order-last md:order-none">
          © 2025 Manoj Balaji. Built with{' '}
          <FaHeart className="text-red-500 w-3.5 h-3.5 mx-0.5" />
          using React & Tailwind CSS.
        </p>

        <div className="flex gap-3">
          {links.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank" rel="noopener noreferrer"
              aria-label={label}
              className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/8
                         text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400
                         hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:border-blue-200 dark:hover:border-blue-500/30 transition-all"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon className="w-4 h-4" />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}
