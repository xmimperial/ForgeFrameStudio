"use client";

import { useEditorStore } from "@/store/use-editor-store";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Maximize2,
  Settings,
  Scissors,
  ChevronLeft,
  ChevronRight,
  Monitor
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function PreviewPlayer() {
  const { currentTime, isPlaying, setIsPlaying, setCurrentTime, selectedClipId, splitClip, project } = useEditorStore();
  const [volume, setVolume] = useState(80);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(currentTime + 0.1);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, setCurrentTime]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const frames = Math.floor((seconds % 1) * 30);
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${frames.toString().padStart(2, '0')}`;
  };

  const handleStep = (amount: number) => {
    setCurrentTime(currentTime + amount);
  };

  return (
    <div className="h-full flex flex-col bg-[#0f0f16]">
      {/* Top Header */}
      <div className="h-10 border-b flex items-center justify-between px-4 bg-card/40 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-muted/20 border border-white/5">
            <Monitor className="w-3.5 h-3.5 text-primary" />
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Program Monitor</span>
          </div>
          <div className="h-4 w-[1px] bg-border/50" />
          <div className="flex gap-3">
            <span className="text-[10px] text-muted-foreground"><strong className="text-foreground/70">Ratio:</strong> 16:9</span>
            <span className="text-[10px] text-muted-foreground"><strong className="text-foreground/70">Res:</strong> 1080p (50%)</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
           <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 gap-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
            Display Settings
          </Button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="flex-1 relative flex items-center justify-center p-6 bg-black/20">
        <div 
          ref={containerRef}
          className="aspect-video w-full max-w-4xl bg-black rounded-xl shadow-2xl overflow-hidden relative border border-white/10 group cursor-pointer"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          <Image 
            src="https://picsum.photos/seed/forgeframe/1280/720"
            alt="Preview"
            fill
            className="object-contain"
            priority
            data-ai-hint="video preview"
          />
          
          {/* Subtle Frame Indicator Overlay */}
          <div className="absolute top-4 left-4 font-mono text-xs text-white/40 select-none bg-black/40 backdrop-blur-sm px-2 py-1 rounded">
            Frame: {Math.floor(currentTime * 30)}
          </div>
          
          {/* Overlay Controls */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-blur-[1px]">
            <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:scale-110 transition-transform">
              {isPlaying ? <Pause className="w-8 h-8 fill-white text-white" /> : <Play className="w-8 h-8 fill-white text-white translate-x-1" />}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls Bar */}
      <div className="h-20 border-t bg-card/90 backdrop-blur-xl flex flex-col">
        <div className="flex-1 flex items-center justify-between px-8">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 bg-muted/20 p-1 rounded-lg border border-white/5 mr-4">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/5" onClick={() => handleStep(-1/30)}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/5" onClick={() => handleStep(-1)}>
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button 
                variant="default" 
                size="icon" 
                className="h-10 w-10 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/20 shadow-lg shadow-primary/10 rounded-full mx-1"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/5" onClick={() => handleStep(1)}>
                <SkipForward className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/5" onClick={() => handleStep(1/30)}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="h-8 w-[1px] bg-border/50 mx-4" />

            <div className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-0.5">Timecode</span>
              <div className="font-mono text-2xl font-black tracking-tight text-primary tabular-nums drop-shadow-[0_0_10px_rgba(51,51,204,0.3)]">
                {formatTime(currentTime)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Button 
              variant="outline" 
              size="sm" 
              className="h-9 gap-2 bg-primary/5 border-primary/20 hover:bg-primary/20 text-xs font-bold uppercase tracking-wider transition-all"
              onClick={() => selectedClipId && splitClip(selectedClipId, currentTime)}
              disabled={!selectedClipId}
            >
              <Scissors className="w-4 h-4" />
              Split Clip
            </Button>

            <div className="flex items-center gap-3 w-40 group">
              <Volume2 className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <Slider 
                value={[volume]} 
                onValueChange={(val) => setVolume(val[0])}
                max={100} 
                step={1} 
                className="w-full" 
              />
            </div>
            
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
              <Maximize2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
