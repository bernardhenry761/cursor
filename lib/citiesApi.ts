export type CitySuggestion = {
  name: string;
  country_code: string;
  timezone: string;
  lat: number;
  lng: number;
  admin1?: string;
  country?: string;
};

type OpenMeteoSearchResponse = {
  results?: Array<{
    name: string;
    latitude: number;
    longitude: number;
    country_code: string;
    timezone: string;
    admin1?: string;
    country?: string;
  }>;
};

type OpenMeteoReverseResponse = {
  results?: Array<{
    name: string;
    latitude: number;
    longitude: number;
    country_code: string;
    timezone: string;
    admin1?: string;
    country?: string;
  }>;
};

export async function searchCitiesWorldwide(query: string): Promise<CitySuggestion[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.searchParams.set('name', q);
  url.searchParams.set('count', '10');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const res = await fetch(url.toString());
  if (!res.ok) return [];
  const json = (await res.json()) as OpenMeteoSearchResponse;
  const results = json.results ?? [];
  return results.map((r) => ({
    name: r.name,
    country_code: r.country_code,
    timezone: r.timezone,
    lat: r.latitude,
    lng: r.longitude,
    admin1: r.admin1,
    country: r.country,
  }));
}

export async function reverseCityFromCoords(lat: number, lng: number): Promise<CitySuggestion | null> {
  const url = new URL('https://geocoding-api.open-meteo.com/v1/reverse');
  url.searchParams.set('latitude', String(lat));
  url.searchParams.set('longitude', String(lng));
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const res = await fetch(url.toString());
  if (!res.ok) return null;
  const json = (await res.json()) as OpenMeteoReverseResponse;
  const first = json.results?.[0];
  if (!first) return null;
  return {
    name: first.name,
    country_code: first.country_code,
    timezone: first.timezone,
    lat: first.latitude,
    lng: first.longitude,
    admin1: first.admin1,
    country: first.country,
  };
}

