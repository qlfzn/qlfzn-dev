/** Recent diary entries from Letterboxd, read once per build. */
export type Film = {
  title: string
  year: string
  rating: number
  href: string
  /** Letterboxd poster image, when the feed includes one. */
  poster?: string
}

const FEED = 'https://letterboxd.com/greatlyamused/rss/'
const PROFILE = 'https://letterboxd.com/greatlyamused/'

/** Shown when the feed cannot be read. */
const FALLBACK: Film[] = [
  {
    title: 'The Son',
    year: '2022',
    rating: 5,
    href: PROFILE,
    poster:
      'https://a.ltrbxd.com/resized/film-poster/7/2/3/5/7/8/723578-the-son-0-600-0-900-crop.jpg?v=f7ea895e01',
  },
  {
    title: 'Casino Royale',
    year: '2006',
    rating: 4,
    href: PROFILE,
    poster:
      'https://a.ltrbxd.com/resized/sm/upload/qb/if/j8/jr/zlWBxz2pTA9p45kUTrI8AQiKrHm-0-600-0-900-crop.jpg?v=c06add9fe8',
  },
]

export function parseFilms(xml: string): Film[] {
  const read = (item: string, tag: string) =>
    (item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? '')
      .replace(/^<!\[CDATA\[|\]\]>$/g, '')
      .replaceAll('&#039;', "'")
      .replaceAll('&quot;', '"')
      .replaceAll('&amp;', '&')

  const poster = (description: string) =>
    description.match(/<img[^>]+src="([^"]+)"/)?.[1]

  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item = '']) => {
      const image = poster(read(item, 'description'))
      return {
        title: read(item, 'letterboxd:filmTitle'),
        year: read(item, 'letterboxd:filmYear'),
        rating: Number(read(item, 'letterboxd:memberRating')) || 0,
        href: read(item, 'link') || PROFILE,
        ...(image ? { poster: image } : {}),
      }
    })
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
