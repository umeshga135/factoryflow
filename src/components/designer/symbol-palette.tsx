
'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Search, Folder, ChevronDown, ChevronRight } from 'lucide-react';
import type { SymbolSubCategory } from '@/lib/basic-electrical-symbols';
import React from 'react';


interface SymbolPaletteProps {
  categories: SymbolSubCategory[];
  selectedCategory: SymbolSubCategory | null;
  setSelectedCategory: (category: SymbolSubCategory | null) => void;
}

export function SymbolPalette({ categories, selectedCategory, setSelectedCategory }: SymbolPaletteProps) {
  const [isEngineeringOpen, setIsEngineeringOpen] = React.useState(true);
  const [isBasicElectricalOpen, setIsBasicElectricalOpen] = React.useState(true);

  return (
    <div className="p-2 flex flex-col h-full border-t">
      <h3 className="text-sm font-semibold p-2">Symbol Palette</h3>
      <div className="relative mb-2">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Filter symbols..." className="pl-8 h-8" />
      </div>
      
      <ScrollArea className="flex-1">
        <div>
            <div className="flex items-center gap-1 p-1 rounded-md hover:bg-muted cursor-pointer" onClick={() => setIsBasicElectricalOpen(!isBasicElectricalOpen)}>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                {isBasicElectricalOpen ? <ChevronDown className="h-4 w-4"/> : <ChevronRight className="h-4 w-4"/>}
                </Button>
                <Folder className="h-5 w-5 text-yellow-500 fill-yellow-500/20"/>
                <span className="text-sm font-medium">Basic Electrical</span>
            </div>
            {isBasicElectricalOpen && (
            <div className="pl-4">
                {categories.map(subCat => (
                <div key={subCat.name} 
                    className={`flex items-center gap-2 p-1 pl-8 rounded-md hover:bg-muted cursor-pointer ${selectedCategory?.name === subCat.name ? 'bg-accent/10 text-accent-foreground' : ''}`} 
                    onClick={() => setSelectedCategory(subCat)}>
                    <span className="text-sm">{subCat.name}</span>
                </div>
                ))}
            </div>
            )}
        </div>
      </ScrollArea>
    </div>
  );
}
