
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
import type { Machine } from '@/lib/types';
import { MachineDetailDialog } from './machine-detail-dialog';
import { Loader2, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuItem } from '../ui/dropdown-menu';
import { Button } from '../ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'outline';
} = {
  Running: 'default',
  Idle: 'secondary',
  Maintenance: 'outline',
  Error: 'destructive',
};

interface MachineOverviewTableProps {
  machines: Machine[];
  loading?: boolean;
  onEdit: (machine: Machine) => void;
  onDelete: (machineId: string) => void;
}

export default function MachineOverviewTable({ machines, loading, onEdit, onDelete }: MachineOverviewTableProps) {
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);

  const handleRowClick = (machine: Machine) => {
    setSelectedMachine(machine);
  };

  const handleDialogClose = () => {
    setSelectedMachine(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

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
              <TableHead className="w-[100px] text-right">Actions</TableHead>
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
                <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => onEdit(machine)}>
                            <Pencil className="mr-2" /> Edit
                        </DropdownMenuItem>
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <div className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-destructive focus:text-destructive">
                                    <Trash2 className="mr-2" /> Delete
                                </div>
                            </AlertDialogTrigger>
                             <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Are you sure you want to delete this machine?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the machine and all its data.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => onDelete(machine.id)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
