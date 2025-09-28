
'use client';

import { useState, useEffect, useMemo } from 'react';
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
import { MoreHorizontal, PlusCircle, Loader2, Copy, Pencil, Trash2, Filter } from 'lucide-react';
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
import { format } from 'date-fns';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const categoryVariants: {
  [key: string]: 'default' | 'secondary' | 'outline';
} = {
  'Raw Material': 'secondary',
  'Finished Good': 'default',
  'Work in Progress': 'outline',
};

const statusVariants: {
  [key: string]: 'default' | 'destructive';
} = {
  'Active': 'default',
  'Obsolete': 'destructive',
}

export default function ComponentsPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<InventoryItem | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const { toast } = useToast();

  const [filters, setFilters] = useState({
    sku: '',
    name: '',
    category: 'all',
    status: 'all',
    warehouse: '',
    location: '',
    manufacturer: '',
    manufacturerPartNumber: ''
  });

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(firestore, 'inventory'), (snapshot) => {
      const itemsData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          lastUpdated: data.lastUpdated instanceof Timestamp ? data.lastUpdated.toDate() : new Date(),
          createdDate: data.createdDate instanceof Timestamp ? data.createdDate.toDate() : new Date(),
          approvedDate: data.approvedDate instanceof Timestamp ? data.approvedDate.toDate() : undefined,
        } as InventoryItem;
      });
      setItems(itemsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching inventory components:", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };
  
  const clearFilters = () => {
    setFilters({
        sku: '',
        name: '',
        category: 'all',
        status: 'all',
        warehouse: '',
        location: '',
        manufacturer: '',
        manufacturerPartNumber: ''
    });
  }

  const filteredItems = useMemo(() => {
    return items.filter(item => {
        return (
            (filters.sku ? item.sku.toLowerCase().includes(filters.sku.toLowerCase()) : true) &&
            (filters.name ? item.name.toLowerCase().includes(filters.name.toLowerCase()) : true) &&
            (filters.category !== 'all' ? item.category === filters.category : true) &&
            (filters.status !== 'all' ? item.status === filters.status : true) &&
            (filters.warehouse ? item.warehouse.toLowerCase().includes(filters.warehouse.toLowerCase()) : true) &&
            (filters.location ? item.location.toLowerCase().includes(filters.location.toLowerCase()) : true) &&
            (filters.manufacturer ? item.manufacturer?.toLowerCase().includes(filters.manufacturer.toLowerCase()) : true) &&
            (filters.manufacturerPartNumber ? item.manufacturerPartNumber?.toLowerCase().includes(filters.manufacturerPartNumber.toLowerCase()) : true)
        )
    });
  }, [items, filters]);


  const handleAdd = () => {
    setItemToEdit(null);
    setIsCopying(false);
    setIsDialogOpen(true);
  };

  const handleEdit = (item: InventoryItem) => {
    setItemToEdit(item);
    setIsCopying(false);
    setIsDialogOpen(true);
  };
  
  const handleCopy = (item: InventoryItem) => {
    setItemToEdit({ ...item, sku: `${item.sku}-COPY` });
    setIsCopying(true);
    setIsDialogOpen(true);
  };

  const handleDelete = async (itemId: string) => {
    try {
      await deleteInventoryItem(itemId);
      toast({
        title: 'Component Deleted',
        description: 'The inventory component has been successfully deleted.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete the component.',
      });
    }
  };

  const handleSave = async (itemData: Omit<InventoryItem, 'id' | 'lastUpdated' | 'imageUrl' | 'description'>) => {
    try {
      const idToSave = isCopying ? undefined : itemToEdit?.id;
      await saveInventoryItem(itemData, idToSave);
      toast({
        title: itemToEdit && !isCopying ? 'Component Updated' : 'Component Added',
        description: `The component "${itemData.name}" has been saved.`,
      });
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save the component.',
      });
    }
  };

  const FilterInput = ({ name, label }: { name: keyof typeof filters, label: string }) => (
      <div className="grid w-full max-w-sm items-center gap-1.5">
          <Label htmlFor={name}>{label}</Label>
          <Input id={name} value={filters[name]} onChange={(e) => handleFilterChange(name, e.target.value)} />
      </div>
  );

  return (
    <div className="space-y-4">
      <AddEditInventoryItemDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        inventoryItem={itemToEdit}
      />
      
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">Component Management</h1>
          <p className="text-muted-foreground">
            Browse, add, and manage all inventory components.
          </p>
        </div>
        <Button onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Component
        </Button>
      </div>

       <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 border rounded-md">
              <FilterInput name="sku" label="SKU" />
              <FilterInput name="name" label="Item Name" />
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="category">Category</Label>
                <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                    <SelectTrigger id="category"><SelectValue placeholder="All" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="Raw Material">Raw Material</SelectItem>
                        <SelectItem value="Finished Good">Finished Good</SelectItem>
                        <SelectItem value="Work in Progress">Work in Progress</SelectItem>
                    </SelectContent>
                </Select>
              </div>
               <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="status">Status</Label>
                <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                    <SelectTrigger id="status"><SelectValue placeholder="All" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Obsolete">Obsolete</SelectItem>
                    </SelectContent>
                </Select>
              </div>
              <FilterInput name="warehouse" label="Warehouse" />
              <FilterInput name="location" label="Location" />
              <FilterInput name="manufacturer" label="Manufacturer" />
              <FilterInput name="manufacturerPartNumber" label="Mfr. Part #" />
              <div className="col-span-full flex justify-end">
                <Button variant="link" onClick={clearFilters}>Clear Filters</Button>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Card>
        <CardHeader>
          <CardTitle>All Components</CardTitle>
          <CardDescription>A comprehensive list of all components in your inventory.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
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
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Quantity</TableHead>
                    <TableHead>U/M</TableHead>
                    <TableHead className="text-right">Unit Cost</TableHead>
                    <TableHead>Warehouse</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead className="text-right">Safety Stock</TableHead>
                    <TableHead>Created By</TableHead>
                    <TableHead>Created Date</TableHead>
                    <TableHead>Approved By</TableHead>
                    <TableHead>Approved Date</TableHead>
                    <TableHead>Manufacturer</TableHead>
                    <TableHead>Mfr. Part #</TableHead>
                    <TableHead>Lead Time</TableHead>
                    <TableHead>Quotation ID</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.sku}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        <Badge variant={categoryVariants[item.category]}>
                          {item.category}
                        </Badge>
                      </TableCell>
                      <TableCell><Badge variant={statusVariants[item.status]}>{item.status}</Badge></TableCell>
                      <TableCell className="text-right">{item.quantity}</TableCell>
                      <TableCell>{item.uom}</TableCell>
                      <TableCell className="text-right">${item.unitCost.toFixed(2)}</TableCell>
                      <TableCell>{item.warehouse}</TableCell>
                      <TableCell>{item.location}</TableCell>
                      <TableCell className="text-right">{item.safetyStock}</TableCell>
                      <TableCell>{item.createdBy}</TableCell>
                      <TableCell>{format(new Date(item.createdDate), 'P')}</TableCell>
                      <TableCell>{item.approvedBy}</TableCell>
                      <TableCell>{item.approvedDate ? format(new Date(item.approvedDate), 'P') : 'N/A'}</TableCell>
                      <TableCell>{item.manufacturer}</TableCell>
                      <TableCell>{item.manufacturerPartNumber}</TableCell>
                      <TableCell>{item.leadTime} days</TableCell>
                      <TableCell>{item.quotationId}</TableCell>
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
                            <DropdownMenuItem onClick={() => handleEdit(item)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleCopy(item)}>
                              <Copy className="mr-2 h-4 w-4" />
                              Copy
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <div className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors text-destructive focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                    </div>
                                </AlertDialogTrigger>
                                 <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete this component.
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
