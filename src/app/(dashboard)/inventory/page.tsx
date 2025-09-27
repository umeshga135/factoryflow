
'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Loader2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { InventoryItem } from '@/lib/types';
import { AddEditInventoryItemDialog } from '@/components/inventory/add-edit-inventory-item-dialog';
import { InventoryItemDetailDialog } from '@/components/inventory/inventory-item-detail-dialog';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { saveInventoryItem, deleteInventoryItem } from '@/app/actions/inventory';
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
import Link from 'next/link';


const categoryVariants: {
  [key: string]: 'default' | 'secondary' | 'outline';
} = {
  'Raw Material': 'secondary',
  'Finished Good': 'default',
  'Work in Progress': 'outline',
};

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddEditDialogOpen, setIsAddEditDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<InventoryItem | null>(null);
  const [itemToView, setItemToView] = useState<InventoryItem | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(firestore, 'inventory'), (snapshot) => {
      if (snapshot.empty && !loading) {
        setItems([]);
        setLoading(false);
        return;
      }
      const itemsData = snapshot.docs.map(doc => {
        const data = doc.data();
        
        let lastUpdated;
        if (data.lastUpdated instanceof Timestamp) {
            lastUpdated = data.lastUpdated.toDate();
        } else if (data.lastUpdated && typeof data.lastUpdated === 'object' && 'seconds' in data.lastUpdated) {
            lastUpdated = new Timestamp(data.lastUpdated.seconds, data.lastUpdated.nanoseconds).toDate();
        } else if (data.lastUpdated) {
            lastUpdated = new Date(data.lastUpdated);
        } else {
            lastUpdated = new Date();
        }

        return {
          id: doc.id,
          ...data,
          lastUpdated: lastUpdated,
        } as InventoryItem;
      });
      setItems(itemsData);
      setLoading(false);
    },
    (error) => {
      console.error("Error fetching inventory: ", error);
      setLoading(false); // Ensure loading is turned off on error
    });
    return () => unsubscribe();
  }, [loading]);

  const handleAdd = () => {
    setItemToEdit(null);
    setIsAddEditDialogOpen(true);
  };

  const handleEdit = (item: InventoryItem) => {
    setItemToEdit(item);
    setIsAddEditDialogOpen(true);
  };

  const handleViewDetails = (item: InventoryItem) => {
    setItemToView(item);
    setIsDetailDialogOpen(true);
  }

  const handleDelete = async (itemId: string) => {
    try {
      await deleteInventoryItem(itemId);
      toast({
        title: 'Item Deleted',
        description: 'The inventory item has been successfully deleted.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete the item.',
      });
    }
  };

  const handleSave = async (itemData: Omit<InventoryItem, 'id' | 'lastUpdated' | 'imageUrl' | 'description'>) => {
    try {
      await saveInventoryItem(itemData, itemToEdit?.id);
      toast({
        title: itemToEdit ? 'Item Updated' : 'Item Added',
        description: `The inventory item "${itemData.name}" has been saved.`,
      });
      setIsAddEditDialogOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save the item.',
      });
    }
  };


  const handleRowClick = (item: InventoryItem) => {
    handleViewDetails(item);
  }

  return (
    <div className="space-y-8">
      <AddEditInventoryItemDialog
        isOpen={isAddEditDialogOpen}
        setIsOpen={setIsAddEditDialogOpen}
        onSave={handleSave}
        inventoryItem={itemToEdit}
      />

      <InventoryItemDetailDialog
        isOpen={isDetailDialogOpen}
        setIsOpen={setIsDetailDialogOpen}
        inventoryItem={itemToView}
      />
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">
            Track and manage stock levels of raw materials and finished goods.
          </p>
        </div>
         <Button asChild>
          <Link href="/inventory/item-master/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Item
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inventory Stock</CardTitle>
          <CardDescription>An overview of all items in stock.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
             <div className="flex items-center justify-center h-48">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Quantity</TableHead>
                  <TableHead className="text-right">Unit Cost</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">
                        <Link href={`/inventory/item-master/${item.id}`} className="text-primary hover:underline">
                            {item.sku}
                        </Link>
                    </TableCell>
                    <TableCell onClick={() => handleRowClick(item)} className="cursor-pointer">{item.name}</TableCell>
                    <TableCell onClick={() => handleRowClick(item)} className="cursor-pointer">
                      <Badge variant={categoryVariants[item.category]}>
                        {item.category}
                      </Badge>
                    </TableCell>
                    <TableCell onClick={() => handleRowClick(item)} className="cursor-pointer text-right">{item.quantity}</TableCell>
                    <TableCell onClick={() => handleRowClick(item)} className="cursor-pointer text-right">${item.unitCost.toFixed(2)}</TableCell>
                    <TableCell onClick={() => handleRowClick(item)} className="cursor-pointer">{item.location}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleViewDetails(item)}>View Details</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(item)}>Edit Item</DropdownMenuItem>
                          <DropdownMenuSeparator />
                           <AlertDialog>
                              <AlertDialogTrigger asChild>
                                  <div className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-destructive focus:text-destructive">
                                      Delete Item
                                  </div>
                              </AlertDialogTrigger>
                               <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This action cannot be undone. This will permanently delete the inventory item.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(item.id)}>Delete</AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
