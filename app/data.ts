export const contact = {
  email: 'o.ifeoluwah@gmail.com',
  github: 'https://github.com/Ifeoluwa5983',
  linkedin: 'https://linkedin.com/in/ifeoluwa-oluwafemi/',
  shop: 'https://github.com/Ifeoluwa5983/aiconnect-shop-mcp',
  medium: 'https://medium.com/@o.ifeoluwah',
};

export const typedLines = [
  'Build a payments flow that never double charges',
  'Build an MCP server for a shop',
  'Build inventory jobs that finish for big stores',
  'Build LLM workflows that validate their output',
];

export const stack = ['TypeScript', 'Node.js', 'NestJS', 'PHP', 'Laravel', 'Python', 'FastAPI', 'Django', 'PostgreSQL', 'Redis',
  'MongoDB', 'OpenAI', 'Claude', 'MCP', 'Paystack', 'Stripe', 'Docker', 'AWS', 'Java', 'Spring Boot'];

export const figures = [
  { value: 380000, suffix: '', label: 'merchants on the platform I work on at Bumpa' },
  { value: 100000, suffix: '+', label: 'requests a day through the Bumpa backend' },
  { value: 40, suffix: '%+', label: 'faster API responses at PaveHQ' },
];

export interface Project {
  title: string;
  where: string;
  body: string;
  points: string[];
  tags: string[];
  color?: string;
  link?: string;
  flow?: string[];
  feature?: boolean;
}

export const projects: Project[] = [
  {
    feature: true,
    title: 'Threadline: a shop assistant over MCP',
    where: 'Open source · 2026',
    body: "A shop whose catalog, stock and orders are served as MCP tools, with an AI Connect chat that answers on the visitor's own AI account. Ordering sits behind an approval card, and the server keeps it correct on its own.",
    points: [
      'Stock rows locked in one transaction: ten buyers racing for the last item get exactly one order',
      'Duplicate orders refused within a minute, unpaid reservations released after 30 minutes',
      "Order tracking that reveals nothing about other people's orders, plus rate limiting",
    ],
    tags: ['TypeScript', 'MCP', 'PostgreSQL', 'Express', '27 tests'],
    link: contact.shop,
    flow: ['Visitor asks for 2 black tees', 'AI checks stock with get_product', 'Visitor approves the order card', 'Server locks, checks, commits'],
  },
  {
    color: 'var(--accent)',
    title: 'Inventory duplication that finishes',
    where: 'Bumpa · Laravel',
    body: 'Copying inventory across store locations timed out or failed for large stores.',
    points: [
      'Reworked into Laravel batch jobs of up to 200 rows that never split a product from its variants',
      'Fixed duplicate records and race conditions with better locking',
      'Large stores now complete the duplication',
    ],
    tags: ['PHP', 'Laravel', 'Queues', 'Concurrency'],
  },
  {
    color: 'var(--lilac)',
    title: 'AI workflows for counsellor matching',
    where: 'PaveHQ · OpenAI and Claude',
    body: 'Designed and own the LLM workflows that clean and validate counsellor data and match counsellors to students.',
    points: [
      'Matching on academic, geographic and program criteria',
      'Model output treated as untrusted input, validated before it touches records',
      'Together they saved days of manual work every week',
    ],
    tags: ['Node.js', 'NestJS', 'OpenAI', 'Claude'],
  },
  {
    color: 'var(--mint)',
    title: 'Bumpa Intelligence',
    where: 'Bumpa · AI features',
    body: "AI features that take simple tasks off merchants' hands on a platform used by 380,000 merchants.",
    points: ['Product image generation', 'Product description generation', 'Product creation'],
    tags: ['PHP', 'Laravel', 'LLMs'],
  },
  {
    color: 'var(--sky)',
    title: 'Payments that stay consistent',
    where: 'PaveHQ and Washay',
    body: 'Payment flows where money and state must agree, even when providers call back late or twice.',
    points: [
      'Kept payment states consistent across asynchronous provider callbacks, with validation and failure handling',
      'Built Paystack payments with escrow at Washay, released to the creator once the brand verifies the work',
    ],
    tags: ['Paystack', 'Webhooks', 'Node.js'],
  },
  {
    color: 'var(--peach)',
    title: 'Gabbi Health backend',
    where: 'Enyata · client project',
    body: 'Built the whole backend of an app connecting patients with hospitals.',
    points: ['Data models, sign-up and authentication', 'Appointments with doctors, test requests and results', 'Hospitals sign up and upload results'],
    tags: ['TypeScript', 'Express', 'PostgreSQL'],
  },
];

