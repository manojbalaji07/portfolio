export const projects = [
  {
    id: 1,
    title: 'Mobile Movie Ticket Booking Application',
    description:
      'A full-stack movie ticket booking platform with a React.js frontend and Spring Boot backend, featuring real-time seat selection, booking confirmation, and secure user authentication.',
    longDescription:
      'Built with React.js for a dynamic frontend and Spring Boot for a RESTful API backend. MySQL handles relational data for users, movies, shows, and bookings with efficient query handling.',
    tech: ['React.js', 'Spring Boot', 'REST APIs', 'MySQL'],
    features: [
      'Real-time seat selection & booking confirmation',
      'Secure user authentication & authorization',
      'RESTful API integration for all features',
      'Relational database models for movies, shows & bookings',
      'Efficient query handling and data integrity',
    ],
    highlights: [
      'Spring Boot + React.js full-stack architecture',
      'Normalized MySQL schema design',
      'Secure & protected REST API endpoints',
      'Fully responsive UI',
    ],
    image: '/cinebook-dashboard.png',
    github: 'https://github.com/manojbalaji07',
    live: null,
    gradient: 'from-blue-600 to-purple-600',
    featured: true,
    tag: 'Full Stack',
  },
  {
    id: 2,
    title: 'Customer Support Ticket Management System',
    description:
      'A full-stack ticket management system built with Spring Boot, React.js, REST APIs, and MySQL, featuring ticket prioritization, role-based access control, and automated workflow updates.',
    longDescription:
      'Developed using Spring Boot for the backend and React.js for the frontend. Implements role-based access control, ticket status tracking, and automated workflow logic with a normalized MySQL database schema.',
    tech: ['Spring Boot', 'React.js', 'REST APIs', 'MySQL'],
    features: [
      'Ticket prioritization & status tracking',
      'Role-based access control (Admin / Agent / User)',
      'Automated workflow updates',
      'Normalized database schema with data integrity',
      'Backend validation & optimized query design',
    ],
    highlights: [
      'Clean MVC architecture with Spring Boot',
      'Efficient MySQL schema design',
      'RESTful API with proper validation',
      'Responsive React.js frontend',
    ],
    image: null,
    github: 'https://github.com/manojbalaji07',
    live: null,
    gradient: 'from-green-600 to-teal-600',
    featured: false,
    tag: 'Full Stack',
  },
  {
    id: 3,
    title: 'Sign Language Detection System',
    description:
      'A real-time gesture recognition system using Python and OpenCV that detects and classifies hand signs using trained machine learning models with live camera feed inference.',
    longDescription:
      'Uses Python and OpenCV for real-time hand tracking and image preprocessing. Machine learning models were trained for hand sign classification with a live camera detection and prediction overlay pipeline.',
    tech: ['Python', 'OpenCV', 'Machine Learning'],
    features: [
      'Real-time camera feed detection',
      'Hand sign classification with ML models',
      'Image preprocessing pipeline',
      'Prediction overlay on live video stream',
    ],
    highlights: [
      'Real-time inference using OpenCV',
      'ML model trained on gesture datasets',
      'Modular & extensible pipeline',
      'Lightweight and fast detection',
    ],
    image: null,
    github: 'https://github.com/manojbalaji07',
    live: null,
    gradient: 'from-rose-600 to-orange-600',
    featured: false,
    tag: 'Machine Learning',
  },
  {
    id: 4,
    title: 'Developer Portfolio',
    description:
      'A modern, fully responsive personal portfolio built with React.js and Tailwind CSS, featuring dark/light mode, smooth animations, and a clean UI to showcase projects and skills.',
    longDescription:
      'Built with Vite + React.js and styled using Tailwind CSS. Features Framer Motion animations, dark/light theme toggle, and sections for Hero, About, Skills, Projects, and Contact.',
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    features: [
      'Dark / Light theme toggle',
      'Framer Motion page animations',
      'Responsive across all devices',
      'Project showcase with live demos',
      'Downloadable resume integration',
    ],
    highlights: [
      'Deployed on Vercel',
      'Clean component-based architecture',
      'Optimized build with Vite',
      'Accessible & SEO-friendly markup',
    ],
    image: '/portfolio-preview.png',
    github: 'https://github.com/manojbalaji07',
    live: 'https://manojbalaji.vercel.app',
    gradient: 'from-violet-600 to-pink-600',
    featured: true,
    tag: 'Frontend',
  },
];
