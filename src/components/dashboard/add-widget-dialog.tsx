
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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Search, Hash, Thermometer, Gauge, CircleDot, MinusSquare, Battery, GaugeCircle, AreaChart, BarChart3, PieChart, BarChart2, ScatterChart, LineChart } from 'lucide-react';
import { WidgetSettingsDialog } from './widget-settings-dialog';

interface AddWidgetDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onAddWidget: (widget: any) => void;
}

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

function WidgetItem({ icon: Icon, name, onClick }: { icon: React.ElementType, name: string, onClick: () => void }) {
    return (
        <div className="flex flex-col items-center gap-2 cursor-pointer hover:bg-muted p-4 rounded-lg" onClick={onClick}>
            <div className="bg-primary text-white rounded-md w-16 h-16 flex items-center justify-center">
                <Icon className="h-8 w-8"/>
            </div>
            <p className="text-sm font-medium">{name}</p>
        </div>
    )
}

export function AddWidgetDialog({ isOpen, setIsOpen, onAddWidget }: AddWidgetDialogProps) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedWidget, setSelectedWidget] = useState<any>(null);

  const handleWidgetClick = (widget: { name: string, icon: React.ElementType }) => {
    setSelectedWidget(widget);
    setIsSettingsOpen(true);
    setIsOpen(false);
  };

  const handleSaveWidget = (settings: any) => {
    onAddWidget({ ...selectedWidget, ...settings });
    setIsSettingsOpen(false);
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-xl p-0">
          <DialogHeader className="p-6">
            <DialogTitle className="text-2xl text-center font-semibold">Add Widget</DialogTitle>
          </DialogHeader>
          <div className="px-6 pb-6">
              <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input placeholder="Search widgets" className="pl-10" />
              </div>
              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                  <AccordionItem value="item-1">
                      <AccordionTrigger>Metrics</AccordionTrigger>
                      <AccordionContent>
                          <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                              {metrics.map(widget => (
                                  <WidgetItem key={widget.name} icon={widget.icon} name={widget.name} onClick={() => handleWidgetClick(widget)} />
                              ))}
                          </div>
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                      <AccordionTrigger>Charts</AccordionTrigger>
                      <AccordionContent>
                          <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                              {charts.map(widget => (
                                  <WidgetItem key={widget.name} icon={widget.icon} name={widget.name} onClick={() => handleWidgetClick(widget)} />
                              ))}
                          </div>
                      </AccordionContent>
                  </AccordionItem>
              </Accordion>
          </div>
        </DialogContent>
      </Dialog>
      {selectedWidget && (
        <WidgetSettingsDialog
          isOpen={isSettingsOpen}
          setIsOpen={setIsSettingsOpen}
          widget={selectedWidget}
          onSave={handleSaveWidget}
        />
      )}
    </>
  );
}

    