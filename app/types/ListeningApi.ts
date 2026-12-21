export interface ListeningDataPlaying {
  playing: true;
  title: string;
  artist: string;
  album: string | null;
  url: string | null;
  player: string | null;
  imageUrls: string[];
}
export interface ListeningDataNotPlaying {
  playing: false;
}
export interface ListeningDataError {
  status: number;
  statusText: string;
}
export type ListeningData =
  | ListeningDataPlaying
  | ListeningDataNotPlaying
  | ListeningDataError;
