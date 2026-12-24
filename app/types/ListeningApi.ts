export interface AeriTrack {
  artist_name: string;
  track_name: string;
  release_name: string;
  additional_info: {
    duration_ms?: number;
    media_player?: string;
    music_service?: string;
    music_service_name?: string;
    origin_url?: string;
    submission_client?: string;
    submission_client_version?: string;
    release_mbid?: string;
  };
}
