// Reads the current text of Spanish laws from the BOE open-data API.
// Free, no key needed: https://www.boe.es/datosabiertos/
// Responses are cached for a day, and pages fall back to our summary if the BOE is unreachable.

const API = 'https://www.boe.es/datosabiertos/api/legislacion-consolidada/id';
const ONE_DAY = 60 * 60 * 24;

export interface BoeArticle {
  paragraphs: string[];
  /** Publication date of the version in force (YYYYMMDD) */
  published: string;
  /** Date it came into force (YYYYMMDD) */
  inForce: string;
}

const ENTITIES: Record<string, string> = {
  '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&amp;': '&',
};

function toText(xml: string): string {
  return xml
    .replace(/<[^>]+>/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&(lt|gt|quot|apos|amp);/g, m => ENTITIES[m])
    .replace(/\s+/g, ' ')
    .trim();
}

function madridToday(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' })
    .format(new Date())
    .replace(/-/g, '');
}

export function parseBoeArticle(xml: string, today = madridToday()): BoeArticle | null {
  const versions = Array.from(xml.matchAll(/<version\b([^>]*)>([\s\S]*?)<\/version>/g)).map(m => ({
    published: /fecha_publicacion="(\d{8})"/.exec(m[1])?.[1] ?? '',
    inForce: /fecha_vigencia="(\d{8})"/.exec(m[1])?.[1] ?? '',
    body: m[2],
  }));

  // The API lists every version, including ones that are not in force yet.
  const current = versions
    .filter(v => v.inForce && v.inForce <= today)
    .sort((a, b) => (a.inForce + a.published).localeCompare(b.inForce + b.published))
    .pop();
  if (!current) return null;

  const paragraphs = Array.from(
    current.body.replace(/<blockquote[\s\S]*?<\/blockquote>/g, '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g),
  )
    .map(m => toText(m[1]))
    .filter(Boolean);

  return paragraphs.length
    ? { paragraphs, published: current.published, inForce: current.inForce }
    : null;
}

export async function getBoeArticle(boeId: string, blockId: string): Promise<BoeArticle | null> {
  try {
    const res = await fetch(`${API}/${boeId}/texto/bloque/${blockId}`, {
      headers: { Accept: 'application/xml' },
      next: { revalidate: ONE_DAY },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) return null;
    return parseBoeArticle(await res.text());
  } catch (err) {
    console.error(`[boe] ${boeId}/${blockId} unavailable:`, err instanceof Error ? err.message : err);
    return null;
  }
}

export const boeUrl = (boeId: string, blockId: string) =>
  `https://www.boe.es/buscar/act.php?id=${boeId}#${blockId}`;

export function formatBoeDate(d: string): string {
  return new Date(`${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}T12:00:00Z`)
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
