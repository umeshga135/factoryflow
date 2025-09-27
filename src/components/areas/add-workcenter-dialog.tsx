
'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { AreaWorkcenter } from '@/lib/types';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = z.object({
    workcenter: z.string().min(1, 'Workcenter name is required'),
    workcenterCode: z.string().min(1, 'Workcenter code is required'),
    partNumber: z.string().min(1, 'Part number is required'),
    jobNo: z.string().min(1, 'Job number is required'),
    jobQty: z.coerce.number().int().positive('Job quantity must be positive'),
    targetPcHr: z.coerce.number().int().positive('Target Pc/Hr must be positive'),
    produced: z.coerce.number().int().min(0, 'Produced cannot be negative'),
    target: z.coerce.number().int().min(0, 'Target cannot be negative'),
    oee: z.coerce.number().min(0).max(100, 'OEE must be between 0 and 100'),
    scrapPcs: z.coerce.number().int().min(0, 'Scrap Pcs cannot be negative'),
    goodPercent: z.coerce.number().min(0).max(100, 'Good % must be between 0 and 100'),
    machineDowntime: z.coerce.number().min(0, 'Downtime cannot be negative'),
    currentShift: z.string().min(1, 'Current shift is required'),
    status: z.string().min(1, 'Status is required'),
});

type FormValues = z.infer<typeof formSchema>;


interface AddWorkcenterDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (workcenter: Omit<AreaWorkcenter, 'id' | 'areaId'>) => void;
}

export function AddWorkcenterDialog({ isOpen, setIsOpen, onSave }: AddWorkcenterDialogProps) {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        workcenter: '',
        workcenterCode: '',
        partNumber: '',
        jobNo: '',
        jobQty: 0,
        targetPcHr: 0,
        produced: 0,
        target: 0,
        oee: 0,
        scrapPcs: 0,
        goodPercent: 100,
        machineDowntime: 0,
        currentShift: '1st',
        status: 'Idle',
    },
  });

  useEffect(() => {
    if (!isOpen) {
        form.reset();
    }
  }, [isOpen, form]);

  function onSubmit(values: FormValues) {
    onSave(values);
    setIsOpen(false);
  }
  
  const renderFormField = (name: keyof FormValues, label: string, type: string = 'text') => (
      <FormField
        control={form.control}
        name={name}
        render={({ field }) => (
            <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
                <Input type={type} {...field} />
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
     />
  );


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Workcenter</DialogTitle>
          <DialogDescription>Enter the details for the new workcenter.</DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] p-1">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 px-4">
                {renderFormField('workcenter', 'Workcenter Name')}
                {renderFormField('workcenterCode', 'Workcenter Code')}
                {renderFormField('partNumber', 'Part Number')}
                {renderFormField('jobNo', 'Job Number')}
                {renderFormField('jobQty', 'Job Quantity', 'number')}
                {renderFormField('targetPcHr', 'Target Pc/Hr', 'number')}
                {renderFormField('produced', 'Produced', 'number')}
                {renderFormField('target', 'Target', 'number')}
                {renderFormField('oee', 'OEE (%)', 'number')}
                {renderFormField('scrapPcs', 'Scrap Pcs', 'number')}
                {renderFormField('goodPercent', 'Good Percent (%)', 'number')}
                {renderFormField('machineDowntime', 'Machine Downtime', 'number')}
                {renderFormField('currentShift', 'Current Shift')}
                {renderFormField('status', 'Status')}
                 <DialogFooter className="sticky bottom-0 bg-background pt-4 z-10">
                    <Button type="submit">Save Workcenter</Button>
                </DialogFooter>
            </form>
            </Form>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
