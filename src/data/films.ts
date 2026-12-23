/** Recent diary entries from Letterboxd, read once per build. */
export type Film = {
  title: string
  year: string
  rating: number
  href: string
}

const FEED = 'https://letterboxd.com/greatlyamused/rss/'
const PROFILE = 'https://letterboxd.com/greatlyamused/'

/** Shown when the feed cannot be read. */
const FALLBACK: Film[] = [
  { title: 'The Son', year: '2022', rating: 5, href: PROFILE },
  { title: 'Casino Royale', year: '2006', rating: 4, href: PROFILE },
]

export function parseFilms(xml: string): Film[] {
  const read = (item: string, tag: string) =>
    (item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? '')
      .replace(/^<!\[CDATA\[|\]\]>$/g, '')
      .replaceAll('&#039;', "'")
      .replaceAll('&quot;', '"')
      .replaceAll('&amp;', '&')

  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item = '']) => ({
      title: read(item, 'letterboxd:filmTitle'),
      year: read(item, 'letterboxd:filmYear'),
      rating: Number(read(item, 'letterboxd:memberRating')) || 0,
      href: read(item, 'link') || PROFILE,
    }))
    .filter((film) => film.title)
}

export function stars(rating: number): string {
  return '★'.repeat(Math.floor(rating)) + (rating % 1 ? '½' : '')
}

export async function getFilms(limit = 4): Promise<Film[]> {
  try {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(8000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const films = parseFilms(await res.text())
    if (films.length) return films.slice(0, limit)
  } catch (error) {
    console.warn('Letterboxd feed unavailable, using fallback:', String(error))
  }
  return FALLBACK
}
