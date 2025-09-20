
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
import type { ProcessStep } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(3, 'Step name must be at least 3 characters.'),
  machine: z.string().optional(),
  duration: z.coerce.number().min(0, 'Duration must be a positive number.'),
  cost: z.coerce.number().min(0, 'Cost must be a positive number.'),
});

interface AddEditProcessStepDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (step: ProcessStep) => void;
  processStep: ProcessStep | null;
}

export function AddEditProcessStepDialog({ isOpen, setIsOpen, onSave, processStep }: AddEditProcessStepDialogProps) {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      machine: '',
      duration: 0,
      cost: 0,
    },
  });

  useEffect(() => {
    if (processStep) {
      form.reset(processStep);
    } else {
      form.reset({
        name: '',
        machine: '',
        duration: 0,
        cost: 0,
      });
    }
  }, [processStep, form, isOpen]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const stepToSave = {
      ...values,
      id: processStep?.id || '',
    };
    onSave(stepToSave);
    toast({
      title: processStep ? 'Step Updated' : 'Step Added',
      description: `The process step "${values.name}" has been saved.`,
    });
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{processStep ? 'Edit Process Step' : 'Add Process Step'}</DialogTitle>
          <DialogDescription>
            {processStep ? 'Update the details for this process step.' : 'Enter the details for the new process step.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Step Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Housing Milling" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="machine"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Machine (optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., CNC Mill X5" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time (minutes)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 15" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cost"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Cost ($)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" placeholder="e.g., 2.50" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save Step</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