export const careerStart = 2019 + 8 / 12;
export const careerEnd = 2027;

export const jobs = [
  { role: 'Full Stack Engineer', co: 'Bumpa', when: 'Jan 2026 – now', from: 2026, to: careerEnd,
    text: 'Commerce platform for small businesses: Laravel backend, React, Next.js and Vue frontends. Storefront and orders, inventory, merchant- and location-scoped permissions, API performance and caching.' },
  { role: 'Senior Backend Engineer', co: 'PaveHQ', when: 'Apr 2023 – Dec 2025', from: 2023.25, to: 2026,
    text: 'EdTech platform for 5,000+ students and counsellors on Node.js and NestJS. Payments, REST APIs, JWT and RBAC security, and the OpenAI and Claude workflows.' },
  { role: 'Senior Software Engineer', co: 'Enyata', when: 'Apr 2022 – Mar 2023', from: 2022.25, to: 2023.25,
    text: 'NestJS risk management system with BVN, NIN and PVC identity checks and email risk scoring. Versioned APIs, test-driven development with over 80% coverage.' },
  { role: 'Backend Engineer', co: 'Integrated Software Services', when: 'Apr 2021 – Mar 2022', from: 2021.25, to: 2022.25,
    text: 'Fixed long-standing concurrency bottlenecks in legacy Java services with distributed caching and parallel processing.' },
  { role: 'Software Engineer', co: 'Semicolon Africa', when: 'Sep 2019 – Mar 2021', from: careerStart, to: 2021.25,
    text: 'Spring Boot microservices over REST and gRPC on AWS and GCP, with Docker, Kubernetes, Jenkins and Terraform.' },
];

export const skills: [string, string[]][] = [
  ['Languages', ['TypeScript', 'JavaScript', 'PHP', 'Python', 'Java']],
  ['Frameworks', ['Node.js', 'NestJS', 'Express', 'Laravel', 'FastAPI', 'Django', 'Spring Boot', 'React', 'Next.js', 'Vue']],
  ['AI and LLMs', ['OpenAI', 'Claude', 'Gemini', 'LangChain', 'CrewAI', 'RAG', 'MCP', 'Prompt design']],
  ['Data', ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch']],
  ['APIs and payments', ['REST', 'gRPC', 'Webhooks', 'OAuth 2.0', 'JWT', 'Paystack', 'Flutterwave', 'Stripe']],
  ['Cloud and delivery', ['AWS', 'GCP', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Jest', 'TDD']],
];

export const articles = [
  {
    title: 'Building a Multi-Platform Social Media Publishing Workflow Engine with Python and Prefect',
    date: 'Mar 2026', read: '9 min read', color: 'var(--sky)',
    blurb: 'A workflow engine that schedules and publishes content to TikTok, Instagram and Facebook, built with Python and Prefect.',
    tags: ['Python', 'Prefect', 'Scheduling'],
    url: 'https://medium.com/@o.ifeoluwah/building-a-multi-platform-social-media-publishing-workflow-engine-with-python-and-prefect-6d7744b08bf7',
  },
  {
    title: 'Building a Ride-Sharing Application Using OOP Principles',
    date: 'Mar 2026', read: '10 min read', color: 'var(--mint)',
    blurb: 'The core ideas of object-oriented programming in Java, worked through as the design of a ride-sharing app like Uber or Bolt.',
    tags: ['Java', 'Spring Boot 3', 'OOP'],
    url: 'https://medium.com/@o.ifeoluwah/building-a-ride-sharing-application-using-oop-principles-dddce5f12458',
  },
  {
    title: 'The Tale of Story Points: Unveiling the Pros and Cons',
    date: 'Nov 2023', read: '2 min read', color: 'var(--peach)',
    blurb: 'What story points in sprint planning got right and wrong, from the first time my team used them.',
    tags: ['Agile', 'Teams'],
    url: 'https://medium.com/@o.ifeoluwah/the-tale-of-story-points-unveiling-the-pros-and-cons-b7887cdfd058',
  },
];
