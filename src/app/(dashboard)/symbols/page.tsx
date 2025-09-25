
'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { symbolCategories, symbols, type Symbol } from '@/lib/symbols-data';
import { HelpCircle, X, Folder, ChevronDown, ChevronRight, PlusCircle } from 'lucide-react';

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

const homeAutomationSymbols = [
    { name: 'Antenna ...', imageUrl: 'https://picsum.photos/seed/ha-antenna1/100/100'},
    { name: 'Antenna ...', imageUrl: 'https://picsum.photos/seed/ha-antenna2/100/100'},
    { name: 'Digital S...', imageUrl: 'https://picsum.photos/seed/ha-digis/100/100'},
    { name: 'Chime', imageUrl: 'https://picsum.photos/seed/ha-chime/100/100'},
    { name: 'Doorbell', imageUrl: 'https://picsum.photos/seed/ha-doorbell/100/100'},
    { name: 'Intercom', imageUrl: 'https://picsum.photos/seed/ha-intercom/100/100'},
    { name: 'Phone O...', imageUrl: 'https://picsum.photos/seed/ha-phoneo/100/100'},
    { name: 'Floor Ph...', imageUrl: 'https://picsum.photos/seed/ha-floorph/100/100'},
    { name: 'Door Pho...', imageUrl: 'https://picsum.photos/seed/ha-doorphone/100/100'},
    { name: 'Wall Pho...', imageUrl: 'https://picsum.photos/seed/ha-wallpho/100/100'},
    { name: 'Fax Outlet', imageUrl: 'https://picsum.photos/seed/ha-fax/100/100'},
    { name: 'Weather...', imageUrl: 'https://picsum.photos/seed/ha-weather/100/100'},
    { name: 'Phone Fe...', imageUrl: 'https://picsum.photos/seed/ha-phonefe/100/100'},
    { name: 'TV Outlet', imageUrl: 'https://picsum.photos/seed/ha-tv/100/100'},
    { name: 'Floor TV ...', imageUrl: 'https://picsum.photos/seed/ha-floortv/100/100'},
    { name: 'TV (2) & ...', imageUrl: 'https://picsum.photos/seed/ha-tv2/100/100'},
]

export default function SymbolLibrariesPage() {
  const [isEngineeringOpen, setIsEngineeringOpen] = useState(true);
  const [activeSubCategory, setActiveSubCategory] = useState('Home Automation');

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
                        <div className="pl-6">
                            {engineeringCategories.map(category => (
                                <div key={category.name} className={`flex items-center gap-2 p-1 rounded-md hover:bg-muted cursor-pointer ${activeSubCategory === category.name ? 'bg-muted' : ''}`} onClick={() => setActiveSubCategory(category.name)}>
                                    <Folder className="h-5 w-5 text-yellow-500 fill-yellow-500/20" />
                                    <span className="text-sm">{category.name}</span>
                                </div>
                            ))}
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
                <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                    {homeAutomationSymbols.map((symbol) => (
                    <Card key={symbol.name} className="cursor-pointer hover:border-primary flex flex-col items-center justify-center p-2">
                        <Image
                            src={symbol.imageUrl}
                            alt={symbol.name}
                            width={60}
                            height={60}
                            className="object-contain aspect-square"
                        />
                        <p className="text-xs text-center mt-1">{symbol.name}</p>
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
