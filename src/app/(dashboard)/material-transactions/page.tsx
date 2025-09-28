

'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
  ColumnOrderState,
} from '@tanstack/react-table';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import type { MaterialTransaction, InventoryItem } from '@/lib/types';
import { format } from 'date-fns';
import { Checkbox } from '@/components/ui/checkbox';
import { PlusCircle, Loader2 } from 'lucide-react';
import { SearchInventoryDialog } from '@/components/inventory/search-inventory-dialog';
import { AddTransactionDialog } from '@/components/transactions/add-transaction-dialog';
import { saveTransaction } from '@/app/actions/transactions';
import { useToast } from '@/hooks/use-toast';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot, Timestamp } from 'firebase/firestore';
import Link from 'next/link';

const defaultColumnOrder: ColumnOrderState = [
  'select',
  'transactionNumber',
  'transactionDate',
  'transactionType',
  'item',
  'description',
  'quantity',
  'referenceType',
  'backflush',
  'warehouse',
  'location',
  'lot',
  'workCenter',
  'refNumber',
  'refLine',
  'refRelease',
  'reasonCode',
  'reasonDescription',
  'um',
  'materialCost',
  'laborCost',
  'outsideCost',
  'fovhdCost',
  'transactionDescription',
  'unitCost',
  'totalPosted',
];


