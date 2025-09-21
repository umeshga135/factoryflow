
'use client';

import { useState } from 'react';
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
} from 'lucide-react';
import { machines } from '@/lib/data';
import type { Machine } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface Device extends Machine {
    createdAt: Date;
    apiLabel: string;
}

export default function DevicesPage() {
  const [devices, setDevices] = useState<Device[]>(
    machines.map((m, i) => ({
      ...m,
      createdAt: new Date(2025, 8, 21, i === 0 ? 18 : 16, i === 0 ? 0 : 50, i === 0 ? 11 : 39),
      apiLabel: m.name.toLowerCase().replace(/\s/g, '-').slice(0, 4)
    }))
  );
  
  const [search, setSearch] = useState('');

  const filteredDevices = devices.filter(device => 
    device.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{filteredDevices.length} Devices</h1>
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
            {filteredDevices.map((device) => (
              <TableRow key={device.id}>
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell className="font-medium flex items-center gap-2">
                    <div className="bg-cyan-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
                        <HardDrive className="h-4 w-4"/>
                    </div>
                    {device.name}
                </TableCell>
                <TableCell>
                    <Badge variant="secondary" className="rounded-full mr-2">•</Badge>
                    {device.apiLabel}
                </TableCell>
                <TableCell>No last activity</TableCell>
                <TableCell>{format(device.createdAt, 'yyyy-MM-dd HH:mm:ss')}</TableCell>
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

