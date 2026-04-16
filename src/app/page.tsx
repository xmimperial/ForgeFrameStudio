
"use client";

import { EditorNavbar } from "@/components/editor/navbar";
import { MediaLibrary } from "@/components/editor/media-library";
import { PreviewPlayer } from "@/components/editor/preview-player";
import { Timeline } from "@/components/editor/timeline/timeline";
import { PropertiesPanel } from "@/components/editor/properties-panel";
import { Toaster } from "@/components/ui/toaster";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Adding Resizable component here for layout
export default function EditorPage() {
  return (
    <div className="h-screen w-full flex flex-col bg-background text-foreground overflow-hidden">
      <EditorNavbar />
      
      <main className="flex-1 overflow-hidden relative">
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={60} minSize={30}>
            <ResizablePanelGroup direction="horizontal">
              <ResizablePanel defaultSize={20} minSize={15}>
                <MediaLibrary />
              </ResizablePanel>
              
              <ResizableHandle withHandle />
              
              <ResizablePanel defaultSize={55} minSize={30}>
                <PreviewPlayer />
              </ResizablePanel>
              
              <ResizableHandle withHandle />
              
              <ResizablePanel defaultSize={25} minSize={20}>
                <PropertiesPanel />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          
          <ResizableHandle withHandle />
          
          <ResizablePanel defaultSize={40} minSize={20}>
            <Timeline />
          </ResizablePanel>
        </ResizablePanelGroup>
      </main>

      <Toaster />
    </div>
  );
}

// Inline implementation of simple resizable components as they are not in provided UI but essential for an NLE
function ResizablePanelGroup({ direction, children, className }: { direction: 'horizontal' | 'vertical', children: ReactNode, className?: string }) {
  return <div className={cn("flex w-full h-full", direction === 'vertical' ? "flex-col" : "flex-row", className)}>{children}</div>;
}

function ResizablePanel({ defaultSize, children, className }: { defaultSize: number, children: ReactNode, minSize?: number, className?: string }) {
  return <div className={cn("overflow-hidden flex flex-col", className)} style={{ flex: `${defaultSize} 1 0%` }}>{children}</div>;
}

function ResizableHandle({ withHandle }: { withHandle?: boolean }) {
  return <div className="bg-border hover:bg-primary/50 transition-colors w-[1px] h-full cursor-col-resize relative">
    {withHandle && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-1 bg-border rounded-full" />}
  </div>;
}
