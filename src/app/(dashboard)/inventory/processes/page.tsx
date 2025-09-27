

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
import { Button } from '@/components/ui/button';
import { MoreHorizontal, PlusCircle, Loader2, Copy, Pencil, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Process } from '@/lib/types';
import { AddEditProcessDialog } from '@/components/inventory/add-edit-process-dialog';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot, Timestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { saveProcess, deleteProcess } from '@/app/actions/inventory';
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

export default function ProcessesPage() {
  const [items, setItems] = useState<Process[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<Process | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(firestore, 'processes'), (snapshot) => {
      const itemsData = snapshot.docs.map(doc => {
        const data = doc.data();
        let lastUpdated = data.lastUpdated instanceof Timestamp ? data.lastUpdated.toDate() : new Date();
        return { id: doc.id, ...data, lastUpdated } as Process;
      });
      setItems(itemsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching processes:", error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAdd = () => {
    const nextIdNumber = (items.length > 0 ? Math.max(...items.map(i => parseInt(i.processId.replace('PR', ''), 10))) : 0) + 1;
    const newProcess: Partial<Process> = {
      processId: `PR${String(nextIdNumber).padStart(3, '0')}`,
    };
    setItemToEdit(newProcess as Process);
    setIsCopying(false);
    setIsDialogOpen(true);
  };

  const handleEdit = (item: Process) => {
    setItemToEdit(item);
    setIsCopying(false);
    setIsDialogOpen(true);
  };
  
  const handleCopy = (item: Process) => {
    const nextIdNumber = (items.length > 0 ? Math.max(...items.map(i => parseInt(i.processId.replace('PR', ''), 10))) : 0) + 1;
    setItemToEdit({ ...item, name: `${item.name}-COPY`, processId: `PR${String(nextIdNumber).padStart(3, '0')}` });
    setIsCopying(true);
    setIsDialogOpen(true);
  };

  const handleDelete = async (itemId: string) => {
    try {
      await deleteProcess(itemId);
      toast({
        title: 'Process Deleted',
        description: 'The manufacturing process has been successfully deleted.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete the process.',
      });
    }
  };

  const handleSave = async (itemData: Omit<Process, 'id' | 'lastUpdated'>) => {
    try {
      const idToSave = isCopying ? undefined : itemToEdit?.id;
      await saveProcess(itemData, idToSave);
      toast({
        title: itemToEdit && !isCopying ? 'Process Updated' : 'Process Added',
        description: `The process "${itemData.name}" has been saved.`,
      });
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save the process.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <AddEditProcessDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        process={itemToEdit}
      />
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Process Management</h1>
          <p className="text-muted-foreground">
            Browse, add, and manage all manufacturing processes.
          </p>
        </div>
        <Button onClick={handleAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Process
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Processes</CardTitle>
          <CardDescription>A comprehensive list of all manufacturing processes.</CardDescription>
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
                  <TableHead>Process ID</TableHead>
                  <TableHead>Process Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.processId}</TableCell>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.description}</TableCell>
                    <TableCell>{format(item.lastUpdated, 'PPP')}</TableCell>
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
                                      This action cannot be undone. This will permanently delete this process.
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
