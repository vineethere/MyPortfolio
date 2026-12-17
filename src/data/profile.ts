// Everything on this page comes from facts that can be checked:
// public sources (Google Play, SKOCH) or the linked repositories.

export const profile = {
  name: 'Vineet Arora',
  role: 'Frontend engineer',
  email: 'vineetarora2001@gmail.com',
  github: 'https://github.com/vineethere',
  linkedin: 'https://linkedin.com/in/vineet-arora-tech',
  location: 'Mumbai, India',
  lookingFor: 'Open to frontend and full-stack roles in Mumbai, Bengaluru and Pune',
  resumes: [
    { label: 'Frontend resume (PDF)', href: '/Vineet_Arora_Resume_Frontend.pdf' },
    { label: 'Full-stack resume (PDF)', href: '/Vineet_Arora_Resume_FullStack.pdf' },
  ],
};

export type Product = {
  name: string;
  where: string;
  scale?: { value: string; label: string; source?: string };
  work: string;
};

export const job = {
  title: 'Software Engineer',
  company: 'Jio Platforms Limited',
  period: 'Oct 2023 – present',
  place: 'Navi Mumbai',
};

export const products: Product[] = [
  {
    name: 'Mobile devices storefront',
    where: 'Jio.com',
    scale: { value: '6.3M+', label: 'visitors' },
    work: 'Product discovery and listing flows, dynamic pricing display, and third-party integrations in the purchase journey.',
  },
  {
    name: 'JioFiber Home Move',
    where: 'Jio.com',
    work: 'A self-service relocation journey in React: serviceability lookup, relocation request and appointment booking, with loading, validation and error states so customers can move without calling support.',
  },
  {
    name: 'Jio.com and MyJio',
    where: 'Consumer web',
    scale: { value: '500M+', label: 'MyJio downloads on Google Play', source: 'https://play.google.com/store/apps/details?id=com.jio.myjio' },
    work: 'Multi-step UI workflows and reusable React components, REST API integration, and state managed with Redux Toolkit and hooks.',
  },
  {
    name: 'Opinio',
    where: 'Internal survey platform',
    scale: { value: '30+', label: 'internal teams, SKOCH Award nominee', source: 'https://exhibition.skoch.in/beacon-of-hope/jio-opinio-customer-survey-platform-jio-platforms-ltd/' },
    work: 'Reusable components and survey-creation workflows for a platform that replaced third-party survey tools.',
  },
];

export type Repo = { name: string; href: string; count: string; countLabel: string; summary: string };

export const repos: Repo[] = [
  {
    name: 'JavaScript internals',
    href: 'https://github.com/vineethere/JavaScript-Quizes-Solved-bigfrontendDev-',
    count: '114',
    countLabel: 'BFE.dev quizzes solved',
    summary: 'Event loop ordering, Promise chains, hoisting, closures, this binding, prototypes and coercion. Each file holds the snippet, my answer and why.',
  },
  {
    name: 'Event management REST API',
    href: 'https://github.com/vineethere/Backend-System-for-a-Virtual-Event-Management-Platform',
    count: '22',
    countLabel: 'integration tests',
    summary: 'Node.js and Express 5 with JWT auth, organizer and attendee roles, ownership checks taken from the token, and one error handler for 400/401/403/404/409.',
  },
  {
    name: 'DSA in JavaScript',
    href: 'https://github.com/vineethere/DSA-JavaScript-',
    count: '63',
    countLabel: 'problems across 12 patterns',
    summary: 'Sliding window, binary search on the answer, monotonic stack, trees, graphs and backtracking, plus a heap, trie and hash map built from scratch.',
  },
];

export const skills = [
  {
    heading: 'What I use at work',
    note: 'Three years in production at Jio',
    items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Redux Toolkit', 'React Hooks', 'REST API integration', 'Code splitting and lazy loading', 'Webpack', 'Git and Azure DevOps'],
  },
  {
    heading: 'What I have built on my own',
    note: 'Linked above, with tests',
    items: ['Node.js', 'Express', 'JWT and role-based access', 'Jest and Supertest', 'Vitest and Testing Library', 'View Transitions API', 'GitHub Actions'],
  },
  {
    heading: 'What I am learning now',
    note: 'Airtribe: AI-first software engineering',
    items: ['Node.js internals', 'Low-level design', 'SQL and data modelling', 'Next.js'],
  },
];
