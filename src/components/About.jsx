import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiAcademicCap } from 'react-icons/hi';

export default function About() {
  const ref  = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-24 px-6 bg-gray-900">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">Who I am</p>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto" />
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left: Visual card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-px shadow-2xl shadow-blue-500/20">
              <div className="bg-gray-900 rounded-3xl p-10 flex flex-col items-center justify-center gap-5 text-center min-h-[340px]">
                <div className="p-4 bg-blue-500/15 rounded-2xl border border-blue-500/20">
                  <HiAcademicCap className="w-12 h-12 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Manoj Balaji</h3>
                  <p className="text-blue-400 font-semibold text-sm mb-3">B.Tech AI & Data Science</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Passionate developer with a keen interest in building intelligent,<br/>
                    scalable solutions that make an impact.
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap justify-center mt-1">
                  {['MERN Stack', 'Spring Boot', 'MySQL'].map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs bg-blue-500/15 text-blue-300 border border-blue-500/25">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>


          </motion.div>

          {/* Right: Text + highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            <motion.a
              href="#contact"
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 w-fit bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 transition-all"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Let's Connect
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
