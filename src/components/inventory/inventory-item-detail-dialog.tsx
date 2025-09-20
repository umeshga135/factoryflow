
'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { InventoryItem } from '@/lib/types';
import Image from 'next/image';
import { format } from 'date-fns';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface InventoryItemDetailDialogProps {
  inventoryItem: InventoryItem | null;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const categoryVariants: {
  [key: string]: 'default' | 'secondary' | 'outline';
} = {
  'Raw Material': 'secondary',
  'Finished Good': 'default',
  'Work in Progress': 'outline',
};

export function InventoryItemDetailDialog({
  inventoryItem,
  isOpen,
  setIsOpen,
}: InventoryItemDetailDialogProps) {
  if (!inventoryItem) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{inventoryItem.name}</DialogTitle>
          <DialogDescription>
            SKU: {inventoryItem.sku}
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
          <div className="md:col-span-1">
            <Image
              src={inventoryItem.imageUrl}
              alt={inventoryItem.name}
              width={600}
              height={400}
              className="rounded-lg object-cover"
            />
          </div>
          <div className="md:col-span-2 space-y-4">
             <p className="text-sm text-muted-foreground">{inventoryItem.description}</p>
             <Separator />
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="text-muted-foreground">Category</p>
                    <Badge variant={categoryVariants[inventoryItem.category]}>
                      {inventoryItem.category}
                    </Badge>
                </div>
                <div>
                    <p className="text-muted-foreground">Location</p>
                    <p className="font-medium">{inventoryItem.location}</p>
                </div>
                <div>
                    <p className="text-muted-foreground">Quantity on Hand</p>
                    <p className="font-medium">{inventoryItem.quantity}</p>
                </div>
                 <div>
                    <p className="text-muted-foreground">Unit Cost</p>
                    <p className="font-medium">${inventoryItem.unitCost.toFixed(2)}</p>
                </div>
                 <div>
                    <p className="text-muted-foreground">Total Value</p>
                    <p className="font-medium text-primary">${(inventoryItem.quantity * inventoryItem.unitCost).toFixed(2)}</p>
                </div>
                {inventoryItem.supplier && (
                    <div>
                        <p className="text-muted-foreground">Supplier</p>
                        <p className="font-medium">{inventoryItem.supplier}</p>
                    </div>
                )}
                 <div>
                    <p className="text-muted-foreground">Last Updated</p>
                    <p className="font-medium">{format(inventoryItem.lastUpdated, 'PPP p')}</p>
                </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
