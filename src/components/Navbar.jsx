import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact' },
];

export default function Navbar({ darkMode, toggleDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const obs = navLinks.map(({ href }) => {
      const el = document.getElementById(href.replace('#', ''));
      if (!el) return null;
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActive(href.replace('#', '')); },
        { threshold: 0.35 }
      );
      o.observe(el);
      return o;
    });
    return () => obs.forEach((o) => o && o.disconnect());
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-950/80 backdrop-blur-md shadow-lg shadow-black/20 border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <motion.a
          href="#home"
          className="text-xl font-black gradient-text tracking-tight"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
        >
          &lt;Manoj/&gt;
        </motion.a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href }) => {
            const id = href.replace('#', '');
            return (
              <li key={label}>
                <motion.a
                  href={href}
                  className={`relative text-sm font-medium transition-colors duration-200 ${
                    active === id
                      ? 'text-blue-400'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  whileHover={{ y: -1 }}
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-400 rounded-full"
                    />
                  )}
                </motion.a>
              </li>
            );
          })}
        </ul>

        {/* Right: socials + toggle + hamburger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <motion.a
              href="https://github.com/manojbalaji07"
              target="_blank" rel="noopener noreferrer"
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              whileHover={{ scale: 1.15, y: -1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="GitHub"
            >
              <FaGithub className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/manojbalaji2005"
              target="_blank" rel="noopener noreferrer"
              className="p-2 rounded-lg text-gray-400 hover:text-blue-400 hover:bg-white/10 transition-all"
              whileHover={{ scale: 1.15, y: -1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-4 h-4" />
            </motion.a>
          </div>
          <ThemeToggle darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <button
            className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-gray-300"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-gray-900/95 backdrop-blur border-t border-white/5 overflow-hidden"
          >
            <ul className="px-6 py-5 flex flex-col gap-4">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-sm font-medium text-gray-300 hover:text-blue-400 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="flex gap-3 pt-2 border-t border-white/5">
                <a href="https://github.com/manojbalaji07" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><FaGithub className="w-5 h-5" /></a>
                <a href="https://linkedin.com/in/manojbalaji2005" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-400"><FaLinkedin className="w-5 h-5" /></a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
