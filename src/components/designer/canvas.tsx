import { Button } from "../ui/button";

export function Canvas() {
  return (
    <div className="flex-1 bg-white relative overflow-hidden">
      {/* Rulers */}
      <div className="absolute top-0 left-0 w-full h-6 bg-muted border-b text-xs text-muted-foreground flex items-center px-1">
        {Array.from({length: 10}).map((_, i) => <div key={i} className="w-16 text-center border-r">{i * 100}</div>)}
      </div>
      <div className="absolute top-0 left-0 h-full w-6 bg-muted border-r text-xs text-muted-foreground flex flex-col pt-1">
        {Array.from({length: 10}).map((_, i) => <div key={i} className="h-16 text-center border-b flex items-center justify-center -rotate-90">{i * 100}</div>)}
      </div>
      
      {/* Canvas Content */}
      <div className="absolute top-6 left-6 p-4">
        {/* Placeholder for draggable components */}
        <div className="absolute" style={{ top: '62px', left: '62px' }}>
          <div className="p-1 border-2 border-dashed border-gray-400 relative group">
            <p className="text-xs">0</p>
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-white border border-gray-500 cursor-nwse-resize"></div>
            <div className="absolute -top-1 right-[-4px] w-2 h-2 bg-white border border-gray-500 cursor-nesw-resize"></div>
            <div className="absolute bottom-[-4px] -left-1 w-2 h-2 bg-white border border-gray-500 cursor-nesw-resize"></div>
            <div className="absolute bottom-[-4px] right-[-4px] w-2 h-2 bg-white border border-gray-500 cursor-nwse-resize"></div>
          </div>
        </div>
        <div className="absolute" style={{ top: '200px', left: '200px' }}>
            <Button variant="outline" size="sm">Button</Button>
        </div>
      </div>
    </div>
  );
}