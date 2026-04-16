"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  FileVideo, 
  FileAudio, 
  FileImage, 
  Plus, 
  Search, 
  Grid2X2, 
  List,
  MoreVertical,
  Play,
  Upload,
  Clock,
  HardDrive
} from "lucide-react";
import { useEditorStore } from "@/store/use-editor-store";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect, useState } from "react";
import { Asset, AssetType } from "@/types/editor";
import Image from "next/image";
import { v4 as uuidv4 } from "uuid";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function MediaLibrary() {
  const { assets, addAsset, addClipToTimeline, project } = useEditorStore();
  const [filter, setFilter] = useState<AssetType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (assets.length === 0) {
      const initialAssets: Asset[] = PlaceHolderImages.map(img => ({
        id: img.id,
        name: img.description,
        type: img.imageHint.includes('landscape') || img.imageHint.includes('city') ? 'video' : 'image',
        url: img.imageUrl,
        duration: 15,
        thumbnailUrl: img.imageUrl,
        metadata: { format: 'MP4', resolution: '1080p', size: 1024 * 1024 * 5 }
      }));
      initialAssets.forEach(asset => addAsset(asset));
    }
  }, [assets.length, addAsset]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Simulated upload for demo
    Array.from(files).forEach(file => {
      const type: AssetType = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
      const newAsset: Asset = {
        id: uuidv4(),
        name: file.name,
        type,
        url: URL.createObjectURL(file),
        duration: type === 'image' ? 5 : 10, // Simulated duration
        metadata: { format: file.type.split('/')[1].toUpperCase(), resolution: '1080p' }
      };
      addAsset(newAsset);
    });
  };

  const handleAddToTimeline = (asset: Asset) => {
    const trackType = asset.type === 'audio' ? 'audio' : 'video';
    const targetTrack = project.tracks.find(t => t.type === trackType);
    if (targetTrack) {
      addClipToTimeline(asset, targetTrack.id, 0);
    }
  };

  const filteredAssets = assets.filter(asset => {
    const matchesFilter = filter === 'all' || asset.type === filter;
    const matchesSearch = asset.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="h-full flex flex-col bg-card/80 backdrop-blur-md border-r">
      <div className="p-4 border-b space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <HardDrive className="w-3.5 h-3.5" />
            Media Assets
          </h2>
          <label className="cursor-pointer">
            <input type="file" multiple className="hidden" onChange={handleFileUpload} accept="video/*,audio/*,image/*" />
            <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-primary/20 text-primary" asChild>
              <span><Upload className="w-4 h-4" /></span>
            </Button>
          </label>
        </div>
        
        <div className="relative group">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search library..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-muted/30 border-none h-9 text-xs focus-visible:ring-1 focus-visible:ring-primary/30" 
          />
        </div>

        <Tabs defaultValue="all" onValueChange={(v) => setFilter(v as any)}>
          <TabsList className="w-full bg-muted/20 h-8 p-0.5">
            <TabsTrigger value="all" className="flex-1 text-[10px] py-1">All</TabsTrigger>
            <TabsTrigger value="video" className="flex-1 text-[10px] py-1">Video</TabsTrigger>
            <TabsTrigger value="audio" className="flex-1 text-[10px] py-1">Audio</TabsTrigger>
            <TabsTrigger value="image" className="flex-1 text-[10px] py-1">Images</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="flex-1">
        <div className="grid grid-cols-2 gap-3 p-3">
          {filteredAssets.map((asset) => (
            <div 
              key={asset.id} 
              draggable
              onDragStart={(e) => e.dataTransfer.setData('assetId', asset.id)}
              className="group relative bg-muted/10 rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all cursor-grab active:cursor-grabbing"
              onClick={() => handleAddToTimeline(asset)}
            >
              <div className="aspect-video relative overflow-hidden bg-black/40">
                {asset.thumbnailUrl ? (
                  <Image 
                    src={asset.thumbnailUrl} 
                    alt={asset.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="video thumbnail"
                  />
                ) : asset.type === 'audio' ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-900/20">
                    <FileAudio className="w-8 h-8 text-primary/50 mb-1" />
                    <div className="flex gap-0.5 h-4 items-end">
                      {[1,2,3,4,3,2,1].map((h, i) => (
                        <div key={i} className="w-0.5 bg-primary/40" style={{ height: `${h * 25}%` }} />
                      ))}
                    </div>
                  </div>
                ) : asset.type === 'image' ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <FileImage className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FileVideo className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                )}
                
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 backdrop-blur-[2px]">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/40 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="absolute bottom-1.5 right-1.5 bg-black/70 backdrop-blur-md px-1.5 py-0.5 rounded text-[9px] font-mono text-white/90 flex items-center gap-1 border border-white/5">
                  <Clock className="w-2.5 h-2.5" />
                  {asset.duration}s
                </div>
              </div>
              <div className="p-2 bg-gradient-to-b from-transparent to-card/40">
                <p className="text-[10px] font-semibold truncate text-foreground/90">{asset.name}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[9px] text-muted-foreground font-mono uppercase tracking-tighter">
                    {asset.metadata.format} • {asset.metadata.resolution || 'N/A'}
                  </span>
                  <MoreVertical className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
