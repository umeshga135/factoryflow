
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { inventoryItems as initialItems } from '@/lib/inventory-data';
import type { InventoryItem } from '@/lib/types';
import { AddEditInventoryItemDialog } from '@/components/inventory/add-edit-inventory-item-dialog';
import { InventoryItemDetailDialog } from '@/components/inventory/inventory-item-detail-dialog';

const categoryVariants: {
  [key: string]: 'default' | 'secondary' | 'outline';
} = {
  'Raw Material': 'secondary',
  'Finished Good': 'default',
  'Work in Progress': 'outline',
};

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>(initialItems);
  const [isAddEditDialogOpen, setIsAddEditDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<InventoryItem | null>(null);
  const [itemToView, setItemToView] = useState<InventoryItem | null>(null);
  const router = useRouter();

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

  const handleDelete = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleSave = (item: InventoryItem) => {
    if (itemToEdit) {
      setItems((prev) => prev.map((i) => (i.id === item.id ? item : i)));
    } else {
      const newItem = { ...item, id: `item-${Date.now()}` };
      setItems((prev) => [newItem, ...prev]);
    }
  };

  const handleRowClick = (item: InventoryItem) => {
    // Navigate to the new item master page.
    // In a real app, you would pass the item ID.
    router.push('/inventory/item-master');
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
        <Button onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Inventory Stock</CardTitle>
          <CardDescription>An overview of all items in stock.</CardDescription>
        </CardHeader>
        <CardContent>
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
                <TableRow key={item.id} className="cursor-pointer" onClick={() => handleRowClick(item)}>
                  <TableCell className="font-medium">{item.sku}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>
                    <Badge variant={categoryVariants[item.category]}>
                      {item.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{item.quantity}</TableCell>
                  <TableCell className="text-right">${item.unitCost.toFixed(2)}</TableCell>
                  <TableCell>{item.location}</TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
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
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete Item
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
