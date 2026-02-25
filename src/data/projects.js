export const projects = [
  {
    id: 1,
    title: 'Movie Ticket Booking Application',
    description:
      'A full-stack MERN application that allows users to browse movies, select seats, book tickets, and submit reviews. Features a complete admin dashboard and integrated payment gateway.',
    longDescription:
      'Built with React.js for a dynamic frontend and Node.js/Express.js for a RESTful API backend. MongoDB handles all data including users, bookings, movies, and reviews. JWT secures authentication, and Razorpay handles payment flows.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Razorpay'],
    features: [
      'JWT-based user authentication & authorization',
      'Interactive seat selection with seat-locking logic',
      'Movie reviews & star rating system',
      'Admin dashboard for movie management',
      'Razorpay payment integration',
      'RESTful API with MVC architecture',
    ],
    highlights: [
      'Role-based access control (Admin / User)',
      'Optimized MongoDB schema design',
      'Secure & protected API endpoints',
      'Fully responsive UI',
    ],
    image: null,
    github: 'https://github.com',
    live: 'https://example.com',
    color: 'from-blue-600 to-purple-600',
    featured: true,
    tag: 'Full Stack',
  },
  {
    id: 2,
    title: 'Deepfake Detection System',
    description:
      'A Machine Learning project leveraging deep learning models to detect AI-generated deepfake images and videos with high accuracy.',
    longDescription:
      'Uses convolutional neural networks (CNN) and transfer learning to classify media as authentic or deepfake. Trained on large-scale datasets with preprocessing pipelines for robustness.',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Flask'],
    features: [
      'Real-time image & video analysis',
      'CNN-based classification model',
      'Flask REST API for inference',
      'Pre-trained model fine-tuning',
    ],
    highlights: [
      'High detection accuracy',
      'Transfer learning approach',
      'Web-based inference interface',
      'Modular & extensible pipeline',
    ],
    image: null,
    github: 'https://github.com',
    live: null,
    color: 'from-rose-600 to-orange-600',
    featured: false,
    tag: 'Machine Learning',
  },
];
