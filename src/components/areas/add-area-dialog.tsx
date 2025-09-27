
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

interface AddAreaDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (areaName: string) => void;
}

export function AddAreaDialog({ isOpen, setIsOpen, onSave }: AddAreaDialogProps) {
  const { toast } = useToast();
  const [areaName, setAreaName] = useState('');

  const handleSave = () => {
    if (!areaName.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Area name cannot be empty.',
      });
      return;
    }
    onSave(areaName);
    setAreaName('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Area</DialogTitle>
          <DialogDescription>Enter a name for the new manufacturing area.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="area-name" className="text-right">
              Area Name
            </Label>
            <Input
              id="area-name"
              value={areaName}
              onChange={(e) => setAreaName(e.target.value)}
              className="col-span-3"
              placeholder="e.g., Assembly Line 2"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save Area</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
