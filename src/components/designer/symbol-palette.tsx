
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
import { Search, ListFilter } from 'lucide-react';
import { symbolCategories } from '@/lib/symbols-data';

interface SymbolPaletteProps {
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
}

export function SymbolPalette({ selectedCategory, setSelectedCategory }: SymbolPaletteProps) {
  return (
    <div className="p-2 flex flex-col h-full border-t">
      <h3 className="text-sm font-semibold p-2">Symbol Palette</h3>
      <div className="relative mb-2">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Filter symbols..." className="pl-8 h-8" />
      </div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold pl-2">Categories</h3>
        <Button variant="link" size="sm">
          <ListFilter className="h-4 w-4 mr-1" />
          Filter
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <Accordion type="single" collapsible defaultValue="enhanced">
          <AccordionItem value="enhanced">
            <AccordionTrigger className="text-sm font-medium">Enhanced Symbols</AccordionTrigger>
            <AccordionContent>
              <ul>
                {symbolCategories
                  .filter((c) => c.type === 'Enhanced')
                  .map((cat) => (
                    <li key={cat.name}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start font-normal text-sm h-8 ${
                          selectedCategory === cat.name ? 'bg-accent/10 text-accent-foreground' : ''
                        }`}
                        onClick={() => setSelectedCategory(cat.name)}
                      >
                        {cat.name}
                      </Button>
                    </li>
                  ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollArea>
    </div>
  );
}
