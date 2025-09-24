
import {
  Undo,
  Redo,
  Scissors,
  ClipboardCopy,
  Clipboard,
  Paintbrush,
  Download,
  ChevronDown,
  Layers,
  Star,
  PaintBucket,
  Pen,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Subscript,
  Superscript,
  Palette,
  AlignVerticalSpaceAround,
  FlipVertical,
  RotateCcw,
  BringToFront,
  SendToBack,
  Copy,
  AlignCenter,
  Ungroup,
  Container,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const ToolbarButton = ({ icon: Icon, label, dropdown = false }: { icon: React.ElementType, label: string, dropdown?: boolean }) => (
  <Button variant="ghost" className="flex flex-col h-auto items-center gap-1 text-muted-foreground hover:text-foreground px-2 py-1 text-xs">
    <Icon className="h-5 w-5" />
    <div className="flex items-center">
      <span>{label}</span>
      {dropdown && <ChevronDown className="h-3 w-3 ml-1" />}
    </div>
  </Button>
);

const SmallToolbarButton = ({ icon: Icon, label }: { icon: React.ElementType, label: string }) => (
   <Button variant="ghost" className="flex items-center gap-2 text-muted-foreground hover:text-foreground p-1 text-xs justify-start">
      <Icon className="h-4 w-4" />
      <span>{label}</span>
  </Button>
);

export function Toolbar() {
  return (
    <div className="border-b bg-background p-1 flex items-center gap-2">
      <ToolbarButton icon={Download} label="Export" dropdown />
      <Separator orientation="vertical" className="h-12" />
      <div className="flex flex-col">
        <SmallToolbarButton icon={Clipboard} label="Paste" />
        <SmallToolbarButton icon={ClipboardCopy} label="Copy" />
      </div>
      <div className="flex flex-col">
        <SmallToolbarButton icon={Scissors} label="Cut" />
        <SmallToolbarButton icon={Paintbrush} label="Format Painter" />
      </div>
      <Separator orientation="vertical" className="h-12" />
      <ToolbarButton icon={Layers} label="Insert" dropdown />
      <Separator orientation="vertical" className="h-12" />
      <div className="flex flex-col">
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><Undo className="h-5 w-5" /></Button>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><Redo className="h-5 w-5" /></Button>
      </div>
       <Separator orientation="vertical" className="h-12" />
      <div className="flex flex-col">
        <SmallToolbarButton icon={Layers} label="Styles" />
        <SmallToolbarButton icon={Palette} label="Themes" />
      </div>
      <div className="flex flex-col">
        <SmallToolbarButton icon={PaintBucket} label="Fill" />
        <SmallToolbarButton icon={Pen} label="Line Style" />
      </div>
      <ToolbarButton icon={Star} label="Effects" dropdown />
      <Separator orientation="vertical" className="h-12" />
      <div className="flex flex-col gap-1">
        <div className="flex items-center">
          <Select defaultValue="arial">
            <SelectTrigger className="h-7 w-32 text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="arial">Arial</SelectItem>
              <SelectItem value="times">Times New Roman</SelectItem>
              <SelectItem value="inter">Inter</SelectItem>
            </SelectContent>
          </Select>
           <Select defaultValue="10">
            <SelectTrigger className="h-7 w-16 text-xs ml-1"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="8">8</SelectItem>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="12">12</SelectItem>
               <SelectItem value="14">14</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center border rounded-md h-7">
          <Button variant="ghost" size="icon" className="h-full w-7"><Bold className="h-4 w-4"/></Button>
          <Button variant="ghost" size="icon" className="h-full w-7"><Italic className="h-4 w-4"/></Button>
          <Button variant="ghost" size="icon" className="h-full w-7"><Underline className="h-4 w-4"/></Button>
          <Button variant="ghost" size="icon" className="h-full w-7"><Strikethrough className="h-4 w-4"/></Button>
          <Button variant="ghost" size="icon" className="h-full w-7"><Subscript className="h-4 w-4"/></Button>
          <Button variant="ghost" size="icon" className="h-full w-7"><Superscript className="h-4 w-4"/></Button>
           <div className="h-full w-7 flex items-center justify-center relative">
            <Palette className="h-4 w-4"/>
            <div className="absolute bottom-0 left-1 right-1 h-1 bg-black"></div>
           </div>
        </div>
      </div>
       <Separator orientation="vertical" className="h-12" />
       <div className="flex flex-col">
        <SmallToolbarButton icon={AlignCenter} label="Align" />
        <SmallToolbarButton icon={Container} label="Group" />
      </div>
       <div className="flex flex-col">
        <SmallToolbarButton icon={RotateCcw} label="Rotate" />
        <SmallToolbarButton icon={FlipVertical} label="Flip" />
      </div>
      <div className="flex flex-col">
        <SmallToolbarButton icon={BringToFront} label="Bring to Front" />
        <SmallToolbarButton icon={SendToBack} label="Send to Back" />
      </div>
       <div className="flex flex-col">
        <SmallToolbarButton icon={Copy} label="Make Same" />
        <SmallToolbarButton icon={AlignVerticalSpaceAround} label="Space Evenly" />
      </div>
    </div>
  );
}
