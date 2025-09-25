
'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search, Folder, ChevronDown, ChevronRight } from 'lucide-react';
import type { SymbolSubCategory } from '@/lib/basic-electrical-symbols';
import React from 'react';

interface SymbolPaletteProps {
  categories: SymbolSubCategory[];
  selectedCategory: SymbolSubCategory | null;
  setSelectedCategory: (category: SymbolSubCategory | null) => void;
}

export function SymbolPalette({ categories, selectedCategory, setSelectedCategory }: SymbolPaletteProps) {
  const [isElectricalOpen, setIsElectricalOpen] = React.useState(true);
  const electricalCategories = ['Communication', 'Control', 'Lighting', 'Outlets', 'Power Distribution', 'Raceways', 'Schematic Switchboard Met...', 'Schematic Switches', 'Schematics', 'Site Work', 'Surge', 'Switches & Sensors'];
  const factoryCategories = ['Machines', 'Sensors', 'Robotics'];

  return (
    <div className="p-2 flex flex-col h-full border-t">
      <h3 className="text-sm font-semibold p-2">Symbol Palette</h3>
      <div className="relative mb-2">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Filter symbols..." className="pl-8 h-8" />
      </div>
      
      <ScrollArea className="flex-1">
        <div>
          {/* Factory Categories */}
          {categories.filter(c => factoryCategories.includes(c.name)).map(cat => (
             <div key={cat.name} 
                className={`flex items-center gap-2 p-1 pl-2 rounded-md hover:bg-muted cursor-pointer ${selectedCategory?.name === cat.name ? 'bg-accent/10 text-accent-foreground' : ''}`} 
                onClick={() => setSelectedCategory(cat)}>
                <Folder className="h-5 w-5 text-yellow-500 fill-yellow-500/20"/>
                <span className="text-sm font-medium">{cat.name}</span>
            </div>
          ))}

          {/* Electrical Category */}
          <div className="flex items-center gap-1 p-1 rounded-md hover:bg-muted cursor-pointer" onClick={() => setIsElectricalOpen(!isElectricalOpen)}>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              {isElectricalOpen ? <ChevronDown className="h-4 w-4"/> : <ChevronRight className="h-4 w-4"/>}
            </Button>
            <Folder className="h-5 w-5 text-yellow-500 fill-yellow-500/20"/>
            <span className="text-sm font-medium">Basic Electrical</span>
          </div>
          {isElectricalOpen && (
            <div className="pl-4">
              {categories.filter(c => electricalCategories.includes(c.name)).map(subCat => (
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
