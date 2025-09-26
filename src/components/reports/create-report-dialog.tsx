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

interface CreateReportDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    onReportCreated: (reportName: string) => void;
}

export function CreateReportDialog({ isOpen, setIsOpen, onReportCreated }: CreateReportDialogProps) {
  const { toast } = useToast();
  const [reportName, setReportName] = useState('');

  const handleCreate = () => {
    if (!reportName) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Report name is required.',
        });
        return;
    }
    onReportCreated(reportName);
    toast({
      title: 'Report Created',
      description: `The report "${reportName}" has been created.`,
    });
    setReportName('');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Report</DialogTitle>
          <DialogDescription>
            Enter a name for your new custom report.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Report Name
            </Label>
            <Input 
                id="name" 
                value={reportName}
                onChange={(e) => setReportName(e.target.value)}
                placeholder="e.g., Monthly OEE Summary" 
                className="col-span-3" 
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleCreate}>
            Create Report
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
