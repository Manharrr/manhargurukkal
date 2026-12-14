import type { EducationItem, ExperienceItem, PersonalProfile } from '../types/portfolio';

export const PERSONAL_PROFILE: PersonalProfile = {
  fullName: 'Manhar Gurukkal CK',
  shortName: 'Manhar CK',
  title: 'Full-Stack Developer',
  heroLabel: 'FULL-STACK DEVELOPER · INDIA',
  specialisation: 'Python, Django, React, Next.js, AI & SaaS Applications',
  location: 'Tirur, Malappuram, Kerala, India',
  email: 'manhargurukkal2@gmail.com',
  phone: '+91 83308 21816',
  phoneHref: 'tel:+918330821816',
  currentCompany: 'Al Biruni Technologies',
  currentPosition: 'Full-Stack Developer',
  githubUrl: 'https://github.com/Manharrr',
  linkedinUrl: 'https://www.linkedin.com/in/manharck/',
  resumePath: '/Manhar-Gurukkal-CK-Resume.pdf',
  resumeFilename: 'Manhar-Gurukkal-CK-Resume.pdf',
  heroHeadline:
    'Building scalable software, intuitive digital experiences, and intelligent backend systems.',
  heroDescription: [
    "I'm a Full-Stack Developer specialising in Python, Django, React, Next.js, and AI-powered applications. I enjoy building secure, scalable, and maintainable software that solves real-world problems.",
    'Currently working as a Full-Stack Developer at Al Biruni Technologies.',
  ],
  aboutParagraphs: [
    'I am a Full-Stack Developer based in Kerala, India, with a Bachelor of Computer Applications degree from the University of Calicut.',
    'My development journey began with frontend technologies, followed by Python backend development and full-stack application engineering during my internship at Bridgeon Solutions, Calicut.',
    'I currently work as a Full-Stack Developer at Al Biruni Technologies, contributing to real-world web applications and e-commerce platforms.',
    'My technical interests include scalable backend architecture, multi-tenant SaaS platforms, secure authentication, RESTful APIs, AI-powered applications, database design, and modern frontend development.',
    'I enjoy understanding how systems work beyond the user interface, from database architecture and API communication to authentication, asynchronous processing, and cloud deployment.',
    'I believe in continuous learning, writing maintainable code, and building software that delivers meaningful value.',
  ],
};

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'al-biruni-technologies',
    company: 'Al Biruni Technologies',
    position: 'Full-Stack Developer',
    duration: 'December 2026 – Present',
    location: 'India · Remote / Hybrid',
    isCurrent: true,
    summary:
      'Developing FORME, a UK fashion e-commerce storefront and administrative dashboard using Next.js, React, TypeScript, Redux Toolkit, and Tailwind CSS within a structured monorepo.',
    responsibilities: [
      'Developing modern, responsive web applications with maintainable component architecture.',
      'Building a UK-focused e-commerce storefront and administrative dashboard.',
      'Working with Next.js, React, TypeScript, Tailwind CSS, and Redux Toolkit.',
      'Developing reusable components and scalable frontend state patterns.',
      'Implementing product browsing, shopping bag, wishlist, checkout, and account management workflows.',
      'Developing product, category, inventory, order, customer, and banner management interfaces.',
      'Implementing product colour variants and nested category hierarchies.',
      'Restructuring storefront and admin applications into a unified monorepo architecture.',
      'Implementing Zod-based schema validation across storefront and admin forms.',
      'Performing frontend testing, debugging, hydration fixes, code reviews, and technical documentation.',
      'Collaborating with senior developers using structured Git and GitHub feature-branch workflows.',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Redux Toolkit',
      'Zod',
      'Git',
      'GitHub',
    ],
  },
  {
    id: 'bridgeon-solutions',
    company: 'Bridgeon Solutions, Calicut',
    position: 'Full-Stack Developer Intern',
    duration: 'November 2025 – December 2026',
    location: 'Calicut, Kerala, India',
    isCurrent: false,
    summary:
      'Engineered full-stack web applications, multi-tenant SaaS backends, asynchronous task pipelines, and AI-powered features across Python/Django and React ecosystems.',
    responsibilities: [
      'Developed RESTful APIs using Django REST Framework and PostgreSQL.',
      'Built responsive frontend applications using React.js and Tailwind CSS.',
      'Developed schema-based multi-tenant SaaS applications with isolated tenant resolution.',
      'Implemented secure authentication using JWT, Twilio Verify OTP, RBAC, and MFA.',
      'Developed asynchronous and scheduled processing pipelines using Celery, Celery Beat, and AWS SQS.',
      'Integrated AI-powered features using FastAPI and Retrieval-Augmented Generation (RAG).',
      'Worked with Docker, AWS services, Git, and GitHub across deployment workflows.',
      'Followed structured development, debugging, and collaborative engineering practices.',
    ],
    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'React.js',
      'Tailwind CSS',
      'FastAPI',
      'Celery',
      'AWS SQS',
      'Docker',
      'AWS',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    university: 'University of Calicut',
    college: 'Majlis Arts and Science College, Valanchery',
    duration: '2022 – 2025',
    location: 'Valanchery, Malappuram, Kerala',
    highlights: [
      'Core coursework in programming, database management systems, data structures, operating systems, and software engineering fundamentals.',
      'Built foundational web development skills alongside academic computer science projects.',
    ],
  },
];
