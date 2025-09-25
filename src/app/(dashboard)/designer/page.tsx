
'use client';

import { useState } from 'react';
import { Toolbar } from '@/components/designer/toolbar';
import { ProjectBrowser } from '@/components/designer/project-browser';
import { SymbolPalette } from '@/components/designer/symbol-palette';
import { SymbolViewer } from '@/components/designer/symbol-viewer';
import { Canvas } from '@/components/designer/canvas';
import { StatusBar } from '@/components/designer/status-bar';
import { VisionBoardProvider } from '@/components/designer/vision-board-context';

export default function DesignerPage() {
  const [selectedSymbolCategory, setSelectedSymbolCategory] = useState<string | null>('3-D Pushbuttons Etc');

  return (
    <VisionBoardProvider>
      <div className="flex flex-col h-[calc(100vh-theme(spacing.16))] bg-muted/40">
        <Toolbar />
        <div className="flex flex-1 overflow-hidden">
          <div className="w-72 flex flex-col border-r bg-background">
            <ProjectBrowser />
            <SymbolPalette selectedCategory={selectedSymbolCategory} setSelectedCategory={setSelectedSymbolCategory} />
          </div>
          <div className="flex-1 flex flex-col">
              <Canvas />
          </div>
          <div className="w-72 border-l bg-background">
            <SymbolViewer selectedCategory={selectedSymbolCategory} />
          </div>
        </div>
        <StatusBar />
      </div>
    </VisionBoardProvider>
  );
}
