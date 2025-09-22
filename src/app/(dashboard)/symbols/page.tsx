
'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { symbolCategories, symbols, type Symbol } from '@/lib/symbols-data';
import { Search, Copy, Pencil, Edit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function SymbolFactoryPage() {
  const [activeCategory, setActiveCategory] = useState('3-D Pushbuttons Etc');
  const [viewMode, setViewMode] = useState<'small' | 'large'>('large');
  const [symbolType, setSymbolType] = useState<'Basic' | 'Enhanced'>('Enhanced');
  const [selectedSymbol, setSelectedSymbol] = useState<Symbol>(symbols[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const filteredCategories = symbolCategories.filter(c => c.type === symbolType);
  const filteredSymbols = symbols.filter(s => 
    s.category === activeCategory && 
    s.type === symbolType &&
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleCopy = () => {
    toast({ title: 'Symbol Copied', description: `${selectedSymbol.name} copied to clipboard.` });
  };
  
  const handleEdit = () => {
    toast({ title: 'Edit Symbol', description: 'Edit functionality coming soon.' });
  }
  
  const handleChangeName = () => {
     toast({ title: 'Change Name', description: 'Name change functionality coming soon.' });
  }

  return (
    <div className="flex h-[calc(100vh-theme(spacing.16))]">
      <aside className="w-64 border-r flex flex-col">
        <div className="p-4">
          <Card>
            <CardContent className="p-2">
              <Image
                src={selectedSymbol.imageUrl}
                alt={selectedSymbol.name}
                width={220}
                height={220}
                className="rounded-md object-contain aspect-square"
              />
            </CardContent>
          </Card>
           <Select defaultValue={selectedSymbol.id}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {symbols.filter(s => s.category === activeCategory).map(s => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2 mt-2">
                <Button variant="outline" size="sm" onClick={handleCopy}><Copy className="mr-2"/>Copy</Button>
                <Button variant="outline" size="sm" onClick={handleEdit}><Pencil className="mr-2"/>Edit</Button>
                <Button variant="outline" size="sm" onClick={handleChangeName}><Edit className="mr-2"/>Name</Button>
            </div>
        </div>
        <Separator />
        <ScrollArea className="flex-1">
          <nav className="p-4">
            <h3 className="font-semibold text-lg mb-2">Enhanced Symbols</h3>
            <ul>
              {filteredCategories.map((category) => (
                <li key={category.name}>
                  <button
                    onClick={() => setActiveCategory(category.name)}
                    className={`w-full text-left p-2 rounded-md text-sm ${
                      activeCategory === category.name
                        ? 'bg-muted font-semibold'
                        : 'hover:bg-muted/50'
                    }`}
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </ScrollArea>
        <div className="p-4 border-t">
          <RadioGroup defaultValue="Enhanced" onValueChange={(value: 'Basic' | 'Enhanced') => setSymbolType(value)}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Basic" id="basic" />
              <Label htmlFor="basic">Basic</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Enhanced" id="enhanced" />
              <Label htmlFor="enhanced">Enhanced</Label>
            </div>
          </RadioGroup>
        </div>
      </aside>
      <main className="flex-1 flex flex-col">
        <header className="p-4 border-b flex items-center justify-between">
          <h1 className="text-xl font-semibold">Symbol Factory</h1>
          <div className="flex items-center gap-4">
            <div>
              <Button 
                variant={viewMode === 'small' ? 'secondary' : 'ghost'} 
                size="sm" 
                onClick={() => setViewMode('small')}
              >
                small
              </Button>
              <span className="text-muted-foreground mx-1">/</span>
              <Button 
                variant={viewMode === 'large' ? 'secondary' : 'ghost'} 
                size="sm" 
                onClick={() => setViewMode('large')}
              >
                large
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="pl-8 w-48"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </header>
        <ScrollArea className="flex-1">
          <div className={`p-4 grid gap-4 ${viewMode === 'large' ? 'grid-cols-4 md:grid-cols-6 lg:grid-cols-8' : 'grid-cols-8 md:grid-cols-10 lg:grid-cols-12'}`}>
            {filteredSymbols.map((symbol) => (
              <Card
                key={symbol.id}
                onClick={() => setSelectedSymbol(symbol)}
                className={`cursor-pointer hover:border-primary ${selectedSymbol.id === symbol.id ? 'border-primary' : ''}`}
              >
                <CardContent className="p-2 flex items-center justify-center">
                  <Image
                    src={symbol.imageUrl}
                    alt={symbol.name}
                    width={viewMode === 'large' ? 80 : 50}
                    height={viewMode === 'large' ? 80 : 50}
                    className="object-contain aspect-square"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </main>
    </div>
  );
}
