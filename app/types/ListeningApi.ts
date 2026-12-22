export interface ListeningAPIPayload {
  count: number;
  latest_listen_ts: number;
  user_id: string;
  oldest_listen_ts: number;
  listens: {
    inserted_at: number;
    listened_at: number;
    recording_msid: string;
    user_name: string;
    track_metadata: {
      track_name: string;
      artist_name: string;
      release_name?: string;
      additional_info?: {
        duration_ms?: number;
        media_player?: string;
        music_service?: string;
        music_service_name?: string;
        origin_url?: string;
        submission_client?: string;
        submission_client_version?: string;
        release_mbid?: string;
      };
    };
  }[];
}

export interface ListeningAPIError {
  status: number;
  statusText: string;
}
