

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
import { Textarea } from '@/components/ui/textarea';
import type { Process } from '@/lib/types';

const formSchema = z.object({
  processId: z.string().min(1, 'Process ID is required.'),
  name: z.string().min(2, 'Process name must be at least 2 characters.'),
  description: z.string().optional(),
});

interface AddEditProcessDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (item: Omit<Process, 'id' | 'lastUpdated'>) => void;
  process: Process | null;
}

export function AddEditProcessDialog({ isOpen, setIsOpen, onSave, process }: AddEditProcessDialogProps) {
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (process) {
      form.reset(process);
    } else {
      form.reset({
        processId: '',
        name: '',
        description: '',
      });
    }
  }, [process, form, isOpen]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    onSave(values);
    setIsOpen(false);
  }

  const title = process && process.name ? 'Edit Process' : 'Add New Process';
  const description = process && process.name ? 'Update the details for this process.' : 'Enter the details for the new process.';

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="processId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Process ID</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., PR001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Process Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Final Assembly" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="A brief description of the process..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save Process</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
