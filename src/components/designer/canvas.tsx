
import { Button } from "../ui/button";

export function Canvas() {
  return (
    <div className="flex-1 bg-white relative overflow-hidden">
      {/* Rulers */}
      <div className="absolute top-0 left-0 w-full h-6 bg-muted border-b text-xs text-muted-foreground flex items-center px-1 z-10">
        {Array.from({length: 20}).map((_, i) => <div key={i} className="w-24 text-center border-r">{i * 100}</div>)}
      </div>
      <div className="absolute top-0 left-0 h-full w-6 bg-muted border-r text-xs text-muted-foreground flex flex-col pt-1 z-10">
        {Array.from({length: 20}).map((_, i) => <div key={i} className="h-24 text-center border-b flex items-center justify-center -rotate-90">{i * 100}</div>)}
      </div>
      
      {/* Grid */}
      <div className="absolute top-6 left-6 w-full h-full bg-transparent" style={{
          backgroundImage: 'radial-gradient(circle, #ddd 1px, rgba(0, 0, 0, 0) 1px)',
          backgroundSize: '20px 20px'
      }}></div>

      {/* Canvas Content */}
      <div className="absolute top-6 left-6 p-4">
        {/* Placeholder for draggable components */}
        <div className="absolute" style={{ top: '62px', left: '62px' }}>
          <div className="p-4 border-2 border-primary relative group cursor-move bg-white/50">
            <p className="text-sm">0.0</p>
            {/* Resize handles */}
            <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-white border border-primary cursor-nwse-resize"></div>
            <div className="absolute -top-1 right-[-4px] w-2.5 h-2.5 bg-white border border-primary cursor-nesw-resize"></div>
            <div className="absolute bottom-[-4px] -left-1 w-2.5 h-2.5 bg-white border border-primary cursor-nesw-resize"></div>
            <div className="absolute bottom-[-4px] right-[-4px] w-2.5 h-2.5 bg-white border border-primary cursor-nwse-resize"></div>
            <div className="absolute top-1/2 -left-1 -mt-1.5 w-2.5 h-2.5 bg-white border border-primary cursor-ew-resize"></div>
            <div className="absolute top-1/2 -right-1.5 -mt-1.5 w-2.5 h-2.5 bg-white border border-primary cursor-ew-resize"></div>
            <div className="absolute -top-1 left-1/2 -ml-1.5 w-2.5 h-2.5 bg-white border border-primary cursor-ns-resize"></div>
            <div className="absolute -bottom-1.5 left-1/2 -ml-1.5 w-2.5 h-2.5 bg-white border border-primary cursor-ns-resize"></div>
          </div>
        </div>
        <div className="absolute" style={{ top: '200px', left: '200px' }}>
            <Button variant="outline" className="cursor-move">Button</Button>
        </div>
      </div>
    </div>
  );
}
