export const projects = [
  {
    id: 'visualible',
    badge: 'Live Production Platform',
    title: 'Visualible',
    subtitle: 'Smart eBook Platform',
    description: 'Worked on the admin dashboard and backend of Visualible, a live smart eBook platform for user role management and content distribution.',
    techTags: ['Next.js', 'Node.js', 'Express.js', 'MySQL', 'Redis', 'AWS'],
    features: [
      'User role management and content distribution',
      'Production backend APIs for live traffic',
      'Redis-backed backend processing'
    ],
    liveDemo: 'https://visualible.com',
    github: '#',
    image: '/images/visualible-preview.png'
  },
  {
    id: 'dynamic-form-builder',
    badge: 'Full Stack • React + Node',
    title: 'Dynamic Form Builder',
    subtitle: 'Branching Multi-Step Forms',
    description: 'Designed a dynamic form engine with complex branching logic, predictable Redux state, secure authentication, session management, and Stripe payments.',
    techTags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Redux Toolkit', 'Stripe', 'JWT'],
    features: [
      'Dynamic branching and conditional form rendering',
      'Redux Toolkit state management across multi-step flows',
      'HTTP-only cookie authentication and session management',
      'Stripe payment integration'
    ],
    liveDemo: 'https://www.getformly.com/',
    github: '#',
    image: '/images/dynamic-form-preview.png'
  },
  {
    id: 'edtech',
    badge: 'Full Stack • Analytics',
    title: 'EdTech Platform',
    subtitle: 'Academic Analytics and Reporting',
    description: 'Built backend cron jobs for student leaderboards and end-of-term reports, plus automated performance analytics emails using responsive HTML templates.',
    techTags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Cron Jobs', 'HTML5', 'CSS3'],
    features: [
      'Weekly student leaderboard automation',
      'End-of-term academic report generation',
      'Responsive performance analytics email templates',
      'Automated student and parent notifications'
    ],
    liveDemo: 'https://www.digimaker.com.au/',
    github: '#',
    image: '/images/edtech-preview.png'
  }
];