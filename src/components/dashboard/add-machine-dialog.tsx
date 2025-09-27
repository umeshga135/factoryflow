
'use client';

import { AddEditMachineDialog } from './add-edit-machine-dialog';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function AddMachineDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  
  const handleSave = (values: any) => {
     toast({
      title: 'Machine Added',
      description: `The machine "${values.name}" has been successfully registered.`,
    });
    setIsOpen(false);
  }

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Machine
        </Button>
      <AddEditMachineDialog
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        onSave={handleSave}
        machine={null}
      />
    </>
  );
}
