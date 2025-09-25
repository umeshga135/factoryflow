
'use client';

import { useState } from 'react';
import { Toolbar } from '@/components/designer/toolbar';
import { ProjectBrowser } from '@/components/designer/project-browser';
import { SymbolPalette } from '@/components/designer/symbol-palette';
import { SymbolViewer } from '@/components/designer/symbol-viewer';
import { Canvas } from '@/components/designer/canvas';
import { StatusBar } from '@/components/designer/status-bar';
import { VisionBoardProvider } from '@/components/designer/vision-board-context';
import { basicElectricalCategories, SymbolSubCategory } from '@/lib/basic-electrical-symbols';

export default function DesignerPage() {
  const [selectedCategory, setSelectedCategory] = useState<SymbolSubCategory | null>(basicElectricalCategories[1]);

  return (
    <VisionBoardProvider>
      <div className="flex flex-col h-[calc(100vh-theme(spacing.16))] bg-muted/40">
        <Toolbar />
        <div className="flex flex-1 overflow-hidden">
          <div className="w-72 flex flex-col border-r bg-background">
            <ProjectBrowser />
            <SymbolPalette 
              categories={basicElectricalCategories}
              selectedCategory={selectedCategory} 
              setSelectedCategory={setSelectedCategory} 
            />
          </div>
          <div className="flex-1 flex flex-col">
              <Canvas />
          </div>
          <div className="w-72 border-l bg-background">
            <SymbolViewer selectedCategory={selectedCategory} />
          </div>
        </div>
        <StatusBar />
      </div>
    </VisionBoardProvider>
  );
}
