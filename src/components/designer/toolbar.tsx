
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import {
  File,
  Save,
  Undo,
  Redo,
  ClipboardCopy,
  Scissors,
  Clipboard,
  ZoomIn,
  ZoomOut,
  AlignHorizontalJustifyStart,
  AlignHorizontalJustifyEnd,
  AlignVerticalJustifyStart,
  AlignVerticalJustifyEnd,
  BringToFront,
  SendToBack,
  Download,
  ChevronDown,
  Paintbrush,
  SquareStack,
  Undo2,
  Redo2,
  Palette,
  PaintBucket,
  Pen,
  Star,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Subscript,
  Superscript,
  CaseSensitive,
  AlignLeft,
  RotateCcw,
  FlipVertical,
  Group,
  Rows,
  CopySlash,
} from 'lucide-react';

const ToolbarButton = ({ icon: Icon, label, dropdown = false }: { icon: React.ElementType, label: string, dropdown?: boolean }) => (
    <Button variant="ghost" className="flex flex-col h-auto items-center p-1">
        <Icon className="h-5 w-5" />
        <span className="text-xs">{label}{dropdown && <ChevronDown className="inline h-3 w-3" />}</span>
    </Button>
)

const SmallToolbarButton = ({ icon: Icon, label, dropdown = false }: { icon: React.ElementType, label: string, dropdown?: boolean }) => (
    <Button variant="ghost" className="h-auto p-1">
        <Icon className="h-4 w-4 mr-1" />
        <span className="text-xs">{label}{dropdown && <ChevronDown className="inline h-3 w-3" />}</span>
    </Button>
)

export function Toolbar() {
  const iconSize = 'h-4 w-4';
  return (
    <div className="border-b bg-background p-1 flex items-center gap-2 text-muted-foreground">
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
         <SmallToolbarButton icon={SquareStack} label="Insert" dropdown />
         <Separator orientation="vertical" className="h-12" />
        <div className="flex flex-col">
            <SmallToolbarButton icon={Undo2} label="Undo" />
            <SmallToolbarButton icon={Redo2} label="Redo" />
        </div>
        <Separator orientation="vertical" className="h-12" />
        <div className="flex flex-col">
            <SmallToolbarButton icon={Palette} label="Styles" dropdown />
            <SmallToolbarButton icon={Rows} label="Themes" dropdown />
        </div>
         <div className="flex flex-col">
            <SmallToolbarButton icon={PaintBucket} label="Fill" dropdown />
            <SmallToolbarButton icon={Pen} label="Line Style" dropdown />
        </div>
        <SmallToolbarButton icon={Star} label="Effects" dropdown />
        <Separator orientation="vertical" className="h-12" />
        <div className="flex flex-col gap-1">
            <div className="flex">
                <Select defaultValue="arial">
                    <SelectTrigger className="h-7 w-28 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="arial">Arial</SelectItem></SelectContent>
                </Select>
                 <Select defaultValue="10">
                    <SelectTrigger className="h-7 w-16 text-xs ml-1"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="10">10</SelectItem></SelectContent>
                </Select>
            </div>
            <div className="flex items-center">
                 <Button variant="ghost" size="icon" className="h-7 w-7"><Bold className="h-4 w-4" /></Button>
                 <Button variant="ghost" size="icon" className="h-7 w-7"><Italic className="h-4 w-4" /></Button>
                 <Button variant="ghost" size="icon" className="h-7 w-7"><Underline className="h-4 w-4" /></Button>
                 <Button variant="ghost" size="icon" className="h-7 w-7"><Strikethrough className="h-4 w-4" /></Button>
                 <Button variant="ghost" size="icon" className="h-7 w-7"><Subscript className="h-4 w-4" /></Button>
                 <Button variant="ghost" size="icon" className="h-7 w-7"><Superscript className="h-4 w-4" /></Button>
                 <Button variant="ghost" size="icon" className="h-7 w-7"><CaseSensitive className="h-4 w-4" /></Button>
            </div>
        </div>
         <Separator orientation="vertical" className="h-12" />
          <div className="flex flex-col">
            <SmallToolbarButton icon={AlignLeft} label="Align" dropdown />
            <SmallToolbarButton icon={Group} label="Group" dropdown />
        </div>
         <div className="flex flex-col">
            <SmallToolbarButton icon={RotateCcw} label="Rotate" dropdown />
            <SmallToolbarButton icon={FlipVertical} label="Flip" dropdown />
        </div>
        <Separator orientation="vertical" className="h-12" />
         <div className="flex flex-col">
            <SmallToolbarButton icon={BringToFront} label="Bring to Front" />
            <SmallToolbarButton icon={SendToBack} label="Send to Back" />
        </div>
         <div className="flex flex-col">
            <SmallToolbarButton icon={CopySlash} label="Make Same" dropdown/>
            <SmallToolbarButton icon={Rows} label="Space Evenly" dropdown/>
        </div>
    </div>
  );
}
