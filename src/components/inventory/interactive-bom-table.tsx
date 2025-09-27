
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
import { Plus, Trash2, Edit, Copy, MoreVertical } from 'lucide-react';
import type { BomItem } from '@/lib/types';
import { AddEditBomItemDialog } from './add-edit-bom-item-dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';


interface BomRowProps {
  item: BomItem;
  level: number;
  onUpdate: (id: string, newQty: number) => void;
  onDelete: (id: string, parentId: string | null) => void;
  onEdit: (item: BomItem) => void;
  onCopy: (item: BomItem) => void;
}

const BomRow: React.FC<BomRowProps> = ({ item, level, onUpdate, onDelete, onEdit, onCopy }) => {
  const [quantity, setQuantity] = useState(item.quantity || 0);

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
      <TableCell className="text-center">{level + 1}</TableCell>
      <TableCell style={{ paddingLeft: `${level * 24 + 16}px` }}>
        {item.id}
      </TableCell>
      <TableCell>{item.description}</TableCell>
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
                            <AlertDialogAction onClick={() => onDelete(item.id, item.parentId || null)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};


export function InteractiveBomTable({ bom, onSave, onDelete: performDelete }: { bom: BomItem, onSave: (bom: BomItem) => void, onDelete: (id: string, parentId: string | null) => void }) {
  const [bomData, setBomData] = useState(bom);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<Partial<BomItem> | null>(null);
  const [editParentId, setEditParentId] = useState<string | null>(null);

  useEffect(() => {
    setBomData(bom);
  }, [bom]);

  const findAndModify = (nodes: BomItem[], id: string, modifier: (item: BomItem) => BomItem): BomItem[] => {
    return nodes.map(node => {
      if (node.id === id) {
        return modifier(node);
      }
      if (node.children) {
        return { ...node, children: findAndModify(node.children, id, modifier) };
      }
      return node;
    });
  };

  const findAndAdd = (nodes: BomItem[], parentId: string | null, newItem: BomItem): BomItem[] => {
      if (parentId === bomData.id) {
          return [...nodes, newItem];
      }
      return nodes.map(node => {
        if (node.id === parentId) {
            const newChildren = [...(node.children || []), newItem];
            return { ...node, children: newChildren };
        }
        if (node.children) {
            return { ...node, children: findAndAdd(node.children, parentId, newItem) };
        }
        return node;
    });
  }
  
  const handleUpdateQuantity = (id: string, newQty: number) => {
    const updatedChildren = findAndModify(bomData.children || [], id, (item) => ({ ...item, quantity: newQty }));
    const newBomData = { ...bomData, children: updatedChildren };
    setBomData(newBomData);
    onSave(newBomData);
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

  const handleSaveItem = (itemData: BomItem) => {
    let newChildren;
    if (itemToEdit) { // Editing existing item
        newChildren = findAndModify(bomData.children || [], itemData.id, () => itemData);
    } else { // Adding new item
        const newItem: BomItem = { ...itemData, parentId: editParentId };
        if (editParentId) {
            newChildren = findAndAdd(bomData.children || [], editParentId, newItem);
        } else {
             newChildren = [...(bomData.children || []), newItem];
        }
    }
    const newBomData = { ...bomData, children: newChildren };
    setBomData(newBomData);
    onSave(newBomData);
    setIsDialogOpen(false);
  }

  const renderRows = (items: BomItem[], level: number) => {
    return items.flatMap(item => [
      <BomRow 
        key={item.id} 
        item={item} 
        level={level} 
        onUpdate={handleUpdateQuantity}
        onDelete={performDelete}
        onEdit={handleEdit}
        onCopy={handleCopy}
       />,
      ...(item.children ? renderRows(item.children, level + 1) : []),
    ]);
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
            <Button onClick={() => handleAdd(bomData.id)}><Plus className="mr-2 h-4 w-4"/>Add Component</Button>
        </div>
        <div className="border rounded-md">
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead className="w-[50px] text-center">Level</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Unit</TableHead>
                <TableHead>Flags</TableHead>
                <TableHead className="text-right">Actions</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {bomData.children && renderRows(bomData.children, 0)}
            </TableBody>
        </Table>
        </div>
    </>
  );
}