export default function MaterialTransactionsPage() {
  const [transactions, setTransactions] = useState<MaterialTransaction[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(defaultColumnOrder);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setLoading(true);
    const unsubTransactions = onSnapshot(collection(firestore, 'material_transactions'), (snap) => {
      const transData = snap.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          transactionDate: (data.transactionDate as Timestamp).toDate(),
        } as MaterialTransaction;
      });
      setTransactions(transData);
    });

    const unsubInventory = onSnapshot(collection(firestore, 'inventory'), (snap) => {
      const invData = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as InventoryItem));
      setInventory(invData);
    });

    Promise.all([new Promise(res => onSnapshot(collection(firestore, 'material_transactions'), res)), new Promise(res => onSnapshot(collection(firestore, 'inventory'), res))])
        .then(() => setLoading(false))
        .catch(() => setLoading(false));

    return () => {
        unsubTransactions();
        unsubInventory();
    }
  }, []);

  const data = useMemo(() => {
    return transactions.map(t => {
      const item = inventory.find(i => i.sku === t.item);
      return {
        ...t,
        description: item?.name || t.description,
        itemId: item?.id
      };
    });
  }, [transactions, inventory]);

  const handleOpenAddDialog = () => {
    setIsSearchOpen(true);
  };

  const handleItemSelected = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsSearchOpen(false);
    setIsAddDialogOpen(true);
  };

  const handleSaveTransaction = async (transactionData: Omit<MaterialTransaction, 'id' | 'item' | 'description'>) => {
    if (!selectedItem) return;

    try {
        const numericIds = transactions
            .map(t => t.transactionNumber ? parseInt(t.transactionNumber.replace('TR', ''), 10) : 0)
            .filter(n => !isNaN(n));
        const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 0;
        const newTransactionNumber = `TR${String(maxId + 1).padStart(7, '0')}`;

        await saveTransaction({ 
            ...transactionData, 
            item: selectedItem.sku,
            transactionNumber: newTransactionNumber,
        });
        toast({ title: 'Success', description: 'Transaction saved successfully.' });
        setIsAddDialogOpen(false);
        setSelectedItem(null);
    } catch (error) {
        toast({ variant: 'destructive', title: 'Error', description: 'Failed to save transaction.' });
    }
  };


  const columns = useMemo<ColumnDef<MaterialTransaction & {itemId?: string}, any>[]>(() => [
    { id: 'select', header: '#', cell: ({ row }) => row.index + 1, size: 40 },
    { accessorKey: 'transactionNumber', header: 'Transaction Number', size: 150 },
    { accessorKey: 'transactionDate', header: 'Transaction Date', cell: info => format(info.getValue(), 'P'), size: 150 },
    { accessorKey: 'transactionType', header: 'Transaction Type', size: 150 },
    { accessorKey: 'referenceType', header: 'Reference Type', size: 150 },
    { accessorKey: 'backflush', header: 'Backflush', cell: info => <Checkbox checked={info.getValue()} disabled />, size: 100 },
    { accessorKey: 'warehouse', header: 'Warehouse', size: 120 },
    { accessorKey: 'location', header: 'Location', size: 120 },
    { accessorKey: 'lot', header: 'Lot', size: 100 },
    { accessorKey: 'workCenter', header: 'Work Center', size: 120 },
    { accessorKey: 'refNumber', header: 'Ref Number', size: 120 },
    { accessorKey: 'refLine', header: 'Ref Line', size: 100 },
    { accessorKey: 'refRelease', header: 'Ref Release', size: 100 },
    { accessorKey: 'reasonCode', header: 'Reason Code', size: 120 },
    { accessorKey: 'reasonDescription', header: 'Reason Description', size: 200 },
    { 
        accessorKey: 'item', 
        header: 'Item (SKU)', 
        size: 150,
        cell: ({ row }) => {
            const { item, itemId } = row.original;
            if (itemId) {
                return <Link href={`/inventory/item-master/${itemId}`} className="text-primary hover:underline">{item}</Link>
            }
            return item;
        }
    },
    { accessorKey: 'description', header: 'Description', size: 200 },
    { accessorKey: 'um', header: 'U/M', size: 80 },
    { accessorKey: 'quantity', header: () => <div className="text-right">Quantity</div>, cell: info => <div className="text-right">{info.getValue()?.toFixed(3) || '0.000'}</div>, size: 120 },
    { accessorKey: 'materialCost', header: () => <div className="text-right">Material Cost</div>, cell: info => <div className="text-right">{info.getValue()?.toFixed(2) || '0.00'}</div>, size: 120 },
    { accessorKey: 'laborCost', header: () => <div className="text-right">Labor Cost</div>, cell: info => <div className="text-right">{info.getValue()?.toFixed(5) || '0.00000'}</div>, size: 120 },
    { accessorKey: 'outsideCost', header: () => <div className="text-right">Outside Cost</div>, cell: info => <div className="text-right">{info.getValue()?.toFixed(2) || '0.00'}</div>, size: 120 },
    { accessorKey: 'fovhdCost', header: () => <div className="text-right">Fovhd Cost</div>, cell: info => <div className="text-right">{info.getValue()?.toFixed(2) || '0.00'}</div>, size: 120 },
    { accessorKey: 'transactionDescription', header: 'Transaction Description', size: 200 },
    { accessorKey: 'unitCost', header: () => <div className="text-right">Unit Cost</div>, cell: info => <div className="text-right">{info.getValue()?.toFixed(2) || '0.00'}</div>, size: 120 },
    { accessorKey: 'totalPosted', header: () => <div className="text-right">Total Posted</div>, cell: info => <div className="text-right">{info.getValue()?.toFixed(2) || '0.00'}</div>, size: 120 },
  ], [transactions]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: { columnOrder },
    onColumnOrderChange: setColumnOrder,
    columnResizeMode: 'onChange',
  });

  const { rows } = table.getRowModel();

  return (
    <div className="space-y-4">
      <SearchInventoryDialog isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} onSelect={handleItemSelected} />
      {selectedItem && <AddTransactionDialog isOpen={isAddDialogOpen} setIsOpen={setIsAddDialogOpen} onSave={handleSaveTransaction} item={selectedItem} />}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Material Transactions</h1>
          <p className="text-muted-foreground">View and manage all material transactions.</p>
        </div>
        <Button onClick={handleOpenAddDialog}><PlusCircle className="mr-2" /> Add Transaction</Button>
      </div>
      <div className="border rounded-md overflow-x-auto">
        {loading ? (
           <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        ) : (
        <Table style={{ width: table.getCenterTotalSize() }}>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className="relative bg-muted border-r"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={row.id} className={index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                {row.getVisibleCells().map(cell => (
                  <TableCell
                    key={cell.id}
                    style={{ width: cell.column.getSize() }}
                    className="whitespace-nowrap overflow-hidden text-ellipsis border-r p-2"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        )}
      </div>
    </div>
  );
}
