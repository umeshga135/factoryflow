'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ItemMasterHeader } from '@/components/inventory/item-master-header';
import { ItemMasterMainTab } from '@/components/inventory/item-master-main-tab';
import { ItemMasterBomTab } from '@/components/inventory/item-master-bom-tab';
import { ItemMasterSalesTab } from '@/components/inventory/item-master-sales-tab';
import { ItemMasterActions } from '@/components/inventory/item-master-actions';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { bomData as defaultBom } from '@/lib/bom-data';
import type { ItemMaster, BomItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { saveItemMaster, deleteItemMaster } from '@/app/actions/item-master';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const ItemMasterSchema = z.any(); // Using z.any() as the schema is very complex

export function ItemMasterClientPage({ item }: { item: ItemMaster }) {
  const router = useRouter();
  const { toast } = useToast();

  const methods = useForm<ItemMaster>({
    resolver: zodResolver(ItemMasterSchema),
    defaultValues: item,
  });
  
  const { handleSubmit, formState, reset } = methods;

  // Reset form when item data changes (e.g., navigating between items)
  useEffect(() => {
    reset(item);
  }, [item, reset]);


  const onSubmit = async (data: ItemMaster) => {
    const result = await saveItemMaster(item.id, data);
    if (result?.success) {
      toast({ title: 'Success', description: 'Item Master saved successfully.' });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result?.error });
    }
  };

  const handleDelete = async () => {
    const result = await deleteItemMaster(item.id);
    if (result?.error) {
       toast({ variant: 'destructive', title: 'Error', description: result?.error });
    } else {
       toast({ title: 'Success', description: 'Item Master deleted.' });
    }
  }

  // BOM data is not part of the main item document, so we handle it separately.
  // In a real app, this would be fetched based on the item ID.
  const bom: BomItem = defaultBom;

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex gap-4">
          <div className="flex-1 space-y-4">
            <ItemMasterHeader item={item} />
            <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={() => router.push('/inventory/item-master/new')}>New</Button>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button type="button" variant="destructive" disabled={item.id === 'new'}>Delete</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>This will permanently delete this item master record.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
                <Button type="submit" disabled={!formState.isDirty}>Save</Button>
            </div>
            <Tabs defaultValue="main">
              <TabsList className="bg-transparent border-b rounded-none p-0 h-auto">
                <TabsTrigger value="main" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Main</TabsTrigger>
                <TabsTrigger value="general" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">General</TabsTrigger>
                <TabsTrigger value="planning" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Planning</TabsTrigger>
                <TabsTrigger value="additional" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Additional Planning</TabsTrigger>
                <TabsTrigger value="controls" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Controls</TabsTrigger>
                <TabsTrigger value="sales" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Sales</TabsTrigger>
                <TabsTrigger value="bom" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">BOM</TabsTrigger>
                <TabsTrigger value="overview" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Overview</TabsTrigger>
              </TabsList>
              <TabsContent value="main">
                <ItemMasterMainTab />
              </TabsContent>
              <TabsContent value="general">
                <Card><CardContent className="p-6">General Information coming soon.</CardContent></Card>
              </TabsContent>
              <TabsContent value="planning">
                <Card><CardContent className="p-6">Planning Information coming soon.</CardContent></Card>
              </TabsContent>
              <TabsContent value="sales">
                <ItemMasterSalesTab item={item} />
              </TabsContent>
              <TabsContent value="bom">
                <ItemMasterBomTab bom={bom} />
              </TabsContent>
            </Tabs>
          </div>
          <div className="w-64">
            <ItemMasterActions />
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
