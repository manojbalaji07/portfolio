import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';
import { HiArrowRight } from 'react-icons/hi';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
};
const item = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950 px-6"
    >
      {/* Orbs */}
      <div className="absolute top-24 left-1/4  w-[500px] h-[500px] bg-blue-600/10  rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Status badge */}
        <motion.div variants={item} className="mb-7 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          Open to Internship & Full-time Opportunities
        </motion.div>

        {/* Name */}
        <motion.h1 variants={item} className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight tracking-tight">
          Hi, I'm{' '}
          <span className="gradient-text">Manoj Balaji</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p variants={item} className="text-xl md:text-2xl font-semibold text-gray-400 mb-5">
          Full Stack Developer&nbsp;&nbsp;·&nbsp;&nbsp;AI & Data Science Student
        </motion.p>

        {/* Description */}
        <motion.p variants={item} className="max-w-2xl mx-auto text-gray-400 text-lg leading-relaxed mb-10">
          B.Tech student specializing in Artificial Intelligence & Data Science, passionate about
          building scalable full-stack applications and intelligent systems.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <motion.a
            href="#projects"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-2xl shadow-lg shadow-blue-600/30 transition-all duration-200"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects <HiArrowRight className="w-5 h-5" />
          </motion.a>
          <motion.a
            href="/Manoj_Balaji_Resume.pdf"
            download="Manoj_Balaji_Resume.pdf"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-gray-200 hover:border-blue-400 hover:text-blue-400 font-semibold rounded-2xl transition-all duration-200 backdrop-blur"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaDownload className="w-4 h-4" /> Download Resume
          </motion.a>
        </motion.div>

        {/* Socials */}
        <motion.div variants={item} className="flex items-center justify-center gap-4">
          <span className="text-sm text-gray-500">Find me on</span>
          <div className="flex gap-3">
            {[
              { icon: FaGithub,   href: 'https://github.com/manojbalaji07',        label: 'GitHub' },
              { icon: FaLinkedin, href: 'https://linkedin.com/in/manojbalaji2005', label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-blue-500/20 hover:border-blue-500/40 hover:text-blue-400 text-gray-400 transition-all duration-200"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-xs text-gray-600">Scroll down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-0.5 h-8 bg-gradient-to-b from-blue-500 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
