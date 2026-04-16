"use client";

import { useEditorStore } from "@/store/use-editor-store";
import { Button } from "@/components/ui/button";
import { 
  ZoomIn, 
  ZoomOut, 
  Magnet, 
  Scissors, 
  Type, 
  Music, 
  Video, 
  Settings2,
  Lock,
  Eye,
  VolumeX,
  Plus,
  Layers,
  EyeOff,
  Volume2
} from "lucide-react";
import { useRef, useCallback, useEffect } from "react";
import { Clip } from "@/types/editor";
import { cn } from "@/lib/utils";

export function Timeline() {
  const { 
    project, 
    currentTime, 
    setCurrentTime, 
    zoomLevel, 
    setZoomLevel, 
    selectedClipId, 
    selectClip,
    addTrack
  } = useEditorStore();
  const timelineRef = useRef<HTMLDivElement>(null);

  const totalDuration = Math.max(project.duration, 600); // 10 minutes default min
  const timelineWidth = totalDuration * zoomLevel;

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left + timelineRef.current.scrollLeft;
    const time = x / zoomLevel;
    setCurrentTime(time);
  };

  const renderRuler = useCallback(() => {
    const markers = [];
    // Dynamic interval based on zoom
    const interval = zoomLevel > 15 ? 1 : zoomLevel > 5 ? 5 : 10;
    
    for (let i = 0; i <= totalDuration; i += interval) {
      markers.push(
        <div 
          key={i} 
          className="absolute flex flex-col items-start h-full" 
          style={{ left: i * zoomLevel }}
        >
          <div className={`w-[1px] bg-muted-foreground/30 ${i % 5 === 0 ? 'h-full' : 'h-1/2 mt-auto'}`} />
          {i % interval === 0 && (
            <span className="text-[9px] ml-1 mt-1 text-muted-foreground/80 font-mono font-bold select-none">
              {Math.floor(i / 60)}:{(i % 60).toString().padStart(2, '0')}s
            </span>
          )}
        </div>
      );
    }
    return markers;
  }, [totalDuration, zoomLevel]);

  return (
    <div className="h-full flex flex-col bg-background/50 border-t">
      {/* Timeline Controls Header */}
      <div className="h-11 border-b bg-card/60 backdrop-blur-md flex items-center justify-between px-4">
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10 transition-colors">
            <Magnet className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className={cn("h-8 w-8 transition-colors", selectedClipId ? "text-accent bg-accent/10" : "text-muted-foreground")}>
            <Scissors className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
            <Type className="w-4 h-4" />
          </Button>
          <div className="h-4 w-[1px] bg-border mx-3" />
          <div className="flex gap-1">
            <Button variant="outline" size="sm" className="h-7 text-[9px] font-black uppercase tracking-widest border-white/5 bg-muted/20" onClick={() => addTrack('video')}>
              <Plus className="w-3 h-3 mr-1" /> Video Track
            </Button>
            <Button variant="outline" size="sm" className="h-7 text-[9px] font-black uppercase tracking-widest border-white/5 bg-muted/20" onClick={() => addTrack('audio')}>
              <Plus className="w-3 h-3 mr-1" /> Audio Track
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-white/5" onClick={() => setZoomLevel(Math.max(2, zoomLevel - 2))}>
              <ZoomOut className="w-4 h-4" />
            </Button>
            <SliderSmall 
              value={zoomLevel} 
              onChange={setZoomLevel}
              min={2}
              max={100}
            />
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-white/5" onClick={() => setZoomLevel(Math.min(100, zoomLevel + 2))}>
              <ZoomIn className="w-4 h-4" />
            </Button>
          </div>
          <div className="h-4 w-[1px] bg-border mx-1" />
          <div className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[9px] font-black text-primary uppercase tracking-widest">
            30 FPS
          </div>
        </div>
      </div>

      {/* Main Timeline Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Track Headers */}
        <div className="w-56 border-r bg-card/40 flex flex-col z-20 shadow-2xl overflow-y-auto">
          <div className="h-10 border-b flex items-center px-4 bg-muted/5">
            <Layers className="w-3.5 h-3.5 text-muted-foreground mr-2" />
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Track List</span>
          </div>
          {project.tracks.map((track) => (
            <div key={track.id} className="h-24 border-b p-3 flex flex-col justify-between group hover:bg-white/5 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-1 rounded ${track.type === 'video' ? 'bg-indigo-500/10 text-indigo-400' : track.type === 'audio' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-purple-500/10 text-purple-400'}`}>
                    {track.type === 'video' ? <Video className="w-3 h-3" /> : track.type === 'audio' ? <Music className="w-3 h-3" /> : <Type className="w-3 h-3" />}
                  </div>
                  <span className="text-[11px] font-bold text-foreground/80 truncate max-w-[100px]">{track.name}</span>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Settings2 className="w-3.5 h-3.5 text-muted-foreground" />
                </Button>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground rounded-full">
                  {track.type === 'video' ? <Eye className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground rounded-full">
                  <Lock className="w-3.5 h-3.5" />
                </Button>
                <div className="flex-1" />
                <div className="text-[9px] font-mono text-muted-foreground/60">{track.clips.length} Clips</div>
              </div>
            </div>
          ))}
          <div className="flex-1 bg-gradient-to-b from-black/20 to-transparent" />
        </div>

        {/* Timeline Canvas */}
        <div className="flex-1 relative overflow-auto timeline-container scrollbar-hide" onMouseDown={handleTimelineClick}>
          <div 
            ref={timelineRef}
            className="relative min-h-full" 
            style={{ width: timelineWidth }}
          >
            {/* Ruler */}
            <div className="h-10 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-30">
              {renderRuler()}
            </div>

            {/* Playhead */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-primary z-40 clip-gpu transition-[left] duration-75 ease-linear"
              style={{ left: currentTime * zoomLevel }}
            >
              <div className="w-4 h-4 bg-primary rounded-full absolute -top-2 -left-2 border-2 border-background shadow-[0_0_15px_rgba(51,51,204,0.6)] flex items-center justify-center">
                 <div className="w-1 h-1 bg-white rounded-full" />
              </div>
              <div className="h-full w-px bg-primary/30 blur-[2px] absolute inset-y-0 -left-[0.5px]" />
            </div>

            {/* Tracks & Clips */}
            <div className="relative pt-10">
              {project.tracks.map((track) => (
                <div key={track.id} className="h-24 border-b relative group/track">
                  {/* Track background pattern */}
                  <div className="absolute inset-0 bg-muted/5 opacity-0 group-hover/track:opacity-100 transition-opacity" />
                  
                  {track.clips.map((clip) => (
                    <TimelineClip 
                      key={clip.id} 
                      clip={clip} 
                      zoomLevel={zoomLevel}
                      isSelected={selectedClipId === clip.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        selectClip(clip.id);
                      }}
                    />
                  ))}
                </div>
              ))}
              <div className="h-[400px]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineClip({ clip, zoomLevel, isSelected, onClick }: { clip: Clip, zoomLevel: number, isSelected: boolean, onClick: (e: any) => void }) {
  const width = clip.duration * zoomLevel;
  const left = clip.timelineStart * zoomLevel;

  return (
    <div 
      className={cn(
        "absolute top-2 bottom-2 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 clip-gpu border-2 group",
        clip.type === 'video' ? "bg-primary/20 border-primary/30" : clip.type === 'audio' ? "bg-cyan-500/20 border-cyan-500/30" : "bg-purple-500/20 border-purple-500/30",
        isSelected && "border-white shadow-[0_0_20px_rgba(255,255,255,0.2)] z-30 scale-[1.01]"
      )}
      style={{ left, width }}
      onClick={onClick}
    >
      <div className="px-3 py-1.5 flex items-center justify-between gap-2 relative z-10">
        <span className="text-[10px] font-black truncate text-white uppercase tracking-wider drop-shadow-md">
          {clip.name}
        </span>
        {clip.subtitles && clip.subtitles.length > 0 && (
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" title="AI Subtitles Active" />
        )}
      </div>
      
      {/* Visual Visualization */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
        {clip.type === 'video' ? (
          <div className="flex gap-2 w-full px-2">
             {[...Array(5)].map((_, i) => (
               <div key={i} className="flex-1 aspect-video bg-white/20 rounded-sm" />
             ))}
          </div>
        ) : (
          <div className="w-full h-8 flex items-center gap-0.5 px-2">
            {[...Array(60)].map((_, i) => (
              <div 
                key={i} 
                className="flex-1 bg-white rounded-full" 
                style={{ height: `${20 + Math.random() * 80}%` }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Edge Resizers */}
      {isSelected && (
        <>
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-white/80 cursor-ew-resize hover:bg-white" />
          <div className="absolute right-0 top-0 bottom-0 w-2 bg-white/80 cursor-ew-resize hover:bg-white" />
        </>
      )}
    </div>
  );
}

function SliderSmall({ value, onChange, min, max }: { value: number, onChange: (v: number) => void, min: number, max: number }) {
  return (
    <div className="w-24 h-4 relative flex items-center group">
      <input 
        type="range" 
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-1 bg-muted/40 rounded-full appearance-none cursor-pointer accent-primary hover:accent-primary-foreground transition-all"
      />
    </div>
  );
}
