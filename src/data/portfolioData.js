/**
 * portfolioData.js
 * ─────────────────────────────────────────────────────────────
 * Portfolio data for Darshan Chauhan
 * ─────────────────────────────────────────────────────────────
 */

// ── Personal / Hero ──────────────────────────────────────────
export const personal = {
  name:        'Darshan Chauhan',
  initials:    'DC',
  tagline:     'FULL STACK WEB DEVELOPER · COMPUTER ENGINEERING STUDENT 2027',
  subtitle:    'Full Stack MERN Developer · Aspiring Software Engineer',
  bio:         'Full Stack Web Developer and Computer Engineering student at VGEC (GTU), building responsive and feature-rich applications using React, Node.js, Express and MongoDB. Experienced in developing REST APIs, real-time applications, backend systems and Dockerized deployments, with a strong foundation in software engineering principles, backend architecture, database management, Java and problem-solving.',
  location:    'Ahmedabad, Gujarat, India • Remote',
  email:       'darshanchauhan089@gmail.com',
  phone:       '+91 7284973380',
  availability: 'Open to software engineering opportunities',

  // Social links
  github:    'https://github.com/darshan-chauhan-089',
  linkedin:  'https://www.linkedin.com/in/darshan-chauhan-5b9023276/',
  youtube:   'https://www.youtube.com/@theeveryonehere',
  twitter:   '#',
  resume:    '/assets/resume.pdf',         // served from public/assets/

  // Profile image (place in public/assets/)
  avatar:    '/assets/profile.jpg',
}

// ── Education ────────────────────────────────────────────────
export const education = [
  {
    id:        'edu-1',
    degree:    'B.E. in Computer Engineering',
    school:    'Vishwakarma Government Engineering College (VGEC)',
    university: 'Gujarat Technological University (GTU)',
    location:  'Ahmedabad, Gujarat, India',
    period:    'Aug 2023 — Mar 2027',
    type:      'Undergraduate Degree · In Progress',
    gpa:       '7.54 CGPA',
    desc:      'Pursuing a B.E. in Computer Engineering with a strong foundation in Data Structures & Algorithms, Database Management Systems, Operating Systems and Computer Networks. Complementing academic knowledge with hands-on development in full-stack web technologies, backend architecture, cloud deployment and software engineering practices. Actively involved in technical communities through IEEE Student Branch and E-Cell.',
    honors:    [],
  },
]

// ── Certifications & Technical Development ───────────────────
export const certifications = [
  {
    id:          'nptel-algo',
    role:        'Introduction to Algorithms and Analysis',
    provider:    'NPTEL',
    institution: 'IIT Kharagpur',
    period:      'Jul 2025 – Oct 2025',
    score:       '87%',
    achievement: 'Elite Certification · Top 1% Topper',
    desc:        'Completed a rigorous 12-week NPTEL course covering algorithm design and analysis, data structures, computational complexity and problem-solving techniques, achieving an Elite certification with a Top 1% ranking and an overall score of 87%.',
    tags:        ['Algorithms', 'Data Structures', 'Complexity Analysis', 'Problem Solving'],
  },
  {
    id:          'nptel-python',
    role:        'Python for Data Science',
    provider:    'NPTEL',
    institution: 'IIT Madras',
    period:      'Jul 2025 – Aug 2025',
    score:       '76%',
    achievement: 'Elite Certification',
    desc:        'Successfully completed the NPTEL Python for Data Science course, developing a foundation in Python programming, data manipulation, analytical workflows and data science fundamentals, earning an Elite certification with a score of 76%.',
    tags:        ['Python', 'NumPy', 'Pandas', 'Data Science', 'Data Analysis'],
  },
  {
    id:          'azure-cert',
    role:        'Microsoft Certified: Azure Cloud Experience',
    provider:    'Microsoft',
    institution: 'Microsoft Certified · Cloud Computing',
    period:      '2024',
    achievement: 'Microsoft Certified',
    desc:        'Earned Microsoft Azure certification, building foundational and practical competence in cloud architecture, compute instances, virtual networks, Azure App Services, Blob storage, resource management, and cloud security / IAM fundamentals.',
    tags:        ['Microsoft Azure', 'Cloud Architecture', 'IAM & Security', 'Cloud Deployment'],
  },
]

// ── Positions of Responsibility ──────────────────────────────
export const positions = [
  {
    id:       'pos-1',
    role:     'Web Master & Core Member',
    org:      'IEEE Student Branch, VGEC',
    period:   'Jul 2025 – Jan 2026',
    desc:     'Organized technical and non-technical events including FRESHCODE, Treasure Hunt, Pitcher Perfect, and industrial visits. Coordinated event execution and collaborated with teams to boost student engagement and campus tech culture.',
    tags:     ['Event Leadership', 'Web & Tech Ops', 'Team Coordination'],
  },
]

