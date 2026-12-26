export const HELLO = {
  heading: "hi, i'm aqil.",
  lines: [
    'software engineer in the making. i like understanding how things work, not just making them work.',
    "when i'm not doing that, it's books and movies.",
  ],
}

export const NOW = [
  { label: 'into', value: 'books and movies' },
  { label: 'curious about', value: 'backend and web dev' },
  { label: 'want to build', value: 'fun programs that matter' },
]

export type Project = {
  name: string
  text: string
  href: string
  /** Two-letter mark shown beside the project. */
  mark: string
  /** Short stack label; edit freely per project. */
  stack: string
  /** Year built. */
  year: string
}

export const PROJECTS: Project[] = [
  {
    name: 'flowcessor',
    mark: 'fl',
    stack: 'JavaScript',
    year: '2026',
    text: 'turns bank statement PDFs into cashflow data.',
    href: 'https://github.com/qlfzn/flowcessor',
  },
  {
    name: 'support-ticket-rag',
    mark: 'sr',
    stack: 'Python',
    year: '2026',
    text: 'suggests support replies from policy docs and past tickets.',
    href: 'https://github.com/qlfzn/support-ticket-rag',
  },
  {
    name: 'tydi',
    mark: 'ty',
    stack: 'Go',
    year: '2025',
    text: 'a little Go CLI that tidies up messy folders.',
    href: 'https://github.com/qlfzn/tydi',
  },
  {
    name: 'letJSON',
    mark: 'lj',
    stack: 'TypeScript',
    year: '2026',
    text: 'paste some JSON, fill a form, get new JSON back.',
    href: 'https://github.com/qlfzn/letjson',
  },
]

export const PLAYLIST_ID = '3BajvdiGROLl7ueLvgmALE'
