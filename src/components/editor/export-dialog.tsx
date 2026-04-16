"use client";

import { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useEditorStore } from "@/store/use-editor-store";
import { CheckCircle2, Download, Film, Loader2, XCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export function ExportDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { isExporting, exportProgress, setExporting, setExportProgress } = useEditorStore();
  const [status, setStatus] = useState<'idle' | 'rendering' | 'completed' | 'error'>('idle');
  const [resolution, setResolution] = useState('1080p');

  const startExport = () => {
    setStatus('rendering');
    setExporting(true);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += Math.random() * 8;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setStatus('completed');
        setExporting(false);
      }
      setExportProgress(currentProgress);
    }, 400);
  };

  useEffect(() => {
    if (!open) {
      setStatus('idle');
      setExportProgress(0);
    }
  }, [open, setExportProgress]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-card border-white/5">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Film className="w-5 h-5 text-primary" />
            Export Project
          </DialogTitle>
          <DialogDescription>
            Render your timeline into a high-quality video file.
          </DialogDescription>
        </DialogHeader>

        {status === 'idle' && (
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label className="text-xs uppercase font-bold text-muted-foreground">Output Format</Label>
              <Select defaultValue="mp4">
                <SelectTrigger className="bg-muted/30 border-none h-10">
                  <SelectValue placeholder="Select format" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mp4">MPEG-4 (.mp4)</SelectItem>
                  <SelectItem value="webm">WebM (.webm)</SelectItem>
                  <SelectItem value="gif">GIF (.gif)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase font-bold text-muted-foreground">Resolution</Label>
              <Select value={resolution} onValueChange={setResolution}>
                <SelectTrigger className="bg-muted/30 border-none h-10">
                  <SelectValue placeholder="Select resolution" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="720p">HD (720p)</SelectItem>
                  <SelectItem value="1080p">Full HD (1080p)</SelectItem>
                  <SelectItem value="4k">4K Ultra HD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="bg-primary/10 p-3 rounded-lg border border-primary/20">
              <p className="text-[11px] text-primary/80 leading-tight">
                <strong>Pro Tip:</strong> 1080p is recommended for social media like YouTube and Instagram.
              </p>
            </div>
          </div>
        )}

        {status === 'rendering' && (
          <div className="space-y-6 py-8 text-center">
            <div className="relative w-20 h-20 mx-auto">
              <Loader2 className="w-20 h-20 text-primary animate-spin opacity-20" />
              <div className="absolute inset-0 flex items-center justify-center font-mono font-bold text-primary">
                {Math.floor(exportProgress)}%
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Rendering Frame sequence...</h4>
              <Progress value={exportProgress} className="h-1.5" />
              <p className="text-xs text-muted-foreground">Processing effects and transitions. Estimated time: 12 seconds.</p>
            </div>
          </div>
        )}

        {status === 'completed' && (
          <div className="space-y-6 py-8 text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto text-green-500">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h4 className="font-semibold text-lg">Export Successful!</h4>
              <p className="text-sm text-muted-foreground">Your video has been rendered and is ready to download.</p>
            </div>
            <Button className="w-full gap-2 bg-green-600 hover:bg-green-700">
              <Download className="w-4 h-4" />
              Download ForgeFrame_Masterpiece.mp4
            </Button>
          </div>
        )}

        <DialogFooter>
          {status === 'idle' && (
            <Button className="w-full gap-2" onClick={startExport}>
              <Film className="w-4 h-4" />
              Start Rendering
            </Button>
          )}
          {(status === 'rendering' || status === 'completed') && (
            <Button variant="ghost" className="w-full" onClick={() => onOpenChange(false)}>
              Close
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
