
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2, Edit, Copy, MoreVertical, PlusSquare, MinusSquare } from 'lucide-react';
import type { BomItem } from '@/lib/types';
import { AddEditBomItemDialog } from './add-edit-bom-item-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { saveBom, deleteBomComponent } from '@/app/actions/inventory';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

interface BomRowProps {
  item: BomItem;
  level: number;
  onUpdate: (id: string, newQty: number) => void;
  onDelete: (id: string) => void;
  onEdit: (item: BomItem) => void;
  onCopy: (item: BomItem) => void;
  onAddSubItem: (parentId: string) => void;
  onToggle: (id: string) => void;
  isExpanded: boolean;
}

const BomRow: React.FC<BomRowProps> = ({ item, level, onUpdate, onDelete, onEdit, onCopy, onAddSubItem, onToggle, isExpanded }) => {
  const [quantity, setQuantity] = useState(item.quantity || 0);
  const hasChildren = item.children && item.children.length > 0;

  useEffect(() => {
    setQuantity(item.quantity || 0);
  }, [item.quantity]);

  const handleQtyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuantity(parseFloat(e.target.value));
  };
  
  const handleQtyBlur = () => {
    if (quantity !== item.quantity) {
        onUpdate(item.id, quantity);
    }
  }

  return (
    <TableRow>
      <TableCell style={{ paddingLeft: `${level * 24 + 16}px` }}>
        <div className="flex items-center">
            {hasChildren && (
                 <Button variant="ghost" size="icon" className="h-6 w-6 mr-1" onClick={() => onToggle(item.id)}>
                    {isExpanded ? <MinusSquare className="h-4 w-4" /> : <PlusSquare className="h-4 w-4" />}
                </Button>
            )}
             {!hasChildren && item.children !== undefined && ( // Show expander for folders with no children yet
                 <Button variant="ghost" size="icon" className="h-6 w-6 mr-1" onClick={() => onToggle(item.id)}>
                    {isExpanded ? <MinusSquare className="h-4 w-4" /> : <PlusSquare className="h-4 w-4" />}
                </Button>
            )}
             {!hasChildren && item.children === undefined && (
                <div className="w-7 mr-1"></div>
             )}
            <span className="font-semibold">{item.id}</span>
        </div>
      </TableCell>
      <TableCell>{item.description}</TableCell>
       <TableCell>{level}</TableCell>
      <TableCell>
        <Input 
            type="number"
            value={quantity}
            onChange={handleQtyChange}
            onBlur={handleQtyBlur}
            className="w-24 h-8"
        />
      </TableCell>
      <TableCell>{item.unit || 'EA'}</TableCell>
      <TableCell>{item.flags}</TableCell>
      <TableCell className="text-right">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={() => onAddSubItem(item.id)}><Plus className="mr-2 h-4 w-4"/>Add Sub-component</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onEdit(item)}><Edit className="mr-2 h-4 w-4"/>Edit</DropdownMenuItem>
                <DropdownMenuItem onClick={() => onCopy(item)}><Copy className="mr-2 h-4 w-4"/>Copy</DropdownMenuItem>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <div className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-destructive focus:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4"/>Delete
                        </div>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>This will permanently delete the component "{item.description}".</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => onDelete(item.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};


