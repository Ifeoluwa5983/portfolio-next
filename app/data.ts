export const contact = {
  email: 'o.ifeoluwah@gmail.com',
  github: 'https://github.com/Ifeoluwa5983',
  linkedin: 'https://linkedin.com/in/ifeoluwa-oluwafemi/',
  shop: 'https://github.com/Ifeoluwa5983/aiconnect-shop-mcp',
  medium: 'https://medium.com/@o.ifeoluwah',
};

export const typedLines = [
  'Build reliable payments',
  'Build an AI shop assistant',
  'Build fast, stable APIs',
];

export const stack = ['TypeScript', 'Node.js', 'NestJS', 'PHP', 'Laravel', 'Python', 'Django', 'Java', 'PostgreSQL', 'Redis', 'OpenAI', 'Claude', 'Docker', 'AWS'];

export const figures = [
  { value: 5, suffix: '', label: 'companies worked with' },
  { value: 5, prefix: '20% → ', suffix: '%', label: 'API timeouts and memory errors' },
  { value: 40, suffix: '%+', label: 'faster APIs at PaveHQ' },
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
    title: 'Threadline: an AI shop assistant',
    where: 'Open source · 2026',
    body: 'An AI chat assistant that can search a shop, check stock and place orders.',
    points: [
      'Never sells the same last item twice',
      'Every order is approved by the shopper first',
    ],
    tags: ['TypeScript', 'PostgreSQL', 'MCP'],
    link: contact.shop,
    flow: ['Shopper asks for an item', 'AI checks stock', 'Shopper approves', 'Order is placed'],
  },
  {
    color: 'var(--accent)',
    title: 'Inventory copying for large stores',
    where: 'Bumpa',
    body: 'Copying stock between store locations used to fail for big stores.',
    points: ['Rebuilt it to run in small batches', 'Large stores now copy without errors'],
    tags: ['PHP', 'Laravel'],
  },
  {
    color: 'var(--lilac)',
    title: 'AI counsellor matching',
    where: 'PaveHQ',
    body: 'AI workflows that clean counsellor data and match counsellors to students.',
    points: ['Saved days of manual work every week'],
    tags: ['NestJS', 'OpenAI', 'Claude'],
  },
  {
    color: 'var(--mint)',
    title: 'Bumpa Intelligence',
    where: 'Bumpa',
    body: 'AI that writes product descriptions, creates product images and sets up products for merchants.',
    points: [],
    tags: ['Laravel', 'AI'],
  },
  {
    color: 'var(--sky)',
    title: 'Reliable payments',
    where: 'PaveHQ and Washay',
    body: 'Payment flows that stay accurate, even when a provider responds late or twice.',
    points: ['Escrow payments that pay creators once work is approved'],
    tags: ['Paystack', 'Node.js'],
  },
  {
    color: 'var(--peach)',
    title: 'Gabbi Health backend',
    where: 'Enyata',
    body: 'Built the backend of an app connecting patients with hospitals for appointments and test results.',
    points: [],
    tags: ['TypeScript', 'PostgreSQL'],
  },
];

export const careerStart = 2019 + 8 / 12;
export const careerEnd = 2027;

export const jobs = [
  { role: 'Full Stack Engineer', co: 'Bumpa', when: 'Jan 2026 – now', from: 2026, to: careerEnd,
    text: 'Building storefronts, orders and inventory for an online selling platform for small businesses.' },
  { role: 'Senior Backend Engineer', co: 'PaveHQ', when: 'Apr 2023 – Dec 2025', from: 2023.25, to: 2026,
    text: 'Built payments, APIs and AI features for an education platform with 5,000+ users.' },
  { role: 'Senior Software Engineer', co: 'Enyata', when: 'Apr 2022 – Mar 2023', from: 2022.25, to: 2023.25,
    text: 'Built an identity verification and risk checking system, with strong test coverage.' },
  { role: 'Backend Engineer', co: 'Integrated Software Services', when: 'Apr 2021 – Mar 2022', from: 2021.25, to: 2022.25,
    text: 'Made slow Java services faster and more stable.' },
  { role: 'Software Engineer', co: 'Semicolon Africa', when: 'Sep 2019 – Mar 2021', from: careerStart, to: 2021.25,
    text: 'Built Java services running in the cloud.' },
];

export const skills: [string, string[]][] = [
  ['Languages', ['TypeScript', 'PHP', 'Python', 'Java']],
  ['Frameworks', ['Node.js', 'NestJS', 'Laravel', 'Django']],
  ['AI', ['OpenAI', 'Claude', 'MCP']],
  ['Data', ['PostgreSQL', 'MySQL', 'Redis']],
  ['Payments', ['Paystack', 'Stripe']],
  ['Cloud', ['AWS', 'Docker']],
];

export const articles = [
  {
    title: 'Building a Multi-Platform Social Media Publishing Workflow Engine with Python and Prefect',
    date: 'Mar 2026', published: '2026-03-19', read: '9 min read', color: 'var(--sky)',
    blurb: 'Scheduling posts to several social platforms at once.',
    tags: ['Python'],
    url: 'https://medium.com/@o.ifeoluwah/building-a-multi-platform-social-media-publishing-workflow-engine-with-python-and-prefect-6d7744b08bf7',
  },
  {
    title: 'Building a Ride-Sharing Application Using OOP Principles',
    date: 'Mar 2026', published: '2026-03-20', read: '10 min read', color: 'var(--mint)',
    blurb: 'Object-oriented programming, explained with a ride-sharing app.',
    tags: ['Java'],
    url: 'https://medium.com/@o.ifeoluwah/building-a-ride-sharing-application-using-oop-principles-dddce5f12458',
  },
  {
    title: 'The Tale of Story Points: Unveiling the Pros and Cons',
    date: 'Nov 2023', published: '2023-11-17', read: '2 min read', color: 'var(--peach)',
    blurb: 'What works and what doesn\'t when teams estimate work.',
    tags: ['Teams'],
    url: 'https://medium.com/@o.ifeoluwah/the-tale-of-story-points-unveiling-the-pros-and-cons-b7887cdfd058',
  },
];

export const talks = [
  {
    kind: 'Workshop', title: 'Software Design Patterns', org: 'Enyata', color: 'var(--lilac)',
    text: 'How to structure code so it stays easy to change.',
    tags: ['Software design'],
    video: 'rT3_qBXA9rc',
    uploaded: '2023-08-23',
  },
  {
    kind: 'Workshop', title: 'Learn Node.js Backend', org: 'Women Techmakers Ethiopia', color: 'var(--mint)',
    text: 'A beginner-friendly introduction to building backends.',
    tags: ['Node.js'],
    video: 'JmpR_rSz0fs',
    uploaded: '2025-06-15',
  },
];
