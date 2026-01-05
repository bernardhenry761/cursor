export type UUID = string;

export type PostStatus = 'lit' | 'okay' | 'dead';
export type QueueEstimate = 'none' | 'short' | 'med' | 'long';
export type Vibe = 'amazing' | 'good' | 'mid' | 'bad';

export type CityRow = {
  id: UUID;
  name: string;
  country_code: string;
  timezone: string;
  lat: number;
  lng: number;
};

export type VenueRow = {
  id: UUID;
  city_id: UUID;
  name: string;
  address: string | null;
  lat: number;
  lng: number;
  created_at: string;
};

export type PostRow = {
  id: UUID;
  venue_id: UUID;
  status: PostStatus;
  queue: QueueEstimate;
  vibe: Vibe;
  note: string | null;
  device_id: string;
  created_at: string;
};

export type VenueWithLatestPost = VenueRow & {
  latest_post: Pick<PostRow, 'status' | 'queue' | 'vibe' | 'created_at'> | null;
};

