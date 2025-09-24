
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
  MenubarShortcut,
} from '@/components/ui/menubar';
import {
  Undo,
  Redo,
  Scissors,
  ClipboardCopy,
  Clipboard,
  Trash2,
  Palette,
  File as FileIcon,
  Columns,
  Layers,
  Maximize,
  AlignCenter,
  Ruler,
  Magnet,
  Grid,
  CheckSquare,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const CheckboxItem = ({ label, id, defaultChecked = false }: { label: string, id: string, defaultChecked?: boolean }) => (
    <div className="flex items-center space-x-2 px-2">
        <Checkbox id={id} defaultChecked={defaultChecked}/>
        <Label htmlFor={id} className="text-xs font-normal">{label}</Label>
    </div>
)

export function Toolbar() {
  return (
    <div className="border-b bg-background">
      <Menubar className="h-auto rounded-none border-none">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New</MenubarItem>
            <MenubarItem>Open</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Save</MenubarItem>
            <MenubarItem>Save As...</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Close</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>
              <Undo className="mr-2" /> Undo <MenubarShortcut>Ctrl+Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <Redo className="mr-2" /> Redo <MenubarShortcut>Ctrl+Y</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem>
              <Scissors className="mr-2" /> Cut <MenubarShortcut>Ctrl+X</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <ClipboardCopy className="mr-2" /> Copy <MenubarShortcut>Ctrl+C</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <Clipboard className="mr-2" /> Paste <MenubarShortcut>Ctrl+V</MenubarShortcut>
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem className="text-destructive">
              <Trash2 className="mr-2" /> Delete <MenubarShortcut>Del</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        
         <MenubarMenu>
          <MenubarTrigger>Page</MenubarTrigger>
          <MenubarContent>
            <MenubarItem><Palette className="mr-2"/> Background</MenubarItem>
            <MenubarItem><FileIcon className="mr-2"/> Orientation</MenubarItem>
            <MenubarItem><Columns className="mr-2"/> Margins</MenubarItem>
            <MenubarItem><Layers className="mr-2"/> Layers</MenubarItem>
            <MenubarItem><Maximize className="mr-2"/> Work Area</MenubarItem>
            <MenubarItem><AlignCenter className="mr-2"/> Center in Work Area</MenubarItem>
            <MenubarSeparator />
            <MenubarItem><Ruler className="mr-2"/> Units & Scale</MenubarItem>
            <MenubarItem><Magnet className="mr-2"/> Snaps</MenubarItem>
             <MenubarSeparator />
             <div className="grid grid-cols-2 gap-x-4 gap-y-2 my-2">
                <CheckboxItem label="Rulers" id="rulers-check" />
                <CheckboxItem label="Grid" id="grid-check" />
                <CheckboxItem label="Page Dividers" id="dividers-check" defaultChecked/>
                <CheckboxItem label="Snap" id="snap-check" defaultChecked/>
                <CheckboxItem label="Alignment Guides" id="guides-check" defaultChecked/>
            </div>
             <MenubarSeparator />
             <MenubarItem><Search className="mr-2"/> Find & Replace</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
           <MenubarContent>
            <MenubarItem>Zoom In</MenubarItem>
            <MenubarItem>Zoom Out</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Tools</MenubarTrigger>
           <MenubarContent>
            <MenubarItem>Component Palette</MenubarItem>
            <MenubarItem>Property Editor</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Help</MenubarTrigger>
           <MenubarContent>
            <MenubarItem>About Designer</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    </div>
  );
}
