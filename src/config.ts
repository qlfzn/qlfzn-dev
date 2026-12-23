/** Site-wide settings. Home page content lives in src/data/home.ts. */
export const SITE = {
  title: 'aqil',
  description: 'Aqil makes things on the web and watches a lot of stories.',
  author: 'Aqil',
  jobTitle: 'Software Engineer',
  monogram: 'a',
  ogMonogram: 'a',
  lang: 'en',
  sourceUrl: 'https://github.com/qlfzn/qlfzn-dev',
}

export const LINKS = {
  github: 'https://github.com/qlfzn',
  letterboxd: 'https://letterboxd.com/greatlyamused/',
}

export const SOCIALS = [
  { label: 'github', href: LINKS.github },
  { label: 'letterboxd', href: LINKS.letterboxd },
]

export const NAV = [{ label: 'notes', href: '/blog/' }]

export const PAGES = {
  blog: {
    title: 'notes',
    description: 'Things I am figuring out, plus the odd book or film.',
  },
}
