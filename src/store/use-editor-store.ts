"use client";

import { create } from "zustand";
import { Project, Track, Clip, Asset, Subtitle } from "@/types/editor";
import { v4 as uuidv4 } from "uuid";

interface EditorState {
  project: Project;
  assets: Asset[];
  currentTime: number;
  isPlaying: boolean;
  selectedClipId: string | null;
  zoomLevel: number;
  isExporting: boolean;
  exportProgress: number;
  
  // Actions
  setProject: (project: Project) => void;
  addAsset: (asset: Asset) => void;
  removeAsset: (assetId: string) => void;
  addClipToTimeline: (asset: Asset, trackId: string, timelineStart: number) => void;
  updateClip: (clipId: string, updates: Partial<Clip>) => void;
  deleteClip: (clipId: string) => void;
  selectClip: (clipId: string | null) => void;
  setCurrentTime: (time: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setZoomLevel: (zoom: number) => void;
  splitClip: (clipId: string, time: number) => void;
  addTrack: (type: Track['type']) => void;
  setExporting: (status: boolean) => void;
  setExportProgress: (progress: number) => void;
  addSubtitlesToClip: (clipId: string, subtitles: Subtitle[]) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  project: {
    id: uuidv4(),
    name: "ForgeFrame Masterpiece",
    tracks: [
      { id: "v1", name: "Main Video", type: "video", isMuted: false, isLocked: false, clips: [] },
      { id: "v2", name: "Overlays", type: "overlay", isMuted: false, isLocked: false, clips: [] },
      { id: "a1", name: "Background Music", type: "audio", isMuted: false, isLocked: false, clips: [] },
    ],
    fps: 30,
    resolution: { width: 1920, height: 1080 },
    duration: 600,
    lastModified: Date.now(),
  },
  assets: [],
  currentTime: 0,
  isPlaying: false,
  selectedClipId: null,
  zoomLevel: 15,
  isExporting: false,
  exportProgress: 0,

  setProject: (project) => set({ project }),
  
  addAsset: (asset) => set((state) => ({ 
    assets: state.assets.some(a => a.id === asset.id) ? state.assets : [...state.assets, asset] 
  })),

  removeAsset: (assetId) => set((state) => ({
    assets: state.assets.filter(a => a.id !== assetId)
  })),
  
  addClipToTimeline: (asset, trackId, timelineStart) => set((state) => {
    const newClip: Clip = {
      id: uuidv4(),
      assetId: asset.id,
      name: asset.name,
      type: asset.type,
      startTime: 0,
      duration: asset.duration,
      timelineStart,
      volume: 1,
      trackId,
      effects: [],
    };

    return {
      project: {
        ...state.project,
        tracks: state.project.tracks.map((t) => 
          t.id === trackId ? { ...t, clips: [...t.clips, newClip] } : t
        ),
        lastModified: Date.now()
      },
    };
  }),

  updateClip: (clipId, updates) => set((state) => ({
    project: {
      ...state.project,
      tracks: state.project.tracks.map((t) => ({
        ...t,
        clips: t.clips.map((c) => (c.id === clipId ? { ...c, ...updates } : c)),
      })),
      lastModified: Date.now()
    },
  })),

  deleteClip: (clipId) => set((state) => ({
    project: {
      ...state.project,
      tracks: state.project.tracks.map((t) => ({
        ...t,
        clips: t.clips.filter((c) => c.id !== clipId),
      })),
      lastModified: Date.now()
    },
    selectedClipId: state.selectedClipId === clipId ? null : state.selectedClipId,
  })),

  selectClip: (clipId) => set({ selectedClipId: clipId }),
  setCurrentTime: (time) => set({ currentTime: Math.max(0, time) }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setZoomLevel: (zoomLevel) => set({ zoomLevel }),
  setExporting: (status) => set({ isExporting: status, exportProgress: status ? 0 : state.exportProgress }),
  setExportProgress: (progress) => set({ exportProgress: progress }),

  splitClip: (clipId, time) => set((state) => {
    let targetClip: Clip | null = null;
    let targetTrackId: string | null = null;

    for (const track of state.project.tracks) {
      const clip = track.clips.find((c) => c.id === clipId);
      if (clip) {
        targetClip = clip;
        targetTrackId = track.id;
        break;
      }
    }

    if (!targetClip || !targetTrackId) return state;

    const splitOffset = time - targetClip.timelineStart;
    if (splitOffset <= 0.1 || splitOffset >= targetClip.duration - 0.1) return state;

    const firstHalf: Clip = { ...targetClip, duration: splitOffset };
    const secondHalf: Clip = {
      ...targetClip,
      id: uuidv4(),
      timelineStart: time,
      startTime: targetClip.startTime + splitOffset,
      duration: targetClip.duration - splitOffset,
    };

    return {
      project: {
        ...state.project,
        tracks: state.project.tracks.map((t) => 
          t.id === targetTrackId 
            ? { ...t, clips: t.clips.flatMap((c) => c.id === clipId ? [firstHalf, secondHalf] : [c]) }
            : t
        ),
        lastModified: Date.now()
      },
      selectedClipId: secondHalf.id
    };
  }),

  addTrack: (type) => set((state) => ({
    project: {
      ...state.project,
      tracks: [
        ...state.project.tracks,
        {
          id: uuidv4(),
          name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${state.project.tracks.length + 1}`,
          type,
          isMuted: false,
          isLocked: false,
          clips: [],
        }
      ]
    }
  })),

  addSubtitlesToClip: (clipId, subtitles) => set((state) => ({
    project: {
      ...state.project,
      tracks: state.project.tracks.map(t => ({
        ...t,
        clips: t.clips.map(c => c.id === clipId ? { ...c, subtitles } : c)
      }))
    }
  }))
}));
