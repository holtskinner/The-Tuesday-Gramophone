
export type Mood = 'Upbeat' | 'Relaxing' | 'Melancholy' | 'Energetic';

export interface Recommendation {
  artist: string;
  song: string;
  reason: string;
}
