export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/internship', label: 'Internship' },
  { path: '/projects', label: 'Projects' },
  { path: '/certifications', label: 'Certifications' },
  { path: '/contact', label: 'Contact' },
];

export const ABOUT_DATA = {
  introParagraphs: [
    'I am Rugmani RP, a final-year B.Tech Information Technology student at Puducherry Technological University. I am interested in exploring different areas of technology, including programming, web development, databases, and Artificial Intelligence.',
    'I enjoy learning new concepts, working on practical projects, and improving my technical skills through academic activities, internships, and workshops.',
  ],
  education: {
    degree: 'Bachelor of Technology (B.Tech) – Information Technology',
    university: 'Puducherry Technological University (PTU)',
    period: '2023 – 2027',
    coursework: [
      'Data Structures',
      'Database Management Systems',
      'Object-Oriented Programming',
      'Web Technologies',
      'Software Engineering',
    ],
  },
  careerInterests: [
    {
      title: 'Programming & Development',
      description: 'Learning programming concepts and building practical applications.',
    },
    {
      title: 'Web Development',
      description: 'Exploring website development using HTML, CSS, and JavaScript.',
    },
    {
      title: 'Database Management',
      description: 'Learning SQL, database design, and data management.',
    },
    {
      title: 'Artificial Intelligence',
      description: 'Exploring AI fundamentals and their practical applications.',
    },
  ],
  strengths: [
    {
      title: 'Problem Solving',
      description: 'Understanding problems and finding practical solutions.',
    },
    {
      title: 'Continuous Learning',
      description: 'Interested in learning new technologies.',
    },
    {
      title: 'Adaptability',
      description: 'Willing to explore different tools and technologies.',
    },
    {
      title: 'Teamwork',
      description: 'Enjoy collaborating and learning with others.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    category: 'Programming',
    description: 'Core programming languages learned through coursework and problem-solving practice.',
    items: [
      {
        name: 'Python',
        levelLabel: 'Foundational',
        summary: 'Python basics, programming logic, functions, and basic problem-solving.',
      },
      {
        name: 'C++',
        levelLabel: 'Foundational',
        summary: 'Basic syntax, control structures, functions, and object-oriented programming concepts.',
      },
    ],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    description: 'Foundational web technologies used to build structured and responsive web pages.',
    items: [
      {
        name: 'HTML',
        levelLabel: 'Practical Basics',
        summary: 'Page structure, elements, forms, and semantic HTML.',
      },
      {
        name: 'CSS',
        levelLabel: 'Practical Basics',
      },
      {
        name: 'JavaScript',
        levelLabel: 'Learning',
        summary: 'JavaScript fundamentals, variables, functions, and basic DOM concepts.',
      },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Database querying and relational concepts practised during coursework and internship.',
    items: [
      {
        name: 'SQL',
        levelLabel: 'Practical Basics',
        summary: 'Writing basic SQL queries and working with tables and records.',
      },
      {
        name: 'DBMS',
        levelLabel: 'Foundational',
        summary: 'Tables, primary keys, foreign keys, relationships, and normalization.',
      },
    ],
  },
  {
    id: 'tools',
    category: 'Development Tools',
    description: 'Tools and platforms used across academic projects, repositories, and internship work.',
    items: [
      {
        name: 'VS Code',
        levelLabel: 'Practical Basics',
        summary: 'Code editor used for programming and project development.',
      },
      {
        name: 'GitHub',
        levelLabel: 'Practical Basics',
        summary: 'Hosting and managing personal project repositories.',
      },
      {
        name: 'Microsoft Power Apps',
        levelLabel: 'Practical Basics',
        summary: 'Used during internship to develop a leave management application.',
      },
      {
        name: 'MongoDB',
        levelLabel: 'Learning',
        summary: 'Used for storing and managing data in project work.',
      },
    ],
  },
  {
    id: 'other',
    category: 'Other Learning Areas',
    description: 'Emerging domains explored through workshops, internships, and learning programs.',
    items: [
      {
        name: 'Artificial Intelligence',
        levelLabel: 'Learning',
        summary: 'Learning AI fundamentals and basic machine learning concepts.',
      },
    ],
  },
];

export const EXPERIENCE_DATA = [
  {
    id: 'kone-itec',
    company: 'KONE Elevator India Pvt. Ltd. – ITEC',
    role: 'Intern – Business Application Development',
    period: 'June 24 – July 22, 2026',
    highlights: [
      'Worked on an Employee Leave Management System using Microsoft Power Apps.',
      'Learned about business application development.',
      'Gained exposure to leave request management and workflow automation.',
    ],
    focusAreas: ['Microsoft Power Apps', 'Leave Management', 'Workflow Automation'],
  },
  {
    id: 'sysveda',
    company: 'Sysveda Information Tech Pvt. Ltd.',
    role: 'Intern – DBMS and SQL Practical Learning',
    period: 'June 25 – July 11, 2025',
    highlights: [
      'Completed practical learning in Database Management Systems (DBMS) and SQL.',
      'Practised SQL queries and table creation.',
      'Learned about primary keys, foreign keys, and database normalization.',
    ],
    focusAreas: ['SQL', 'DBMS', 'Tables', 'Keys', 'Normalization'],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'phd-online-exam-system',
    slug: 'phd-online-exam-system',
    category: 'Academic Project',
    title: 'Ph.D. Online Exam Conduction and Result Publishing System',
    shortTitle: 'Ph.D. Online Exam Conduction System',
    summary:
      'A project developed to manage the online examination process and result publishing for Ph.D. admissions.',
    thumbnailVariant: 'academic',
    tags: ['Academic Project', 'Online Examination', 'Result Publishing'],
    focusPoints: [
      'Candidate registration and examination management.',
      'Examination scheduling.',
      'Result processing and publishing.',
      'Ranking and admission-related workflows.',
    ],
    note: 'Academic project built as part of coursework.',
  },
  {
    id: 'wedrent',
    slug: 'wedrent',
    category: 'Project',
    title: 'WedRent',
    shortTitle: 'WedRent',
    summary:
      'A wedding rental e-commerce platform that allows users to browse products, manage wishlists and shopping carts, and place rental bookings.',
    thumbnailVariant: 'commerce',
    tags: ['Project', 'Wedding Rental', 'E-Commerce'],
    focusPoints: [
      'Browse wedding rental products.',
      'Manage wishlists and shopping carts.',
      'Place rental bookings.',
      'Admin functionalities for product inventory, booking, and order management.',
    ],
  },
  {
    id: 'employee-leave-management',
    slug: 'employee-leave-management',
    category: 'Internship Project',
    title: 'Employee Leave Management System',
    shortTitle: 'Employee Leave Management System',
    summary:
      'Developed using Microsoft Power Apps during my internship at KONE Elevator India Pvt. Ltd. – ITEC. A business application designed to manage employee leave requests and approval processes.',
    thumbnailVariant: 'workflow',
    tags: ['Microsoft Power Apps', 'Workflow Automation'],
    focusPoints: [
      'Developed using Microsoft Power Apps during the internship at KONE Elevator India Pvt. Ltd. – ITEC.',
      'Designed to manage employee leave requests and approval processes.',
      'Applied workflow automation and business application concepts.',
    ],
  },
];

export const CERTIFICATIONS_DATA = [
  {
    id: 'servicenow-cad',
    title: 'ServiceNow Certified Application Developer (CAD)',
    issuer: 'ServiceNow',
    category: 'Certification',
    description: 'A certification related to application development on the ServiceNow platform.',
  },
  {
    id: 'edunet-ai',
    title: 'Foundations of AI Internship',
    issuer: 'Edunet Foundation, Microsoft and AICTE',
    category: 'Learning Program',
    description: 'Completed an AI learning program covering foundational Artificial Intelligence concepts.',
  },
  {
    id: 'gyanith-2025',
    title: 'Gyanith 2025 – GenAI Workshop',
    issuer: 'NIT Karaikal',
    category: 'Technical Workshop',
    description: 'Participated in a technical workshop exploring Generative AI concepts and applications.',
  },
];
