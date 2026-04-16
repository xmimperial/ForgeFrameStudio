"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Download, 
  Save, 
  Share2, 
  LayoutDashboard,
  CloudUpload,
  History,
  CheckCircle2
} from "lucide-react";
import { useEditorStore } from "@/store/use-editor-store";
import { useState } from "react";
import { ExportDialog } from "./export-dialog";
import { saveProjectAction } from "@/app/actions/project-actions";
import { useToast } from "@/hooks/use-toast";

export function EditorNavbar() {
  const { project, setProject } = useEditorStore();
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await saveProjectAction(project);
      toast({
        title: "Project Saved",
        description: "Your changes have been synced to the cloud."
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <header className="h-14 border-b bg-card/95 backdrop-blur-xl flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-primary/20">
            F
          </div>
          <div className="flex flex-col -space-y-0.5">
            <span className="font-headline font-bold text-base tracking-tight hidden sm:block">
              ForgeFrame <span className="text-primary">Studio</span>
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Editor V2.4</span>
              <div className="w-1 h-1 rounded-full bg-green-500" />
            </div>
          </div>
        </div>
        
        <div className="h-8 w-[1px] bg-border mx-2" />
        
        <div className="flex items-center gap-1 bg-muted/20 px-1 rounded-lg border border-white/5">
          <Input 
            value={project.name}
            onChange={(e) => setProject({ ...project, name: e.target.value })}
            className="bg-transparent border-none font-semibold text-sm focus-visible:ring-0 w-48 h-8 px-2"
          />
          <div className="px-2 flex items-center gap-1 text-[10px] text-muted-foreground font-medium border-l border-white/10">
            <CheckCircle2 className="w-3 h-3 text-green-500" />
            Saved
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden lg:flex items-center gap-1 mr-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
            <History className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground">
            <LayoutDashboard className="w-4 h-4" />
          </Button>
        </div>

        <Button 
          variant="ghost" 
          size="sm" 
          className="gap-2 text-xs font-semibold h-9 px-4 hover:bg-muted/50"
          onClick={handleSave}
          disabled={isSaving}
        >
          <Save className={`w-4 h-4 ${isSaving ? 'animate-pulse' : ''}`} />
          {isSaving ? 'Saving...' : 'Save Project'}
        </Button>
        
        <div className="h-6 w-[1px] bg-border mx-1" />

        <Button variant="outline" size="sm" className="gap-2 text-xs font-semibold h-9 px-4 border-white/10 hover:bg-white/5">
          <Share2 className="w-4 h-4" />
          Collaborate
        </Button>

        <Button 
          variant="default" 
          size="sm" 
          className="gap-2 bg-primary hover:bg-primary/90 text-xs font-bold h-9 px-5 shadow-lg shadow-primary/20"
          onClick={() => setIsExportOpen(true)}
        >
          <Download className="w-4 h-4" />
          Export Video
        </Button>
      </div>

      <ExportDialog open={isExportOpen} onOpenChange={setIsExportOpen} />
    </header>
  );
}
