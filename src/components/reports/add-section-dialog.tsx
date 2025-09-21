
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Heading1, Type, AreaChart, PieChart, Table } from 'lucide-react';

interface AddSectionDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const sections = [
    { name: 'Header', icon: Heading1 },
    { name: 'Body', icon: Type },
    { name: 'Line chart', icon: AreaChart },
    { name: 'Widget snapshot', icon: PieChart },
    { name: 'Table', icon: Table },
];

function SectionItem({ icon: Icon, name }: { icon: React.ElementType, name: string }) {
    return (
        <div className="flex flex-col items-center gap-2 cursor-pointer hover:bg-muted p-4 rounded-lg">
            <div className="bg-cyan-500 text-white rounded-md w-16 h-16 flex items-center justify-center">
                <Icon className="h-8 w-8"/>
            </div>
            <p className="text-sm font-medium">{name}</p>
        </div>
    )
}

export function AddSectionDialog({ isOpen, setIsOpen }: AddSectionDialogProps) {
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-xl p-0" style={{backgroundColor: '#00bcd4'}}>
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl text-center font-normal text-white">fd</DialogTitle>
          <p className="text-3xl text-center font-light text-white pt-2">Add new section</p>
        </DialogHeader>
        <div className="bg-white">
            <Tabs defaultValue="sections" className="pt-4">
                <div className="px-6">
                    <TabsList className="grid w-full grid-cols-2 bg-transparent p-0">
                        <TabsTrigger value="sections" className="rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-cyan-500 bg-transparent text-muted-foreground data-[state=active]:text-cyan-500">SECTIONS</TabsTrigger>
                        <TabsTrigger value="widgets" className="rounded-none data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-cyan-500 bg-transparent text-muted-foreground data-[state=active]:text-cyan-500">WIDGETS</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContent value="sections" className="p-6">
                    <div className="relative mb-6">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input placeholder="Search" className="pl-10" />
                    </div>
                    <div className="grid grid-cols-5 gap-4">
                       {sections.map(section => (
                           <SectionItem key={section.name} icon={section.icon} name={section.name} />
                       ))}
                    </div>
                </TabsContent>
                <TabsContent value="widgets" className="p-6">
                    <p className="text-muted-foreground text-center">Widgets coming soon.</p>
                </TabsContent>
            </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
