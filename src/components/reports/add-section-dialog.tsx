
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Heading1, Type, AreaChart, PieChart, Table, ArrowLeft, AlignLeft, AlignCenter, AlignRight, Minus, Plus, Hash, Thermometer, Gauge, CircleDot, MinusSquare, Battery, GaugeCircle, BarChart, BarChart2, BarChart3, ScatterChart, LineChart } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

interface AddSectionDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddSection: (section: any) => void;
}

const sections = [
    { name: 'Header', icon: Heading1 },
    { name: 'Body', icon: Type },
    { name: 'Line chart', icon: AreaChart },
    { name: 'Widget snapshot', icon: PieChart },
    { name: 'Table', icon: Table },
];

const metrics = [
    { name: 'Metric', icon: Hash },
    { name: 'Thermometer', icon: Thermometer },
    { name: 'Gauge', icon: Gauge },
    { name: 'Indicator', icon: CircleDot },
    { name: 'Tank', icon: MinusSquare },
    { name: 'Battery', icon: Battery },
    { name: 'Ring gauge', icon: GaugeCircle },
]

const charts = [
    { name: 'Line chart', icon: AreaChart },
    { name: 'Bar chart', icon: BarChart3 },
    { name: 'Rose chart', icon: PieChart },
    { name: 'Histogram', icon: BarChart2 },
    { name: 'Pie chart', icon: PieChart },
    { name: 'Scatter', icon: ScatterChart },
    { name: 'Time series', icon: LineChart },
]

function AddHeaderSection({ onBack, onSave }: { onBack: () => void, onSave: (data: any) => void }) {
    const [text, setText] = useState('New Header');

    const handleSave = () => {
        onSave({ type: 'header', text });
    };

    return (
        <div className="bg-white">
            <DialogHeader className="p-6 pb-4" style={{backgroundColor: '#00bcd4'}}>
                <div className="flex items-center text-white">
                    <Button variant="ghost" size="icon" className="hover:bg-cyan-600" onClick={onBack}>
                        <ArrowLeft />
                    </Button>
                    <div className="flex-1 text-center">
                        <p className="text-sm">Header</p>
                        <DialogTitle className="text-2xl font-normal text-white">Report section</DialogTitle>
                    </div>
                    <div className="w-10"></div>
                </div>
            </DialogHeader>
            <div className="p-6 space-y-6">
                <div className="grid grid-cols-3 items-center gap-4">
                    <Label className="text-right">Text</Label>
                    <Input className="col-span-2" value={text} onChange={e => setText(e.target.value)} />
                </div>
                <div className="grid grid-cols-3 items-center gap-4">
                    <Label className="text-right">Font</Label>
                    <div className="col-span-2 flex items-center gap-2">
                        <Select defaultValue="arial">
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="arial">Arial</SelectItem>
                                <SelectItem value="helvetica">Helvetica</SelectItem>
                                <SelectItem value="times">Times New Roman</SelectItem>
                            </SelectContent>
                        </Select>
                        <div className="flex items-center border rounded-md">
                            <Button variant="ghost" size="icon" className="h-9 w-9 border-r rounded-r-none"><Minus className="h-4 w-4"/></Button>
                            <Input type="text" defaultValue="28 px" className="w-16 text-center border-none focus-visible:ring-0 h-9" />
                            <Button variant="ghost" size="icon" className="h-9 w-9 border-l rounded-l-none"><Plus className="h-4 w-4"/></Button>
                        </div>
                        <div className="flex items-center border rounded-md">
                            <Button variant="ghost" size="icon" className="h-9 w-9"><AlignLeft className="h-5 w-5"/></Button>
                            <Button variant="ghost" size="icon" className="h-9 w-9 bg-accent"><AlignCenter className="h-5 w-5"/></Button>
                            <Button variant="ghost" size="icon" className="h-9 w-9"><AlignRight className="h-5 w-5"/></Button>
                        </div>
                    </div>
                </div>
                 <div className="grid grid-cols-3 items-center gap-4">
                    <Label className="text-right">Color</Label>
                    <div className="col-span-2 flex items-center gap-2">
                        <div className="flex items-center border rounded-md p-1">
                            <div className="w-6 h-6 rounded-sm" style={{backgroundColor: '#00bcd4'}}></div>
                            <Input defaultValue="#00bcd4ff" className="border-none focus-visible:ring-0 h-8 w-24"/>
                        </div>
                        <div className="flex items-center border rounded-md">
                            <Button variant="ghost" size="icon" className="h-9 w-9 border-r rounded-r-none"><Minus className="h-4 w-4"/></Button>
                            <Input type="text" defaultValue="100 %" className="w-16 text-center border-none focus-visible:ring-0 h-9" />
                            <Button variant="ghost" size="icon" className="h-9 w-9 border-l rounded-l-none"><Plus className="h-4 w-4"/></Button>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-3 items-center gap-4">
                    <Label className="text-right">Render in a new page</Label>
                    <div className="col-span-2">
                        <Switch />
                    </div>
                </div>
            </div>
             <DialogFooter className="bg-muted px-6 py-4 mt-16">
              <Button type="button" variant="ghost" onClick={onBack}>CANCEL</Button>
              <Button type="button" className="bg-cyan-500 hover:bg-cyan-600" onClick={handleSave}>SAVE</Button>
            </DialogFooter>
        </div>
    );
}

