'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { machines } from '@/lib/data';
import type { Machine } from '@/lib/types';
import { MachineDetailDialog } from './machine-detail-dialog';

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'outline';
} = {
  Running: 'default',
  Idle: 'secondary',
  Maintenance: 'outline',
  Error: 'destructive',
};

export default function MachineOverviewTable() {
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);

  const handleRowClick = (machine: Machine) => {
    setSelectedMachine(machine);
  };

  const handleDialogClose = () => {
    setSelectedMachine(null);
  };

  return (
    <>
      <div className="max-h-[300px] overflow-y-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Machine</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">OEE</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {machines.map((machine) => (
              <TableRow
                key={machine.id}
                onClick={() => handleRowClick(machine)}
                className="cursor-pointer"
              >
                <TableCell>
                  <span className="font-medium hover:underline">
                    {machine.name}
                  </span>
                </TableCell>
                <TableCell>{machine.type}</TableCell>
                <TableCell>
                  <Badge variant={statusVariants[machine.status] || 'secondary'}>
                    {machine.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  {(machine.oee.overall * 100).toFixed(1)}%
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {selectedMachine && (
        <MachineDetailDialog
          machine={selectedMachine}
          open={!!selectedMachine}
          onOpenChange={handleDialogClose}
        />
      )}
    </>
  );
}
