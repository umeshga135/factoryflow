
'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, ChevronLeft, ChevronRight, HardDrive } from 'lucide-react';
import { machines } from '@/lib/data';
import type { Sensor } from '@/lib/types';
import { format } from 'date-fns';

interface SelectVariableDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSelect: (sensor: Sensor) => void;
}

export function SelectVariableDialog({ isOpen, setIsOpen, onSelect }: SelectVariableDialogProps) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Sensor | null>(null);

  const allSensors = useMemo(() => {
    return machines.flatMap(m => m.sensors.map(s => ({
        ...s,
        machineName: m.name,
        createdAt: new Date(2025, 8, 21, 16, 50, 39) // Mock data as per image
    })))
  }, []);

  const filteredSensors = useMemo(() => {
    return allSensors.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.machineName.toLowerCase().includes(search.toLowerCase()));
  }, [allSensors, search]);

  const handleSelect = () => {
    if (selected) {
      onSelect(selected);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl p-0">
        <DialogHeader className="p-6 pb-4" style={{backgroundColor: '#00bcd4'}}>
          <DialogTitle className="text-xl font-normal text-white">Thermometer widget</DialogTitle>
           <p className="text-3xl font-light text-white pb-2">Select Variables</p>
        </DialogHeader>
        <div className="p-6 bg-white">
            <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search" 
                    className="pl-10" 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]"></TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Last activity</TableHead>
                            <TableHead>Created at</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredSensors.map(sensor => (
                            <TableRow 
                                key={sensor.id} 
                                onClick={() => setSelected(sensor)}
                                className={`cursor-pointer ${selected?.id === sensor.id ? 'bg-muted' : ''}`}
                            >
                                <TableCell>
                                    <div className="bg-cyan-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
                                        <HardDrive className="h-4 w-4"/>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <p className="font-medium">{sensor.name}</p>
                                    <p className="text-xs text-muted-foreground">{sensor.machineName}</p>
                                </TableCell>
                                <TableCell>No last activity</TableCell>
                                <TableCell>{format(sensor.createdAt, 'yyyy-MM-dd HH:mm:ss')}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
        <DialogFooter className="bg-muted px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronLeft /></Button>
                <span>Page 1 of 1</span>
                <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronRight /></Button>
            </div>
            <p className="text-sm">{selected ? '1' : '0'} variables selected</p>
            <div className="flex items-center gap-2">
              <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>CANCEL</Button>
              <Button type="button" className="bg-cyan-500 hover:bg-cyan-600" onClick={handleSelect} disabled={!selected}>SELECT</Button>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

    