function SectionItem({ icon: Icon, name, onClick }: { icon: React.ElementType, name: string, onClick: () => void }) {
    return (
        <div className="flex flex-col items-center gap-2 cursor-pointer hover:bg-muted p-4 rounded-lg" onClick={onClick}>
            <div className="bg-cyan-500 text-white rounded-md w-16 h-16 flex items-center justify-center">
                <Icon className="h-8 w-8"/>
            </div>
            <p className="text-sm font-medium">{name}</p>
        </div>
    )
}

export function AddSectionDialog({ isOpen, setIsOpen, onAddSection }: AddSectionDialogProps) {
  const [currentView, setCurrentView] = useState('main');

  const handleSectionClick = (sectionName: string) => {
    if (sectionName === 'Header') {
      setCurrentView('header');
    }
  };
  
  const handleClose = (open: boolean) => {
      setIsOpen(open);
      if (!open) {
          setTimeout(() => setCurrentView('main'), 300);
      }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-xl p-0 transition-colors duration-300" style={{backgroundColor: currentView === 'main' ? '#00bcd4' : 'transparent'}}>
        {currentView === 'main' && (
          <>
            <DialogHeader className="p-6 pb-0">
              <DialogTitle className="text-2xl text-center font-normal text-white">New Dashboard</DialogTitle>
              <p className="text-3xl text-center font-light text-white pt-2">Add new widget</p>
            </DialogHeader>
            <div className="bg-white">
                <Tabs defaultValue="widgets" className="pt-4">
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
                               <SectionItem key={section.name} icon={section.icon} name={section.name} onClick={() => handleSectionClick(section.name)} />
                           ))}
                        </div>
                    </TabsContent>
                    <TabsContent value="widgets" className="p-6">
                         <div className="relative mb-6">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="Search" className="pl-10" />
                        </div>
                        <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                            <AccordionItem value="item-1">
                                <AccordionTrigger>Metrics</AccordionTrigger>
                                <AccordionContent>
                                    <div className="grid grid-cols-6 gap-4">
                                        {metrics.map(widget => (
                                            <SectionItem key={widget.name} icon={widget.icon} name={widget.name} onClick={() => {}} />
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger>Charts</AccordionTrigger>
                                <AccordionContent>
                                    <div className="grid grid-cols-6 gap-4">
                                        {charts.map(widget => (
                                            <SectionItem key={widget.name} icon={widget.icon} name={widget.name} onClick={() => {}} />
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </TabsContent>
                </Tabs>
            </div>
          </>
        )}
        {currentView === 'header' && <AddHeaderSection onBack={() => setCurrentView('main')} onSave={onAddSection} />}
      </DialogContent>
    </Dialog>
  );
}
