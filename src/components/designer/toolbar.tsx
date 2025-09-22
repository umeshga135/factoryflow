import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { Button } from '@/components/ui/button';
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
} from 'lucide-react';

export function Toolbar() {
  const iconSize = 'h-4 w-4';
  return (
    <div className="border-b bg-background p-1 flex items-center gap-2">
      <Menubar className="border-none shadow-none p-0">
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New Project</MenubarItem>
            <MenubarItem>Open Project</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Save</MenubarItem>
            <MenubarItem>Save As...</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Exit</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Project</MenubarTrigger>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Component</MenubarTrigger>
        </MenubarMenu>
         <MenubarMenu>
          <MenubarTrigger>Alignment</MenubarTrigger>
        </MenubarMenu>
         <MenubarMenu>
          <MenubarTrigger>Shape</MenubarTrigger>
        </MenubarMenu>
         <MenubarMenu>
          <MenubarTrigger>Tools</MenubarTrigger>
        </MenubarMenu>
        <MenubarMenu>
            <MenubarTrigger>Help</MenubarTrigger>
        </MenubarMenu>
      </Menubar>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon"><File className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><Save className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><Undo className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><Redo className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><Scissors className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><ClipboardCopy className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><Clipboard className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><ZoomIn className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><ZoomOut className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><AlignHorizontalJustifyStart className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><AlignHorizontalJustifyEnd className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><AlignVerticalJustifyStart className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><AlignVerticalJustifyEnd className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><BringToFront className={iconSize} /></Button>
        <Button variant="ghost" size="icon"><SendToBack className={iconSize} /></Button>
      </div>
    </div>
  );
}