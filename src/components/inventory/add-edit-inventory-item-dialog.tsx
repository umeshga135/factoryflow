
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { InventoryItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '../ui/scroll-area';
import { format } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { cn } from '@/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '../ui/calendar';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  sku: z.string().min(2, 'SKU must be at least 2 characters.'),
  category: z.enum(['Raw Material', 'Finished Good', 'Work in Progress']),
  quantity: z.coerce.number().int().min(0, 'Quantity must be a non-negative integer.'),
  location: z.string().min(2, 'Location is required.'),
  unitCost: z.coerce.number().min(0, 'Unit cost must be a positive number.'),
  supplier: z.string().optional(),
  description: z.string().optional(),
  warehouse: z.string().min(1, 'Warehouse is required.'),
  uom: z.string().min(1, 'U/M is required.'),
  safetyStock: z.coerce.number().int().min(0),
  createdBy: z.string().min(1, 'Creator is required.'),
  approvedBy: z.string().optional(),
  createdDate: z.date(),
  approvedDate: z.date().optional(),
  materialCost: z.coerce.number().min(0),
  laborCost: z.coerce.number().min(0),
  outsideCost: z.coerce.number().min(0),
  permanence: z.enum(['Temporary', 'Permanent']),
  manufacturer: z.string().optional(),
  manufacturerPartNumber: z.string().optional(),
  leadTime: z.coerce.number().int().min(0),
  quotationId: z.string().optional(),
  status: z.enum(['Active', 'Obsolete']),
});

interface AddEditInventoryItemDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (item: Omit<InventoryItem, 'id' | 'lastUpdated' | 'imageUrl'>) => void;
  inventoryItem: InventoryItem | null;
}

export function AddEditInventoryItemDialog({ isOpen, setIsOpen, onSave, inventoryItem }: AddEditInventoryItemDialogProps) {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (inventoryItem) {
      form.reset({
        ...inventoryItem,
        createdDate: inventoryItem.createdDate ? new Date(inventoryItem.createdDate) : new Date(),
        approvedDate: inventoryItem.approvedDate ? new Date(inventoryItem.approvedDate) : undefined,
      });
    } else {
      form.reset({
        name: '',
        sku: '',
        category: 'Raw Material',
        quantity: 0,
        location: '',
        unitCost: 0,
        supplier: '',
        description: '',
        warehouse: 'MAIN',
        uom: 'EA',
        safetyStock: 0,
        createdBy: 'admin',
        approvedBy: '',
        createdDate: new Date(),
        approvedDate: undefined,
        materialCost: 0,
        laborCost: 0,
        outsideCost: 0,
        permanence: 'Permanent',
        manufacturer: '',
        manufacturerPartNumber: '',
        leadTime: 0,
        quotationId: '',
        status: 'Active',
      });
    }
  }, [inventoryItem, form, isOpen]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    onSave(values);
    setIsOpen(false);
  }

  const title = inventoryItem ? 'Edit Inventory Item' : 'Add New Inventory Item';
  const description = inventoryItem ? 'Update the details for this item.' : 'Enter the details for the new item.';

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <ScrollArea className="max-h-[70vh] p-1">
              <div className="space-y-4 px-4 py-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <FormField control={form.control} name="name" render={({ field }) => ( <FormItem> <FormLabel>Item Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="sku" render={({ field }) => ( <FormItem> <FormLabel>SKU</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="category" render={({ field }) => ( <FormItem> <FormLabel>Category</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger> <SelectValue /> </SelectTrigger> </FormControl> <SelectContent> <SelectItem value="Raw Material">Raw Material</SelectItem> <SelectItem value="Work in Progress">Work in Progress</SelectItem> <SelectItem value="Finished Good">Finished Good</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="status" render={({ field }) => ( <FormItem> <FormLabel>Status</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger> <SelectValue /> </SelectTrigger> </FormControl> <SelectContent> <SelectItem value="Active">Active</SelectItem> <SelectItem value="Obsolete">Obsolete</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="quantity" render={({ field }) => ( <FormItem> <FormLabel>Quantity</FormLabel> <FormControl> <Input type="number" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="safetyStock" render={({ field }) => ( <FormItem> <FormLabel>Safety Stock</FormLabel> <FormControl> <Input type="number" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="unitCost" render={({ field }) => ( <FormItem> <FormLabel>Unit Cost ($)</FormLabel> <FormControl> <Input type="number" step="0.01" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="materialCost" render={({ field }) => ( <FormItem> <FormLabel>Material Cost ($)</FormLabel> <FormControl> <Input type="number" step="0.01" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="laborCost" render={({ field }) => ( <FormItem> <FormLabel>Labor Cost ($)</FormLabel> <FormControl> <Input type="number" step="0.01" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="outsideCost" render={({ field }) => ( <FormItem> <FormLabel>Outside Cost ($)</FormLabel> <FormControl> <Input type="number" step="0.01" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="warehouse" render={({ field }) => ( <FormItem> <FormLabel>Warehouse</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="location" render={({ field }) => ( <FormItem> <FormLabel>Location</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="uom" render={({ field }) => ( <FormItem> <FormLabel>Unit of Measurement</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="supplier" render={({ field }) => ( <FormItem> <FormLabel>Supplier</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="manufacturer" render={({ field }) => ( <FormItem> <FormLabel>Manufacturer</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="manufacturerPartNumber" render={({ field }) => ( <FormItem> <FormLabel>Manufacturer Part #</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="leadTime" render={({ field }) => ( <FormItem> <FormLabel>Lead Time (days)</FormLabel> <FormControl> <Input type="number" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="permanence" render={({ field }) => ( <FormItem> <FormLabel>Permanence</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger> <SelectValue /> </SelectTrigger> </FormControl> <SelectContent> <SelectItem value="Temporary">Temporary</SelectItem> <SelectItem value="Permanent">Permanent</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="quotationId" render={({ field }) => ( <FormItem> <FormLabel>Associated Quotation</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="createdBy" render={({ field }) => ( <FormItem> <FormLabel>Created By</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField control={form.control} name="approvedBy" render={({ field }) => ( <FormItem> <FormLabel>Approved By</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  <FormField
                    control={form.control}
                    name="createdDate"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                            <FormLabel>Created Date</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")} >
                                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                    </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} initialFocus />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                        </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="approvedDate"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                            <FormLabel>Approved Date</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button variant={"outline"} className={cn("pl-3 text-left font-normal", !field.value && "text-muted-foreground")} >
                                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                        </Button>
                                    </FormControl>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar mode="single" selected={field.value} onSelect={field.onChange} />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                        </FormItem>
                    )}
                  />
                  <div className="md:col-span-2 lg:col-span-3">
                    <FormField control={form.control} name="description" render={({ field }) => ( <FormItem> <FormLabel>Description</FormLabel> <FormControl> <Textarea {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                  </div>
                </div>
              </div>
            </ScrollArea>
            <DialogFooter>
              <Button type="submit">Save Item</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
