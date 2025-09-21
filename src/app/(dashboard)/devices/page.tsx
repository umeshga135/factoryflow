
'use client';

import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Search,
  Filter,
  Trash2,
  Users,
  HardDrive,
  LayoutGrid,
  PlusCircle,
} from 'lucide-react';
import { machines } from '@/lib/data';
import type { Sensor } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { AddDeviceDialog } from '@/components/devices/add-device-dialog';

interface DeviceSensor extends Sensor {
    machineName: string;
    createdAt: Date;
    apiLabel: string;
}

export default function DevicesPage() {
  const allSensors = useMemo(() => {
    return machines.flatMap((m, machineIndex) => m.sensors.map((s, sensorIndex) => ({
        ...s,
        machineName: m.name,
        createdAt: new Date(2025, 8, 21, 16 + machineIndex, 50 + sensorIndex, 39 + machineIndex + sensorIndex), // mock date
        apiLabel: `${m.name.toLowerCase().replace(/\s/g, '-').slice(0, 4)}-${s.name.toLowerCase().replace(/\s/g, '')}`
    } as DeviceSensor)))
  }, []);

  const [sensors, setSensors] = useState<DeviceSensor[]>(allSensors);
  const [search, setSearch] = useState('');
  const [isAddDeviceOpen, setIsAddDeviceOpen] = useState(false);

  const filteredSensors = sensors.filter(sensor => 
    sensor.name.toLowerCase().includes(search.toLowerCase()) ||
    sensor.machineName.toLowerCase().includes(search.toLowerCase()) ||
    sensor.apiLabel.toLowerCase().includes(search.toLowerCase())
  );
  
  const handleAddDevice = (device: any) => {
    // For now, we just log it. In a real app this would update state.
    console.log('Adding device:', device);
  };

  return (
    <div className="space-y-4">
      <AddDeviceDialog isOpen={isAddDeviceOpen} setIsOpen={setIsAddDeviceOpen} onAddDevice={handleAddDevice} />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{filteredSensors.length} Devices</h1>
        <Button onClick={() => setIsAddDeviceOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Device
        </Button>
      </div>

      <div className="border rounded-lg">
        <div className="p-4 flex items-center justify-between border-b">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search" 
                className="pl-8" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
                <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <Checkbox />
              </TableHead>
              <TableHead>Name</TableHead>
              <TableHead>API label</TableHead>
              <TableHead>Last activity</TableHead>
              <TableHead>Created at</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredSensors.map((sensor) => (
              <TableRow key={sensor.id}>
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell className="font-medium flex items-center gap-2">
                    <div className="bg-cyan-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
                        <HardDrive className="h-4 w-4"/>
                    </div>
                    <div>
                        <p>{sensor.name}</p>
                        <p className="text-xs text-muted-foreground">{sensor.machineName}</p>
                    </div>
                </TableCell>
                <TableCell>
                    <Badge variant="secondary" className="font-mono">
                        {sensor.apiLabel}
                    </Badge>
                </TableCell>
                <TableCell>No last activity</TableCell>
                <TableCell>{format(sensor.createdAt, 'yyyy-MM-dd HH:mm:ss')}</TableCell>
                <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
