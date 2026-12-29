
export const profile = {
  name: 'Hailemichael Tamirat',
  role: 'Junior Full-Stack Developer',
  intro:[
    'Building modern web applications with React, Next.js, and Go. I develop responsive user interfaces and backend services, working with PostgreSQL, REST APIs, and modern development tools. Currently seeking internship and junior developer opportunities.'
  ],
  email: 'hailemichaeltamirat21@gmail.com',
  location: 'Addis Ababa, Ethiopia', 
  github: 'https://github.com/henomi', 
  linkedin: 'https://www.linkedin.com/in/hailemichael-tamirat-5a7836372', 
  cvUrl: '/Hailemichael Tamirat_CV.pdf',
  cvFileName: 'Hailemichael Tamirat-CV.pdf',
}

export const now = [
  { label: 'Building', value: 'Adis Eatery, a restaurant menu and ordering app & Multi-Tenant Field Service & Maintenance management system, for companies to streamline their operations' },
  { label: 'Learning', value: 'Advanced Go (Golang) concepts and backend architecture, ci/cd pipelines, software architecture' },
  { label: 'Looking for', value: 'Internships and junior developer roles' },
]

export const about = [
  'I\'m a software developer passionate about building useful, user-friendly web applications.',
  'My core stack includes React, Next.js, TypeScript, and Tailwind CSS. I also work with Go (Golang), PostgreSQL, and REST APIs to build full-stack applications.',
  'I use Git, GitHub, Docker, and Docker Compose in my development workflow.',
  'I enjoy learning by building real projects, solving practical problems, and turning ideas into working software. I\'m looking forward to contributing to a development team and growing as an engineer.',
  'My goal is to grow into a well rounded full-stack software engineer who can contribute across the entire application development process.'
]

export const skills = [
  {
    group: 'Comfortable with',
    items: ['Nextjs', 'React','TypeScript', 'JavaScript', 'HTML & CSS', 'Tailwind CSS','REST APIs','Go(golang)','PostgreSQL','MySQL', 'Docker','Git & GitHub'],
  },
  {
    group: 'Learning now',
    items: ['go(golang)', 'nodejs', 'Databases', 'Full-stack architecture'],
  },
]


export const projects = [
  {
    id: 'adis-eatery',
    title: 'Adis Eatery',
    kind: 'Restaurant menu and ordering app',
    visual: 'eatery',
    summary:
      'A Nextjs frontend for a restaurant. Customers browse the menu, add dishes to a cart and place an order, Track order, with Admin Dashboard to manage dishes and orders.',
    highlights: [
      'Menu data loaded from a backend API instead of local JSON',
      'Cart and ordering flow, not just a read only menu',
      'Tracking Map',
    ],
    stack: ['Nextjs', 'Tailwind CSS', 'REST API'],
    repo: 'https://github.com/henomi/IBT---Canada---Projects/tree/main/module-03-react-nextjs/next/my-next-app',
    live: 'https://ibt-canada-projects-als7.vercel.app/',
  },
  {
    id: 'Multi-Tenant-Field-Service-And-Maintenance-management-system',
    title: 'Multi-Tenant Field Service & Maintenance',
    kind: 'Field service operations platform',
    visual: 'serviceOps',
    summary:
      'A multi-tenant field service and maintenance platform for managing customer requests, work orders, technicians, assets, service schedules and maintenance operations.',
    highlights: [
      'Tenant-isolated operations for customers, assets and service teams',
      'Work order dispatch, technician assignment and maintenance scheduling',
      'SLA tracking and operational dashboards for field service workflows',
    ],
    stack: ['React','TypeScript','Tailwind CSS','Golang', 'PostgreSQL'],
    repo: 'https://github.com/henomi/simbatech_serviceOps', 
    live: 'https://simbatech-service-ops.vercel.app/',
  },
]
