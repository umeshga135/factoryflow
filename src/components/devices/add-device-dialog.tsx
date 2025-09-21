
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface AddDeviceDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    onAddDevice: (device: any) => void;
}

export function AddDeviceDialog({ isOpen, setIsOpen, onAddDevice }: AddDeviceDialogProps) {
  const { toast } = useToast();
  const [deviceName, setDeviceName] = useState('');

  const handleAdd = () => {
    if (!deviceName) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Device name is required.',
        });
        return;
    }
    onAddDevice({ name: deviceName });
    toast({
      title: 'Device Added',
      description: 'The new device has been successfully registered.',
    });
    setDeviceName('');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Device</DialogTitle>
          <DialogDescription>
            Enter the details for the new device.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input 
                id="name" 
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
                placeholder="e.g., Temperature Sensor 1" 
                className="col-span-3" 
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleAdd}>
            Add Device
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
