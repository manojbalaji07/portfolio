import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { HiStar } from 'react-icons/hi';

export default function ProjectCard({ project, index }) {
  const { title, description, tech, features, image, github, live, gradient, featured, tag } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group flex flex-col bg-gray-800/50 border border-white/8 rounded-3xl overflow-hidden
                 hover:border-white/20 hover:shadow-2xl hover:shadow-blue-500/10
                 backdrop-blur-sm transition-all duration-350"
    >
      {/* Banner image */}
      <div className={`relative h-48 bg-gradient-to-br ${gradient} overflow-hidden flex-shrink-0`}>
        {image && (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-500"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Overlay tags */}
        <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
          <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur text-white text-xs font-semibold border border-white/20">
            {tag}
          </span>
          {featured && (
            <span className="px-3 py-1 rounded-full bg-yellow-400/90 text-yellow-900 text-xs font-bold flex items-center gap-1">
              <HiStar className="w-3 h-3" /> Featured
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
          {description}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-4">
          {features.slice(0, 3).map((f) => (
            <li key={f} className="flex items-start gap-2 text-xs text-gray-300">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 bg-blue-500/10 text-blue-300 text-xs font-semibold rounded-lg border border-blue-500/20"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-auto">
          {github && (
            <motion.a
              href={github}
              target="_blank" rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold rounded-xl transition-all"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaGithub className="w-4 h-4" /> GitHub
            </motion.a>
          )}
          {live ? (
            <motion.a
              href={live}
              target="_blank" rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-600/20 transition-all"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaExternalLinkAlt className="w-3.5 h-3.5" /> Live Demo
            </motion.a>
          ) : (
            <div className="flex-1 inline-flex items-center justify-center py-2.5 text-gray-500 text-xs border border-dashed border-gray-700 rounded-xl">
              Demo Coming Soon
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
