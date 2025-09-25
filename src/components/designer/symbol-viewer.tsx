
'use client';

import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import { symbols } from '@/lib/symbols-data';
import type { Symbol } from '@/lib/types';

interface SymbolViewerProps {
  selectedCategory: string | null;
}

export function SymbolViewer({ selectedCategory }: SymbolViewerProps) {
  const filteredSymbols = symbols.filter(symbol => {
    if (!selectedCategory) return true;
    return symbol.category === selectedCategory;
  });

  const handleDragStart = (e: React.DragEvent, symbol: Symbol) => {
    e.dataTransfer.setData('symbolType', symbol.name);
  };

  return (
    <div className="flex flex-col h-full">
      <h3 className="text-sm font-semibold p-4">Symbols</h3>
      <ScrollArea className="flex-1">
        <div className="grid grid-cols-2 gap-2 p-2">
          {filteredSymbols.map((symbol) => (
            <Card 
                key={symbol.id} 
                className="group relative cursor-grab hover:border-primary flex flex-col items-center justify-center p-2 text-center aspect-square"
                draggable
                onDragStart={(e) => handleDragStart(e, symbol)}
            >
              <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Star className="h-4 w-4"/>
              </Button>
              <Image
                  src={symbol.imageUrl}
                  alt={symbol.name}
                  width={40}
                  height={40}
                  className="object-contain pointer-events-none"
              />
              <p className="text-xs mt-2 pointer-events-none">{symbol.name}</p>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
