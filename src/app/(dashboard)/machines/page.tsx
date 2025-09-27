
'use client';

import { useState, useEffect } from 'react';
import { AddEditMachineDialog } from "@/components/dashboard/add-edit-machine-dialog";
import MachineOverviewTable from "@/components/dashboard/machine-overview-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import type { Machine } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { saveMachine, deleteMachine } from '@/app/actions/machines';
import { Button } from '@/components/ui/button';

export default function MachinesPage() {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [machineToEdit, setMachineToEdit] = useState<Machine | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(firestore, 'machines'), (snapshot) => {
      const machinesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Machine));
      setMachines(machinesData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddMachine = () => {
    setMachineToEdit(null);
    setIsDialogOpen(true);
  };

  const handleEditMachine = (machine: Machine) => {
    setMachineToEdit(machine);
    setIsDialogOpen(true);
  };

  const handleDeleteMachine = async (machineId: string) => {
    try {
      await deleteMachine(machineId);
      toast({
        title: 'Machine Deleted',
        description: 'The machine has been successfully deleted.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete the machine.',
      });
    }
  };
  
  const handleSaveMachine = async (machineData: Omit<Machine, 'id'>, machineId?: string) => {
    try {
      await saveMachine(machineData, machineId);
       toast({
        title: machineId ? 'Machine Updated' : 'Machine Added',
        description: 'The machine has been successfully saved.',
      });
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save the machine.',
      });
    }
  }

  return (
    <div className="space-y-8">
      <AddEditMachineDialog 
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSaveMachine}
        machine={machineToEdit}
      />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Machines</h1>
          <p className="text-muted-foreground">
            Manage and monitor all factory machines.
          </p>
        </div>
        <Button onClick={handleAddMachine}>Add Machine</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Machines</CardTitle>
          <CardDescription>
            An overview of all machines in the factory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MachineOverviewTable 
            machines={machines} 
            loading={loading}
            onEdit={handleEditMachine}
            onDelete={handleDeleteMachine}
          />
        </CardContent>
      </Card>
    </div>
  );
}
