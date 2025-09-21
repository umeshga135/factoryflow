
'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Save,
  MoreVertical,
  PlusCircle,
  CalendarIcon,
  Heading1,
} from 'lucide-react';
import { AddSectionDialog } from '@/components/reports/add-section-dialog';

type Section = {
  type: 'header';
  text: string;
}

function ReportBuilderContent() {
  const searchParams = useSearchParams();
  const reportName = searchParams.get('name') || 'New Report';
  const [isAddSectionOpen, setIsAddSectionOpen] = useState(false);
  const [sections, setSections] = useState<Section[]>([]);

  const handleAddSection = (section: any) => {
    // A more robust implementation would handle different section types
    if (section.type === 'header') {
        setSections(prev => [...prev, { type: 'header', text: section.text}]);
    }
    setIsAddSectionOpen(false);
  }

  return (
    <div className="flex flex-col h-full">
      <AddSectionDialog isOpen={isAddSectionOpen} setIsOpen={setIsAddSectionOpen} onAddSection={handleAddSection} />
      <div className="flex items-center justify-between p-4 border-b bg-background">
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-xl font-bold p-2">
                {reportName}
                <ChevronDown className="h-5 w-5 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Switch Report</DropdownMenuItem>
              <DropdownMenuItem>Manage Reports</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Pencil className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Save className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="absolute top-4 right-4">
            <Button size="icon" className="rounded-full h-12 w-12 bg-cyan-500 hover:bg-cyan-600" onClick={() => setIsAddSectionOpen(true)}>
                <PlusCircle className="h-6 w-6"/>
            </Button>
        </div>
      </div>
      <div className="flex items-center gap-4 p-4 border-b bg-muted/40">
        <Button variant="ghost" size="icon">
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon">
          <ChevronRight className="h-5 w-5" />
        </Button>
        <Button variant="outline" className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4" />
          Today
        </Button>
        <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted-foreground">Aggregation</label>
            <Select defaultValue="average">
                <SelectTrigger className="w-[150px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="average">Average</SelectItem>
                    <SelectItem value="sum">Sum</SelectItem>
                    <SelectItem value="min">Minimum</SelectItem>
                    <SelectItem value="max">Maximum</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted-foreground">Sample Period</label>
            <Select defaultValue="1m">
                <SelectTrigger className="w-[150px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="1m">1 minute</SelectItem>
                    <SelectItem value="5m">5 minutes</SelectItem>
                    <SelectItem value="15m">15 minutes</SelectItem>
                    <SelectItem value="1h">1 hour</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>
      <div className="flex-1 bg-gray-50 p-8">
        {sections.length === 0 ? (
            <div className="flex items-center justify-center h-full">
                <Button variant="outline" className="text-muted-foreground border-dashed" onClick={() => setIsAddSectionOpen(true)}>
                    <PlusCircle className="mr-2"/>
                    Add Section
                </Button>
            </div>
        ) : (
            <div className="space-y-4">
                {sections.map((section, index) => (
                    <div key={index} className="p-4 bg-white border rounded-lg shadow-sm">
                        {section.type === 'header' && (
                            <div className="flex items-center gap-2">
                                <Heading1 className="h-5 w-5 text-muted-foreground"/>
                                <h2 className="text-2xl font-bold">{section.text}</h2>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
}

export default function ReportBuilderPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ReportBuilderContent />
        </Suspense>
    )
}
