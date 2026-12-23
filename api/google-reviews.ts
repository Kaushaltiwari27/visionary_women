import type { VercelRequest, VercelResponse } from '@vercel/node';

interface PlaceReview {
  author_name?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
}

interface PlaceDetailsResponse {
  status?: string;
  result?: {
    rating?: number;
    user_ratings_total?: number;
    url?: string;
    reviews?: PlaceReview[];
  };
}

interface FindPlaceResponse {
  status?: string;
  candidates?: Array<{ place_id?: string }>;
}

async function resolvePlaceId(apiKey: string): Promise<string | null> {
  const configured = (process.env.GOOGLE_PLACE_ID || '').trim();
  if (configured) return configured;

  const query = encodeURIComponent('Visionary Women Surat');
  const url = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${query}&inputtype=textquery&fields=place_id&key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url);
  if (!res.ok) return null;

  const data = (await res.json()) as FindPlaceResponse;
  return data.candidates?.[0]?.place_id || null;
}

/**
 * Fetches live rating, total review count, and latest reviews from Google Places API.
 * Edge-cached for 1 hour on Vercel so updates on Google appear automatically.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = (process.env.GOOGLE_PLACES_API_KEY || '').trim();
  if (!apiKey) {
    res.setHeader('Cache-Control', 's-maxage=300');
    return res.status(200).json({ live: false });
  }

  try {
    const placeId = await resolvePlaceId(apiKey);
    if (!placeId) {
      return res.status(200).json({ live: false });
    }

    const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=rating,user_ratings_total,url,reviews&reviews_sort=newest&key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(detailsUrl);
    if (!upstream.ok) {
      return res.status(200).json({ live: false });
    }

    const data = (await upstream.json()) as PlaceDetailsResponse;
    if (data.status !== 'OK' || !data.result) {
      return res.status(200).json({ live: false });
    }

    const reviews = (data.result.reviews || [])
      .filter((r) => Boolean(r.author_name && r.text))
      .map((r, idx) => ({
        id: `live-${idx}-${(r.author_name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        author: r.author_name || 'Google Reviewer',
        rating: Number(r.rating || 5),
        timeAgo: r.relative_time_description || 'Recently',
        text: r.text || '',
        category: 'community' as const,
      }));

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json({
      live: true,
      rating: data.result.rating,
      totalReviews: data.result.user_ratings_total,
      googleUrl: data.result.url,
      reviews,
    });
  } catch (err) {
    console.warn('google-reviews fetch error:', err);
    return res.status(200).json({ live: false });
  }
}
