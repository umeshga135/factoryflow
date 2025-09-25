
'use client';

import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
  MenubarCheckboxItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarLabel,
} from '@/components/ui/menubar';
import {
  File,
  Edit,
  View,
  Settings,
  HelpCircle,
  Undo,
  Redo,
  Scissors,
  Copy,
  Clipboard,
  Trash2,
  Rows,
  Columns,
  Split,
  Merge,
  Table as TableIcon,
  Ruler,
  Grid,
  Magnet,
  Palette,
  Monitor,
  Smartphone,
  Tablet,
  Printer,
  Save,
  Download,
  Upload,
  Image as ImageIcon,
  Pen,
  PaintBucket,
  Star,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Subscript,
  Superscript,
  AlignLeft,
  AlignCenter,
  AlignRight,
  BringToFront,
  SendToBack,
  FlipVertical,
  RotateCcw,
  Container,
  Ungroup,
  AlignVerticalSpaceAround,
  BookText,
  ShoppingCart,
  User,
  Keyboard,
  AlertTriangle,
  FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '../ui/separator';
import { useVisionBoard } from './vision-board-context';

export function Toolbar() {
  const { state, dispatch } = useVisionBoard();

  return (
    <Menubar className="rounded-none border-b border-none px-2 lg:px-4">
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Open <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Save <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <Printer className="mr-2 h-4 w-4" /> Print
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent className="min-w-[250px]">
          <MenubarItem>
            <Undo className="mr-2 h-4 w-4" /> Undo{' '}
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <Redo className="mr-2 h-4 w-4" /> Redo{' '}
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <Scissors className="mr-2 h-4 w-4" /> Cut{' '}
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <Copy className="mr-2 h-4 w-4" /> Copy{' '}
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <Clipboard className="mr-2 h-4 w-4" /> Paste{' '}
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <Trash2 className="mr-2 h-4 w-4 text-destructive" /> Delete
          </MenubarItem>
          <MenubarSeparator />
           <div className="flex flex-col gap-1 p-2">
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
            <div className="flex items-center border rounded-md h-7 w-fit">
              <Button variant="ghost" size="icon" className="h-full w-7 rounded-none rounded-l-md"><Bold className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" className="h-full w-7 rounded-none"><Italic className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" className="h-full w-7 rounded-none"><Underline className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" className="h-full w-7 rounded-none"><Strikethrough className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" className="h-full w-7 rounded-none"><Subscript className="h-4 w-4"/></Button>
              <Button variant="ghost" size="icon" className="h-full w-7 rounded-none"><Superscript className="h-4 w-4"/></Button>
              <div className="h-full w-7 flex items-center justify-center relative border-l">
                <Palette className="h-4 w-4"/>
                <div className="absolute bottom-1 left-1 right-1 h-1 bg-black"></div>
              </div>
            </div>
          </div>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>
              <AlignLeft className="mr-2" /> Align
            </MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Align Left</MenubarItem>
              <MenubarItem>Align Center</MenubarItem>
              <MenubarItem>Align Right</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Align Top</MenubarItem>
              <MenubarItem>Align Middle</MenubarItem>
              <MenubarItem>Align Bottom</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger><Container className="mr-2" /> Group</MenubarSubTrigger>
            <MenubarSubContent>
                <MenubarItem>Group</MenubarItem>
                <MenubarItem>Ungroup</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger><RotateCcw className="mr-2" /> Rotate</MenubarSubTrigger>
             <MenubarSubContent>
                <MenubarItem>Rotate Right</MenubarItem>
                <MenubarItem>Rotate Left</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
           <MenubarSub>
            <MenubarSubTrigger><BringToFront className="mr-2" /> Order</MenubarSubTrigger>
             <MenubarSubContent>
                <MenubarItem>Bring to Front</MenubarItem>
                <MenubarItem>Send to Back</MenubarItem>
                 <MenubarSeparator />
                <MenubarItem>Bring Forward</MenubarItem>
                <MenubarItem>Send Backward</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem>Show Project Browser</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>Show Component Palette</MenubarCheckboxItem>
          <MenubarCheckboxItem checked>Show Property Editor</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem>Zoom In</MenubarItem>
          <MenubarItem>Zoom Out</MenubarItem>
          <MenubarItem>Zoom to Fit</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Page</MenubarTrigger>
         <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger><ImageIcon className="mr-2" /> Background</MenubarSubTrigger>
            <MenubarSubContent>
                <MenubarItem>Color...</MenubarItem>
                <MenubarItem>Image...</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger><Monitor className="mr-2" /> Orientation</MenubarSubTrigger>
            <MenubarSubContent>
                <MenubarRadioGroup value="landscape">
                    <MenubarRadioItem value="portrait">Portrait</MenubarRadioItem>
                    <MenubarRadioItem value="landscape">Landscape</MenubarRadioItem>
                </MenubarRadioGroup>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSub>
            <MenubarSubTrigger><Pen className="mr-2" /> Margins</MenubarSubTrigger>
            <MenubarSubContent>
                <div className="p-2 space-y-2">
                    <Label>Margins (inches)</Label>
                    <div className="flex gap-2">
                        <Input type="number" defaultValue="1.0" className="w-20 h-8" />
                        <Input type="number" defaultValue="1.0" className="w-20 h-8" />
                    </div>
                     <div className="flex gap-2">
                        <Input type="number" defaultValue="1.0" className="w-20 h-8" />
                        <Input type="number" defaultValue="1.0" className="w-20 h-8" />
                    </div>
                </div>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarCheckboxItem checked><Ruler className="mr-2" /> Rulers</MenubarCheckboxItem>
          <MenubarCheckboxItem checked><Grid className="mr-2" /> Grid</MenubarCheckboxItem>
          <MenubarCheckboxItem 
            checked={state.snapToGrid} 
            onCheckedChange={() => dispatch({ type: 'TOGGLE_SNAP_TO_GRID' })}
          >
            <Magnet className="mr-2" /> Snap to Grid
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
       <MenubarMenu>
        <MenubarTrigger>Table</MenubarTrigger>
        <MenubarContent>
            <div className="p-2 space-y-4">
                <div>
                    <Label className="text-xs">New Table</Label>
                    <div className="flex items-center gap-2 mt-1">
                        <Input placeholder="Rows" className="w-20 h-8" />
                        <span className="text-muted-foreground">x</span>
                        <Input placeholder="Columns" className="w-20 h-8" />
                        <Button size="sm">Create</Button>
                    </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="justify-start"><Rows className="mr-2"/>Insert Row</Button>
                    <Button variant="outline" size="sm" className="justify-start"><Columns className="mr-2"/>Insert Column</Button>
                    <Button variant="outline" size="sm" className="justify-start text-destructive"><Trash2 className="mr-2"/>Delete Row</Button>
                    <Button variant="outline" size="sm" className="justify-start text-destructive"><Trash2 className="mr-2"/>Delete Column</Button>
                    <Button variant="outline" size="sm" className="justify-start"><Split className="mr-2"/>Split Cell</Button>
                    <Button variant="outline" size="sm" className="justify-start"><Merge className="mr-2"/>Merge Cells</Button>
                </div>
                <Separator />
                 <Button variant="outline" size="sm" className="w-full justify-start"><TableIcon className="mr-2"/>Table Properties...</Button>
            </div>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Options</MenubarTrigger>
        <MenubarContent>
          <div className="p-2 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <MenubarSub>
                  <MenubarSubTrigger>
                    <BookText className="mr-2" /> Spelling Options
                  </MenubarSubTrigger>
                  <MenubarSubContent>
                    <MenubarItem>Spelling Dictionary...</MenubarItem>
                    <MenubarItem>User Dictionary...</MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
                <div className="flex items-center space-x-2 mt-2 pl-2">
                  <Checkbox id="spellcheck" defaultChecked />
                  <Label htmlFor="spellcheck">Spell Check</Label>
                </div>
                <Select defaultValue="en-us">
                  <SelectTrigger className="mt-2 ml-2 h-8 w-[150px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-us">English (USA)</SelectItem>
                    <SelectItem value="en-gb">English (UK)</SelectItem>
                    <SelectItem value="es-es">Español</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="auto-symbol" />
                  <Label htmlFor="auto-symbol">Auto Symbol Select</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="quick-add" defaultChecked />
                  <Label htmlFor="quick-add">Display Quick Add Controls</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="arrow-shapes" defaultChecked />
                  <Label htmlFor="arrow-shapes">Ctrl+Arrow Keys Add Shapes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="collapse-toolbar" />
                  <Label htmlFor="collapse-toolbar">Collapse Main Toolbar</Label>
                </div>
              </div>
            </div>
          </div>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Tools</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Database Connections</MenubarItem>
          <MenubarItem>Scripting Console</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Device Connections</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Support</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Buy
          </MenubarItem>
          <MenubarItem>
            <User className="mr-2 h-4 w-4" />
            Contact Support
          </MenubarItem>
          <MenubarItem>
            <Keyboard className="mr-2 h-4 w-4" />
            Keyboard Shortcuts
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <HelpCircle className="mr-2 h-4 w-4" />
            Help
          </MenubarItem>
          <MenubarItem>
            <AlertTriangle className="mr-2 h-4 w-4" />
            Report Abuse
          </MenubarItem>
          <MenubarItem>
            <FileText className="mr-2 h-4 w-4" />
            About
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
