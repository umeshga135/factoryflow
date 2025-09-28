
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
import type { InventoryItem, MaterialTransaction } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '../ui/checkbox';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = z.object({
  quantity: z.coerce.number().min(0, 'Quantity must be non-negative.'),
  transactionType: z.string().min(1, 'Transaction type is required.'),
  warehouse: z.string().optional(),
  location: z.string().optional(),
  referenceType: z.string().optional(),
  backflush: z.boolean().optional(),
  lot: z.string().optional(),
  workCenter: z.string().optional(),
  refNumber: z.string().optional(),
  refLine: z.coerce.number().optional(),
  refRelease: z.coerce.number().optional(),
  reasonCode: z.string().optional(),
  transactionDescription: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface AddTransactionDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSave: (transaction: Omit<MaterialTransaction, 'id' | 'item' | 'description'>) => void;
  item: InventoryItem;
}

export function AddTransactionDialog({ isOpen, setIsOpen, onSave, item }: AddTransactionDialogProps) {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
        quantity: 1,
        transactionType: 'Issue',
        warehouse: '',
        location: '',
        referenceType: '',
        backflush: false,
        lot: '',
        workCenter: '',
        refNumber: '',
        refLine: 0,
        refRelease: 0,
        reasonCode: '',
        transactionDescription: '',
    }
  });

  useEffect(() => {
    if (item) {
      form.reset({
        quantity: 1,
        transactionType: 'Issue',
        warehouse: item.warehouse,
        location: item.location,
        referenceType: '',
        backflush: false,
        lot: '',
        workCenter: '',
        refNumber: '',
        refLine: 0,
        refRelease: 0,
        reasonCode: '',
        transactionDescription: '',
      });
    }
  }, [item, form, isOpen]);

  function onSubmit(values: FormValues) {
    onSave(values);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>New Transaction</DialogTitle>
          <DialogDescription>
            Record a new material transaction for: <span className="font-bold">{item.name} ({item.sku})</span>
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <ScrollArea className="max-h-[60vh] p-1">
                 <div className="space-y-4 px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <FormField control={form.control} name="quantity" render={({ field }) => ( <FormItem> <FormLabel>Quantity</FormLabel> <FormControl> <Input type="number" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="transactionType" render={({ field }) => ( <FormItem> <FormLabel>Transaction Type</FormLabel> <Select onValueChange={field.onChange} defaultValue={field.value}> <FormControl> <SelectTrigger> <SelectValue /> </SelectTrigger> </FormControl> <SelectContent> <SelectItem value="Issue">Issue</SelectItem> <SelectItem value="Receive">Receive</SelectItem> <SelectItem value="Adjust">Adjust</SelectItem> <SelectItem value="Transfer">Transfer</SelectItem> <SelectItem value="Finish">Finish</SelectItem> <SelectItem value="Labor/Next Oper...">Labor/Next Oper...</SelectItem> </SelectContent> </Select> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="warehouse" render={({ field }) => ( <FormItem> <FormLabel>Warehouse</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="location" render={({ field }) => ( <FormItem> <FormLabel>Location</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="referenceType" render={({ field }) => ( <FormItem> <FormLabel>Reference Type</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="refNumber" render={({ field }) => ( <FormItem> <FormLabel>Ref Number</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="refLine" render={({ field }) => ( <FormItem> <FormLabel>Ref Line</FormLabel> <FormControl> <Input type="number" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="refRelease" render={({ field }) => ( <FormItem> <FormLabel>Ref Release</FormLabel> <FormControl> <Input type="number" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="lot" render={({ field }) => ( <FormItem> <FormLabel>Lot</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="workCenter" render={({ field }) => ( <FormItem> <FormLabel>Work Center</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="reasonCode" render={({ field }) => ( <FormItem> <FormLabel>Reason Code</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField control={form.control} name="transactionDescription" render={({ field }) => ( <FormItem> <FormLabel>Transaction Description</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                         <FormField
                            control={form.control}
                            name="backflush"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 h-fit mt-8">
                                    <FormControl>
                                        <Checkbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                        <FormLabel>
                                        Backflush
                                        </FormLabel>
                                    </div>
                                </FormItem>
                            )}
                            />
                    </div>
                 </div>
            </ScrollArea>
            <DialogFooter className="pt-4">
              <Button type="submit">Record Transaction</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
