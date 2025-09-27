
'use client';

import { useEffect, useState } from 'react';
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
import type { BomItem, InventoryItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Search } from 'lucide-react';
import { SearchInventoryDialog } from './search-inventory-dialog';

const formSchema = z.object({
  id: z.string().min(1, 'An item must be selected.'),
  description: z.string().min(1, 'Description is required.'),
  quantity: z.coerce.number().min(0, 'Quantity must be non-negative.'),
  unit: z.string().optional(),
  flags: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface AddEditBomItemDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (item: BomItem) => void;
  item: Partial<BomItem> | null;
}

export function AddEditBomItemDialog({ isOpen, setIsOpen, onSave, item }: AddEditBomItemDialogProps) {
  const { toast } = useToast();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (item) {
      form.reset(item);
    } else {
      form.reset({
        id: '',
        description: '',
        quantity: 1,
        unit: 'EA',
        flags: 'U, M, I',
      });
    }
  }, [item, form, isOpen]);

  const handleSelectInventoryItem = (selectedItem: InventoryItem) => {
    form.setValue('id', selectedItem.sku);
    form.setValue('description', selectedItem.name);
    setIsSearchOpen(false);
  };

  function onSubmit(values: FormValues) {
    onSave({
        ...values,
        id: item?.id || values.id
    });
    toast({
      title: item ? 'Item Updated' : 'Item Added',
      description: `The BOM item "${values.description}" has been saved.`,
    });
    setIsOpen(false);
  }

  const title = item ? 'Edit BOM Item' : 'Add New BOM Item';
  const description = item ? 'Update the details for this component.' : 'Enter the details for the new component.';

  return (
    <>
      <SearchInventoryDialog
        isOpen={isSearchOpen}
        setIsOpen={setIsSearchOpen}
        onSelect={handleSelectInventoryItem}
      />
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
                name="id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Item ID / Part Number</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="Select an item..." {...field} readOnly />
                      </FormControl>
                      <Button type="button" variant="outline" onClick={() => setIsSearchOpen(true)}>
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 6 PIN MALE CONNECTOR" {...field} readOnly />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                  <FormField
                  control={form.control}
                  name="quantity"
                  render={({ field }) => (
                      <FormItem>
                          <FormLabel>Quantity</FormLabel>
                          <FormControl>
                              <Input type="number" step="any" {...field} />
                          </FormControl>
                          <FormMessage />
                      </FormItem>
                  )}
                  />
                   <FormField
                  control={form.control}
                  name="unit"
                  render={({ field }) => (
                      <FormItem>
                          <FormLabel>Unit</FormLabel>
                          <FormControl>
                              <Input placeholder="e.g., EA" {...field} />
                          </FormControl>
                          <FormMessage />
                      </FormItem>
                  )}
                  />
              </div>
              <FormField
                control={form.control}
                name="flags"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Flags</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., U, M, I" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit">Save Item</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
