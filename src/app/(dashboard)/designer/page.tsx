import { Toolbar } from '@/components/designer/toolbar';
import { PageSettingsToolbar } from '@/components/designer/page-settings-toolbar';
import { ProjectBrowser } from '@/components/designer/project-browser';
import { PropertyEditor } from '@/components/designer/property-editor';
import { ComponentPalette } from '@/components/designer/component-palette';
import { Canvas } from '@/components/designer/canvas';
import { StatusBar } from '@/components/designer/status-bar';

export default function DesignerPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.16))] bg-muted/40">
      <Toolbar />
      <PageSettingsToolbar />
      <div className="flex flex-1 overflow-hidden">
        <div className="w-64 flex flex-col border-r bg-background">
          <ProjectBrowser />
          <PropertyEditor />
        </div>
        <div className="flex-1 flex flex-col">
            <Canvas />
        </div>
        <div className="w-64 border-l bg-background">
          <ComponentPalette />
        </div>
      </div>
       <StatusBar />
    </div>
  );
}
