'use client';

import {
  Palette,
  File,
  Columns,
  Layers,
  Maximize,
  AlignCenter,
  Ruler,
  Magnet,
  Grid,
  CheckSquare,
  Search,
  Sigma,
  Move,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const ToolbarButton = ({ icon: Icon, label }: { icon: React.ElementType, label: string }) => (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex flex-col items-center h-auto p-2 gap-1 text-xs font-normal">
                <Icon className="h-5 w-5" />
                <span>{label}</span>
            </Button>
        </DropdownMenuTrigger>
         <DropdownMenuContent>
            <DropdownMenuItem>Option 1</DropdownMenuItem>
            <DropdownMenuItem>Option 2</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
);

const CheckboxItem = ({ label, id, defaultChecked = false }: { label: string, id: string, defaultChecked?: boolean }) => (
    <div className="flex items-center space-x-2">
        <Checkbox id={id} defaultChecked={defaultChecked}/>
        <Label htmlFor={id} className="text-xs font-normal">{label}</Label>
    </div>
)

export function PageSettingsToolbar() {
  return (
    <div className="border-b bg-background px-4 py-1 flex items-center gap-2">
        <ToolbarButton icon={Palette} label="Background" />
        <ToolbarButton icon={File} label="Orientation" />
        <ToolbarButton icon={Columns} label="Margins" />
        <ToolbarButton icon={Layers} label="Layers" />
        <ToolbarButton icon={Maximize} label="Work Area" />
        <ToolbarButton icon={AlignCenter} label="Center in Work Area" />

        <Separator orientation="vertical" className="h-10 mx-2" />

        <ToolbarButton icon={Ruler} label="Units & Scale" />
        <ToolbarButton icon={Magnet} label="Snaps" />

        <div className="grid grid-cols-2 gap-x-4 gap-y-1 ml-4">
            <CheckboxItem label="Rulers" id="rulers-check" />
            <CheckboxItem label="Grid" id="grid-check" />
            <CheckboxItem label="Page Dividers" id="dividers-check" defaultChecked/>
            <CheckboxItem label="Snap" id="snap-check" defaultChecked/>
            <CheckboxItem label="Alignment Guides" id="guides-check" defaultChecked/>
        </div>

        <Separator orientation="vertical" className="h-10 mx-2" />

        <Button variant="ghost" className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            <span className="text-xs">Find & Replace</span>
        </Button>
    </div>
  );
}
