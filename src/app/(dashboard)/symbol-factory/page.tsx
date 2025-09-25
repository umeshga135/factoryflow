
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Search, ListFilter, Star } from 'lucide-react';
import { symbols, symbolCategories, type Symbol, type SymbolCategory } from '@/lib/symbols-data';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';

export default function SymbolFactoryPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const filteredSymbols = symbols.filter(symbol => {
    const searchMatch = symbol.name.toLowerCase().includes(search.toLowerCase());
    const categoryMatch = selectedCategory ? symbol.category === selectedCategory : true;
    // favorites logic to be added
    return searchMatch && categoryMatch;
  });

  return (
    <div className="flex h-full bg-background rounded-lg border">
      <aside className="w-72 border-r p-4 flex flex-col">
        <h2 className="text-xl font-semibold mb-4">Symbol Factory</h2>
        <div className="relative mb-4">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search symbols..." 
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold">Categories</h3>
            <Button variant="link" size="sm"><ListFilter className="h-4 w-4 mr-1"/>Filter</Button>
        </div>
        <ScrollArea className="flex-1">
          <Accordion type="single" collapsible defaultValue="enhanced">
            <AccordionItem value="enhanced">
              <AccordionTrigger>Enhanced Symbols</AccordionTrigger>
              <AccordionContent>
                <ul>
                  {symbolCategories.filter(c => c.type === 'Enhanced').map(cat => (
                    <li key={cat.name}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start font-normal ${selectedCategory === cat.name ? 'bg-accent/10 text-accent-foreground' : ''}`}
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
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center space-x-2">
            <Checkbox id="favorites-only" checked={favoritesOnly} onCheckedChange={(checked) => setFavoritesOnly(!!checked)} />
            <label htmlFor="favorites-only" className="text-sm font-medium">Show Favorites Only</label>
          </div>
           <Button className="w-full mt-4" onClick={() => setSelectedCategory(null)}>View All</Button>
        </div>
      </aside>
      
      <main className="flex-1 flex flex-col p-4">
        <Card>
          <CardHeader>
            <CardTitle>{selectedCategory || 'All Symbols'}</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[calc(100vh-200px)]">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filteredSymbols.map((symbol) => (
                  <Card key={symbol.id} className="group relative cursor-grab hover:border-primary flex flex-col items-center justify-center p-2 text-center aspect-square">
                    <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Star className="h-4 w-4"/>
                    </Button>
                    <Image
                        src={symbol.imageUrl}
                        alt={symbol.name}
                        width={60}
                        height={60}
                        className="object-contain"
                    />
                    <p className="text-xs mt-2">{symbol.name}</p>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
