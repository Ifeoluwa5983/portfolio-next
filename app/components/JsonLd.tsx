import { articles, contact, jobs, talks } from '../data';
import { siteDescription, siteName, siteUrl } from '../site';

const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: siteName,
  alternateName: 'Ifeoluwa Oluwafemi',
  givenName: 'Ifeoluwa',
  familyName: 'Oluwafemi',
  jobTitle: 'Senior Backend and AI Engineer',
  description: siteDescription,
  url: siteUrl,
  email: `mailto:${contact.email}`,
  image: `${siteUrl}/opengraph-image`,
  address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
  worksFor: { '@type': 'Organization', name: jobs[0].co },
  hasOccupation: { '@type': 'Occupation', name: 'Senior Backend Engineer', occupationLocation: { '@type': 'Country', name: 'Nigeria' },
    skills: 'TypeScript, Node.js, NestJS, PHP, Laravel, Python, Django, Java, PostgreSQL, Redis, OpenAI, Claude, MCP, Paystack, Stripe, AWS, Docker' },
  knowsAbout: ['Backend engineering', 'API design', 'Payment systems', 'Fintech', 'E-commerce', 'Artificial intelligence', 'AI and LLM features', 'Model Context Protocol',
    'TypeScript', 'Node.js', 'NestJS', 'PHP', 'Laravel', 'Python', 'Java', 'PostgreSQL'],
  knowsLanguage: 'en',
  sameAs: [contact.github, contact.linkedin, contact.medium],
};

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    person,
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: siteName, description: siteDescription, inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#person` } },
    { '@type': 'ProfilePage', '@id': `${siteUrl}/#profile`, url: siteUrl, name: siteName, inLanguage: 'en',
      isPartOf: { '@id': `${siteUrl}/#website` }, mainEntity: { '@id': `${siteUrl}/#person` } },
    ...articles.map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: a.url, description: a.blurb, datePublished: a.published,
      author: { '@id': `${siteUrl}/#person` }, publisher: { '@type': 'Organization', name: 'Medium' } })),
    ...talks.map((t) => ({ '@type': 'VideoObject', name: t.title, description: t.text, uploadDate: t.uploaded,
      thumbnailUrl: `https://i.ytimg.com/vi/${t.video}/hqdefault.jpg`, contentUrl: `https://www.youtube.com/watch?v=${t.video}`,
      embedUrl: `https://www.youtube.com/embed/${t.video}`, creator: { '@id': `${siteUrl}/#person` } })),
    { '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'Who is Ifeoluwa Dorcas Oluwafemi?', acceptedAnswer: { '@type': 'Answer',
        text: 'Ifeoluwa Dorcas Oluwafemi is a senior backend and AI engineer based in Lagos, Nigeria, with 7 years of experience building payments, fintech and e-commerce systems with Node.js, NestJS, Laravel and Python.' } },
      { '@type': 'Question', name: 'What does Ifeoluwa Oluwafemi work with?', acceptedAnswer: { '@type': 'Answer',
        text: 'Mainly TypeScript, Node.js and NestJS, PHP and Laravel, Python and Django, and Java, with PostgreSQL, Redis, OpenAI, Claude, Paystack, Stripe, AWS and Docker.' } },
      { '@type': 'Question', name: 'Is Ifeoluwa Oluwafemi open to new roles?', acceptedAnswer: { '@type': 'Answer',
        text: `Yes. She is open to remote backend and AI engineering roles. Contact: ${contact.email}.` } },
    ] },
  ],
};

export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }} />;
}
