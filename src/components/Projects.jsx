import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    id: 1,
    title: 'Movie Ticket Booking App',
    description:
      'Full-stack MERN application with user authentication, interactive seat selection, movie reviews, admin dashboard, and Razorpay payment integration.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Razorpay'],
    features: [
      'JWT-based login & registration',
      'Interactive seat selection with locking',
      'Admin panel for movie management',
      'Payment gateway integration',
    ],
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80',
    github: 'https://github.com/manojbalaji07',
    live: null,
    gradient: 'from-blue-600 to-indigo-700',
    tag: 'Full Stack · MERN',
    featured: true,
  },
  {
    id: 2,
    title: 'Customer Support Ticket System',
    description:
      'Spring Boot + React.js + MySQL application for managing customer support tickets with creation, tracking, prioritization, and real-time status management.',
    tech: ['Spring Boot', 'React.js', 'MySQL', 'REST API', 'Java'],
    features: [
      'Ticket creation & assignment',
      'Priority & status management',
      'Role-based dashboards',
      'RESTful API with MVC pattern',
    ],
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&auto=format&fit=crop&q=80',
    github: 'https://github.com/manojbalaji07',
    live: null,
    gradient: 'from-emerald-600 to-teal-700',
    tag: 'Full Stack · Spring Boot',
    featured: false,
  },
  {
    id: 3,
    title: 'Personal Portfolio Website',
    description:
      'A modern, responsive developer portfolio built with React, Vite, and Tailwind CSS featuring smooth animations, dark theme, and fully responsive design.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    features: [
      'Framer Motion scroll animations',
      'Dark / light theme toggle',
      'Responsive across all devices',
      'Smooth scroll & active nav highlight',
    ],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop&q=80',
    github: 'https://github.com/manojbalaji07',
    live: null,
    gradient: 'from-violet-600 to-purple-700',
    tag: 'Frontend · Portfolio',
    featured: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest mb-3">What I've built</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-5" />
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A collection of projects I've built — spanning full-stack web apps, enterprise systems, and modern UIs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/manojbalaji07"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-300 dark:border-white/15 text-gray-600 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 dark:hover:border-blue-400 dark:hover:text-blue-400 font-semibold rounded-2xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
