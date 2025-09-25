
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { HelpCircle, X, Folder, ChevronDown, ChevronRight, PlusCircle } from 'lucide-react';
import { basicElectricalCategories, type Symbol } from '@/lib/basic-electrical-symbols';

const engineeringCategories = [
    { name: 'Basic Electrical' },
    { name: 'Fire Safety & Equipment' },
    { name: 'Fluid Power' },
    { name: 'Home Automation' },
    { name: 'HVAC' },
    { name: 'IEEE' },
    { name: 'Industrial Automation' },
    { name: 'Industrial Electrical' },
    { name: 'Logic Gates' },
    { name: 'Marine Engineering' },
    { name: 'NECA' },
    { name: 'Oil & Gas' },
    { name: 'Piping & Instrumentation' },
    { name: 'Process Flow' },
    { name: 'Propane' },
];

export default function SymbolLibrariesPage() {
  const [isEngineeringOpen, setIsEngineeringOpen] = useState(true);
  const [isBasicElectricalOpen, setIsBasicElectricalOpen] = useState(true);
  const [activeCategory, setActiveCategory] = useState('Engineering');
  const [activeSubCategory, setActiveSubCategory] = useState('Control');

  const symbolsToShow = activeCategory === 'Engineering' && activeSubCategory
    ? basicElectricalCategories.find(cat => cat.name === activeSubCategory)?.symbols || []
    : [];

  const handleCategoryClick = (categoryName: string) => {
    setActiveCategory(categoryName);
    // Reset subcategory when a main category is clicked
    if (categoryName !== 'Engineering') {
      setActiveSubCategory('');
    } else {
      // Default to 'Control' if 'Engineering' is selected
      setActiveSubCategory('Control');
    }
  };
  
  const handleSubCategoryClick = (subCategoryName: string) => {
      setActiveCategory('Engineering');
      setActiveSubCategory(subCategoryName);
  }

  return (
    <div className="flex flex-col h-full bg-background rounded-lg border">
      <header className="flex items-center justify-between p-4 border-b">
        <h1 className="text-xl font-semibold">Symbol Libraries</h1>
        <div className="flex items-center gap-4">
          <Button variant="link" size="sm" className="text-muted-foreground">
            <HelpCircle className="h-4 w-4 mr-1"/>
            Help
          </Button>
          <Button variant="ghost" size="icon">
            <X className="h-5 w-5"/>
          </Button>
        </div>
      </header>
      
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 border-r p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold">Libraries</h2>
            <Button variant="link" size="sm"><PlusCircle className="h-4 w-4 mr-1"/>Add New</Button>
          </div>
          <ScrollArea className="h-[calc(100%-40px)]">
            <div>
              <div className="flex items-center gap-1 p-1 rounded-md hover:bg-muted cursor-pointer" onClick={() => setIsEngineeringOpen(!isEngineeringOpen)}>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  {isEngineeringOpen ? <ChevronDown className="h-4 w-4"/> : <ChevronRight className="h-4 w-4"/>}
                </Button>
                <Folder className="h-5 w-5 text-yellow-500 fill-yellow-500/20"/>
                <span className="text-sm font-medium">Engineering</span>
              </div>
              {isEngineeringOpen && (
                <div className="pl-4">
                  {engineeringCategories.map(category => {
                    if (category.name === 'Basic Electrical') {
                      return (
                        <div key={category.name}>
                          <div className="flex items-center gap-1 p-1 rounded-md hover:bg-muted cursor-pointer" onClick={() => setIsBasicElectricalOpen(!isBasicElectricalOpen)}>
                             <Button variant="ghost" size="icon" className="h-6 w-6">
                                {isBasicElectricalOpen ? <ChevronDown className="h-4 w-4"/> : <ChevronRight className="h-4 w-4"/>}
                            </Button>
                            <Folder className="h-5 w-5 text-yellow-500 fill-yellow-500/20"/>
                            <span className="text-sm">{category.name}</span>
                          </div>
                          {isBasicElectricalOpen && (
                            <div className="pl-6">
                              {basicElectricalCategories.map(subCat => (
                                <div key={subCat.name} className={`flex items-center gap-2 p-1 rounded-md hover:bg-muted cursor-pointer ${activeSubCategory === subCat.name ? 'bg-yellow-200' : ''}`} onClick={() => handleSubCategoryClick(subCat.name)}>
                                  <span className="text-sm ml-2">{subCat.name}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    }
                    return (
                        <div key={category.name} className={`flex items-center gap-2 p-1 rounded-md hover:bg-muted cursor-pointer ${activeCategory === category.name ? 'bg-muted' : ''}`} onClick={() => handleCategoryClick(category.name)}>
                            <Folder className="h-5 w-5 text-yellow-500 fill-yellow-500/20 ml-7" />
                            <span className="text-sm">{category.name}</span>
                        </div>
                    )
                  })}
                </div>
              )}
            </div>
          </ScrollArea>
        </aside>
        
        <main className="flex-1 flex flex-col p-4">
          <div className="flex justify-end items-center mb-4">
            <div className="flex items-center space-x-2">
              <Switch id="horizontal-labels" />
              <Label htmlFor="horizontal-labels">Horizontal symbol labels</Label>
            </div>
          </div>
          <ScrollArea className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {symbolsToShow.map((symbol) => (
                <Card key={symbol.name} className="cursor-pointer hover:border-primary flex flex-col items-center justify-center p-2">
                  <div className="flex items-center gap-4">
                    <Image
                        src={symbol.imageUrl}
                        alt={symbol.name}
                        width={40}
                        height={40}
                        className="object-contain aspect-square"
                    />
                    <p className="text-sm text-left flex-1">{symbol.name}</p>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </main>
      </div>

      <footer className="flex justify-end items-center p-4 border-t bg-muted/50 gap-2">
        <Button variant="outline">Add Library</Button>
        <Button>OK</Button>
        <Button variant="secondary">Close</Button>
      </footer>
    </div>
  );
}
