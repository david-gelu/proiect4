export const contacts = [
  {
    icon: 'fa-map-marker',
    text: 'Brasov, Brasov',
  },
  {
    icon: 'fa-mobile',
    text: '+4 0744 598 995',
    url: 'tel:+40744598995'
  },
  {
    icon: 'fa-envelope-o',
    text: 'david.gelu90@gmail.com',
    url: 'mailto:david.gelu90@gmail.com'
  },
  {
    icon: 'fa-linkedin-square',
    text: 'linkedin.com/in/gelu-fanel-david/',
    url: 'https://www.linkedin.com/in/gelu-fanel-david/'
  },
  {
    icon: 'fa-link',
    text: 'davidgelu.netlify.app',
    url: 'https://davidgelu.netlify.app'
  },
  {
    icon: 'fa-github',
    text: 'github.com/david-gelu',
    url: 'https://github.com/david-gelu'
  }
]

export const skills = [
  'Html',
  'Css / Scss',
  'Bootstrap',
  'Shad-cn',
  'Tailwind',
  'Styled-components',
  'Javascript',
  'React',
  'React-query',
  'Typescript',
  'NodeJs',
  'Express',
  'NextJs',
  'Prisma',
  'NextAuth',
  'MongoDB',
  'PostgreSQL',
  'SQLite',
  'REST API design',
  'Git / GitHub / GitLab',
  'Postman',
  'Docker',
  'Agile / Jira / Confluence',
]

export const education = [
  'Bachelor\'s Degree – Marketing, Faculty of Economic Sciences and Business Administration (2022 – 2025)',
  'Front-End Web Design Certification (ANC Accredited) – IT School (2019)',
]

export const personalSkills = [
  { skill: 'Problem-solving mindset', icon: 'fa-brain' },
  { skill: 'Clean and maintainable code', icon: 'fa-code' },
  { skill: 'Team collaboration', icon: 'fa-people-group' },
  { skill: 'Adaptability and fast learning', icon: 'fa-bolt' },
  { skill: 'Ownership and responsibility', icon: 'fa-shield-halved' },
]

export const languages = [
  'Romanian – Native',
  'English – Professional working proficiency',
]

export const workExperience = [
  {
    title: 'Software Developer — Everseen Limited (Sep 2020 – Present)',
    items: [
      'Concurrently developed and maintained multiple enterprise-grade React / Typescript / Node.js / MongoDB / PostgreSQL applications, including real-time analytics dashboards and a cross-platform PWA installable on desktop, tablet, and mobile — supporting media viewing, user annotations, backend-triggered actions, and data export capabilities across different business contexts.',
      'Refactored legacy processing pipeline, reducing export generation time from ~10 minutes to under 20 seconds — a 97% performance improvement.',
      'Built a reusable UI component library adopted across the platform, cutting new-feature development time and reducing UI inconsistencies across teams.',
      'Optimized front-end rendering and load times on data-heavy views through code-splitting and memoization, improving perceived performance on core dashboard screens.',
      'Collaborated closely with UX/UI designers in a cross-functional team of 3–5 developers to deliver responsive, user-focused interfaces.',
      'Worked in an Agile environment using Jira, Confluence, and GitLab — managing feature branches, rebasing, opening merge requests, and conducting code reviews as part of sprint planning and delivery.',
      'Tested and validated API routes using Postman, and containerized development environments with Docker to ensure consistent setups across the team',
    ],
  },
  {
    title: 'Head of FASO Department — Moemax Romania (Sep 2018 – Jun 2020)',
    items: [
      'Led daily operations for the department, coordinating a team to meet efficiency and productivity targets.',
      'Streamlined workflows and communication processes, reducing operational bottlenecks.',
      'Managed inventory with precision, including daily stock checks and price verification.',
    ],
  },
  {
    title: 'Sales Assistant — FASO Department, Moemax Romania (Nov 2017 – Sep 2018)',
    items: [
      'Delivered expert customer service, resolving inquiries and improving overall shopping experience.',
      'Maintained product displays for accessibility and customer engagement.',
      'Conducted daily stock checks to ensure accurate inventory levels.',
    ],
  },
  {
    title: 'Sales Assistant — Electrical & Garden Department, Leroy Merlin (Jun 2016 – Nov 2017)',
    items: [
      'Assisted customers with product selection across Electrical and Garden departments.',
      'Maintained product displays and conducted daily stock checks for optimal availability.',
    ],
  },
  {
    title: 'Head of Fresh Department — Billa Romania (Sep 2015 – Jun 2016)',
    items: [
      'Managed department operations, order processing, and inventory to minimize waste and maintain stock levels.',
      'Coordinated cross-team communication for smooth daily workflows.',
    ],
  },
  {
    title: 'Trade Worker — Billa Romania (Apr 2015 – Sep 2015)',
    items: [
      'Stocked shelves, maintained product availability, and provided customer assistance on the floor.',
    ],
  },
]

export interface Certification {
  title: string;
  items: string[];
  icon?: string;
}

export const certifications: Certification[] = [
  {
    title: 'MongoDB',
    items: ['Introduction to MongoDB – 2024'],
  },
  {
    title: 'Microsoft',
    items: ['MTA: HTML & CSS – 2021'],
  },
  {
    title: 'freeCodeCamp',
    items: [
      'Responsive Web Design',
      'JavaScript Algorithms and Data Structures',
      'Frontend Libraries',
    ],
  },
]