// ── Skills ───────────────────────────────────────────────────
export const skills = {
  languages: [
    { name: 'JavaScript', level: 'Advanced',     category: 'Frontend & Backend' },
    { name: 'Python',     level: 'Intermediate', category: 'Scripting & Automation' },
    { name: 'Java',       level: 'Intermediate', category: 'Core & OOP' },
    { name: 'C',          level: 'Intermediate', category: 'Systems & DSA' },
  ],
  frameworks: [
    { name: 'React.js',     level: 'Advanced',     category: 'UI & Components' },
    { name: 'Node.js',      level: 'Advanced',     category: 'Server & Runtime' },
    { name: 'Express.js',   level: 'Advanced',     category: 'REST & Middleware' },
    { name: 'Tailwind CSS', level: 'Advanced',     category: 'Modern Styling' },
    { name: 'Bootstrap',    level: 'Advanced',     category: 'Responsive Layouts' },
    { name: 'Flask',        level: 'Intermediate', category: 'Python Web APIs' },
  ],
  databases: [
    { name: 'MongoDB',  level: 'Advanced',     category: 'NoSQL & Geospatial' },
    { name: 'SQL',      level: 'Intermediate', category: 'Relational Schemas' },
  ],
  tools: [
    { name: 'Microsoft Azure', level: 'Certified',    category: 'Cloud Infrastructure' },
    { name: 'Git & GitHub',    level: 'Advanced',     category: 'Version Control' },
    { name: 'REST APIs',       level: 'Advanced',     category: 'API Engineering' },
    { name: 'Puppeteer.js',    level: 'Advanced',     category: 'Web Scraping & E2E' },
    { name: 'Socket.io',       level: 'Intermediate', category: 'Real-time WebSocket' },
    { name: 'VS Code',         level: 'Expert',       category: 'Development IDE' },
  ],
  learning: ['Data Structures & Algorithms (DSA)', 'Advanced JavaScript', 'Backend System Design'],
}

// ── Projects ─────────────────────────────────────────────────
export const projects = [
  {
    id:          'proj-1',
    index:       '01',
    title:       'JanAwaaz — Civic Issue Verification Platform',
    category:    'web',
    tags:        ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Tailwind CSS', 'JWT', 'Cloudinary', 'REST APIs'],
    period:      '2025',
    desc:        'Real-time civic-tech platform enabling geo-tagged problem reporting and community verification. Leverages MongoDB geospatial queries and Socket.IO to broadcast instant notifications to citizens within a 10km radius, transforming public reports into verified action.',
    achievement: 'Top 12 Finalist — HackTheSpring / Geek HackX Hackathon',
    highlights: [
      'Built geospatial filtering using MongoDB 2dsphere indexing and GeoJSON.',
      'Implemented real-time notifications with Socket.IO and JWT role-based access control.',
      'Designed community-driven verification workflow with admin dashboard and analytics.',
    ],
    image:       '/assets/project-1.jpg',
    github:      'https://github.com/darshan-chauhan-089',
    demo:        '#',
    featured:    true,
  },
  {
    id:          'proj-2',
    index:       '02',
    title:       'Online Trading & Investment Platform',
    category:    'web',
    tags:        ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Bootstrap', 'JavaScript'],
    period:      '2024',
    desc:        'Full-stack MERN trading simulator featuring an interactive dashboard for simulated stock trading, portfolio tracking, and order execution. Implements custom backend APIs, authentication, and a dynamic price-update engine driven by database-stored historical market data.',
    highlights: [
      'Built a responsive trading dashboard with buy/sell, holdings, positions, wallet, and watchlist.',
      'Designed a simulated LTP price-update engine powered by database-stored historical stock records.',
      'Integrated user authentication with separate informational website and trading platform modules.',
    ],
    image:       '/assets/project-2.jpg',
    github:      'https://github.com/darshan-chauhan-089',
    demo:        '#',
    featured:    true,
  },
  {
    id:          'proj-3',
    index:       '03',
    title:       'Wandurlust — Online Accommodation Platform',
    category:    'web',
    tags:        ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Bootstrap', 'Passport.js', 'Cloudinary', 'REST APIs'],
    period:      '2024',
    desc:        'Full-stack accommodation platform with complete CRUD functionality for travel listings, secure user authentication, and community reviews. Features interactive map visualization, responsive listing management, and cloud image storage.',
    highlights: [
      'Implemented full CRUD operations on listings with rating/review system and Cloudinary image uploads.',
      'Integrated interactive maps and built secure user authentication using Passport.js.',
    ],
    image:       '/assets/project-3.jpg',
    github:      'https://github.com/darshan-chauhan-089',
    demo:        '#',
    featured:    true,
  },
]

// ── Contact ──────────────────────────────────────────────────
export const contact = {
  heading:  'Let\'s Build Something Together',
  subtext:  'I\'m currently looking for internship opportunities and open to collaborating on interesting projects. Whether you have an idea, a role, or just want to connect — feel free to reach out!',
  subjects: ['Software Engineering Internship', 'Full-Stack Project', 'Open Source Collaboration', 'General Inquiry'],
}