export function InteractiveBomTable({ initialBoms }: { initialBoms: BomItem[] }) {
  const [boms, setBoms] = useState(initialBoms);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set(boms.map(b => b.id)));
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<Partial<BomItem> | null>(null);
  const [editParentId, setEditParentId] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    setBoms(initialBoms);
  }, [initialBoms]);

  const handleSave = async (bomData: BomItem) => {
      try {
        await saveBom(bomData.id, bomData);
        toast({ title: 'BOM Saved', description: 'The Bill of Materials has been updated.' });
        router.refresh();
      } catch (error) {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to save BOM.' });
      }
  }

  const handleDelete = async (componentId: string) => {
       try {
            await deleteBomComponent(initialBoms[0].id, componentId);
            toast({ title: 'Component Deleted', description: 'The BOM component has been removed.' });
            router.refresh();
        } catch (error) {
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to delete component.' });
        }
  }


  const handleUpdateQuantity = (id: string, newQty: number) => {
    const findAndModify = (nodes: BomItem[]): BomItem[] => {
        return nodes.map(node => {
          if (node.id === id) {
            const updatedNode = { ...node, quantity: newQty };
            return updatedNode;
          }
          if (node.children) {
            return { ...node, children: findAndModify(node.children) };
          }
          return node;
        });
    };
    const newBoms = findAndModify(boms);
    setBoms(newBoms);
    handleSave(newBoms[0]);
  };

  const handleEdit = (item: BomItem) => {
    setItemToEdit(item);
    setIsDialogOpen(true);
  };

  const handleCopy = (item: BomItem) => {
      setItemToEdit({...item, id: `${item.id}-copy`});
      setIsDialogOpen(true);
  }

  const handleAdd = (parentId: string | null) => {
    setEditParentId(parentId);
    setItemToEdit(null);
    setIsDialogOpen(true);
  }
  
  const handleAddSubItem = (parentId: string) => {
    setEditParentId(parentId);
    setItemToEdit(null);
    setIsDialogOpen(true);
  };

  const handleSaveItem = (itemData: BomItem) => {
    const newItem: BomItem = { ...itemData, children: itemData.children || [] };

    const findAndAdd = (nodes: BomItem[]): BomItem[] => {
        return nodes.map(node => {
          if (node.id === editParentId) {
              const newChildren = [...(node.children || []), newItem];
              return { ...node, children: newChildren };
          }
          if (node.children) {
            return { ...node, children: findAndAdd(node.children) };
          }
          return node;
        });
    };

    let newBoms;
    if (editParentId) { // Adding a sub-item
        newBoms = findAndAdd(boms);
    } else if (itemToEdit) { // Editing an item
         // A more complex implementation is needed to find and replace
         toast({ title: 'Action not fully implemented', description: 'Editing items requires a more complex data structure. Refreshing data from server.' });
         router.refresh();
         newBoms = boms;
    } else { // Adding a new top-level item
        newBoms = [...boms, newItem];
    }
    
    setBoms(newBoms);
    if(newBoms.length > 0) {
        const rootBomToSave = newBoms.find(b => {
            const hasChild = (nodes: BomItem[]): boolean => {
                return nodes.some(n => n.id === (editParentId || itemData.id) || (n.children && hasChild(n.children)));
            };
            return b.id === (editParentId || itemData.id) || (b.children && hasChild(b.children));
        });
        if(rootBomToSave) {
            handleSave(rootBomToSave);
        }
    }
    setIsDialogOpen(false);
    setEditParentId(null);
    setItemToEdit(null);
  }

   const toggleExpand = (id: string) => {
    setExpandedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const renderRows = (items: BomItem[], level: number): React.ReactNode[] => {
    return items.flatMap(item => {
        const isExpanded = expandedIds.has(item.id);
        const renderedRow = (
             <BomRow 
                key={item.id} 
                item={item} 
                level={level} 
                onUpdate={handleUpdateQuantity}
                onDelete={() => handleDelete(item.id)}
                onEdit={handleEdit}
                onCopy={handleCopy}
                onAddSubItem={handleAddSubItem}
                onToggle={toggleExpand}
                isExpanded={isExpanded}
            />
        );

        const children = isExpanded && item.children ? renderRows(item.children, level + 1) : [];
        return [renderedRow, ...children];
    });
  };

  return (
    <>
        <AddEditBomItemDialog 
            isOpen={isDialogOpen}
            setIsOpen={setIsDialogOpen}
            onSave={handleSaveItem}
            item={itemToEdit}
        />
        <div className="flex justify-end mb-4">
            <Button onClick={() => handleAdd(null)}><Plus className="mr-2 h-4 w-4"/>Add Top-Level BOM</Button>
        </div>
        <div className="border rounded-md">
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead className="w-[350px]">ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Level</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Flags</TableHead>
                <TableHead className="text-right">Actions</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
                {renderRows(boms, 1)}
            </TableBody>
        </Table>
        </div>
    </>
  );
}
