export type AssetType = 'video' | 'audio' | 'image' | 'text';

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  url: string;
  duration: number; // in seconds
  thumbnailUrl?: string;
  metadata: {
    resolution?: string;
    bitrate?: string;
    format: string;
    size?: number; // in bytes
  };
}

export interface Subtitle {
  id: string;
  start: number;
  end: number;
  text: string;
}

export interface Clip {
  id: string;
  assetId: string;
  name: string;
  type: AssetType;
  startTime: number; // start offset within the asset
  duration: number; // duration of the clip on timeline
  timelineStart: number; // position on timeline in seconds
  volume: number;
  trackId: string;
  effects: Effect[];
  subtitles?: Subtitle[];
}

export interface Effect {
  id: string;
  type: 'brightness' | 'contrast' | 'fade' | 'grayscale' | 'speed';
  value: number;
}

export interface Track {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'overlay';
  isMuted: boolean;
  isLocked: boolean;
  clips: Clip[];
}

export interface Project {
  id: string;
  name: string;
  tracks: Track[];
  fps: number;
  resolution: {
    width: number;
    height: number;
  };
  duration: number;
  lastModified: number;
}

export interface ExportSettings {
  format: 'mp4' | 'webm';
  resolution: '720p' | '1080p' | '4k';
  quality: 'low' | 'medium' | 'high';
}
