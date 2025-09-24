
'use client';

import { useState, useMemo } from 'react';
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
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { materialTransactions } from '@/lib/material-transactions-data';
import type { MaterialTransaction } from '@/lib/types';
import { format } from 'date-fns';
import { Checkbox } from '@/components/ui/checkbox';

const defaultColumnOrder: ColumnOrderState = [
  'select',
  'transactionNumber',
  'transactionDate',
  'transactionType',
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
  'item',
  'description',
  'um',
  'quantity',
  'materialCost',
  'laborCost',
  'outsideCost',
  'fovhdCost',
  'transactionDescription',
  'unitCost',
  'totalPosted',
];


export default function MaterialTransactionsPage() {
  const [data, setData] = useState(materialTransactions);
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>(defaultColumnOrder);

  const columns = useMemo<ColumnDef<MaterialTransaction, any>[]>(() => [
    {
      id: 'select',
      header: ({ table }) => (
        <div className="px-1 w-8">
            #
        </div>
      ),
      cell: ({ row }) => (
         <div className="px-1 text-center w-8">
          {row.index + 1}
        </div>
      ),
      size: 40,
    },
    { accessorKey: 'transactionNumber', header: 'Transaction Number', size: 150 },
    {
      accessorKey: 'transactionDate',
      header: 'Transaction Date',
      cell: info => format(info.getValue(), 'P'),
      size: 150,
    },
    { accessorKey: 'transactionType', header: 'Transaction Type', size: 150 },
    { accessorKey: 'referenceType', header: 'Reference Type', size: 150 },
    {
      accessorKey: 'backflush',
      header: 'Backflush',
      cell: info => <Checkbox checked={info.getValue()} disabled />,
      size: 100,
    },
    { accessorKey: 'warehouse', header: 'Warehouse', size: 120 },
    { accessorKey: 'location', header: 'Location', size: 120 },
    { accessorKey: 'lot', header: 'Lot', size: 100 },
    { accessorKey: 'workCenter', header: 'Work Center', size: 120 },
    { accessorKey: 'refNumber', header: 'Ref Number', size: 120 },
    { accessorKey: 'refLine', header: 'Ref Line', size: 100 },
    { accessorKey: 'refRelease', header: 'Ref Release', size: 100 },
    { accessorKey: 'reasonCode', header: 'Reason Code', size: 120 },
    { accessorKey: 'reasonDescription', header: 'Reason Description', size: 200 },
    { accessorKey: 'item', header: 'Item', size: 150 },
    { accessorKey: 'description', header: 'Description', size: 200 },
    { accessorKey: 'um', header: 'U/M', size: 80 },
    { 
        accessorKey: 'quantity', 
        header: () => <div className="text-right">Quantity</div>,
        cell: info => <div className="text-right">{info.getValue().toFixed(3)}</div>,
        size: 120,
    },
    {
        accessorKey: 'materialCost',
        header: () => <div className="text-right">Material Cost</div>,
        cell: info => <div className="text-right">{info.getValue().toFixed(2)}</div>,
        size: 120,
    },
    {
        accessorKey: 'laborCost',
        header: () => <div className="text-right">Labor Cost</div>,
        cell: info => <div className="text-right">{info.getValue().toFixed(5)}</div>,
        size: 120,
    },
    {
        accessorKey: 'outsideCost',
        header: () => <div className="text-right">Outside Cost</div>,
        cell: info => <div className="text-right">{info.getValue().toFixed(2)}</div>,
        size: 120,
    },
    {
        accessorKey: 'fovhdCost',
        header: () => <div className="text-right">Fovhd Cost</div>,
        cell: info => <div className="text-right">{info.getValue().toFixed(2)}</div>,
        size: 120,
    },
    { accessorKey: 'transactionDescription', header: 'Transaction Description', size: 200 },
    {
        accessorKey: 'unitCost',
        header: () => <div className="text-right">Unit Cost</div>,
        cell: info => <div className="text-right">{info.getValue().toFixed(2)}</div>,
        size: 120,
    },
    {
        accessorKey: 'totalPosted',
        header: () => <div className="text-right">Total Posted</div>,
        cell: info => <div className="text-right">{info.getValue().toFixed(2)}</div>,
        size: 120,
    },
  ], []);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnOrder,
    },
    onColumnOrderChange: setColumnOrder,
    columnResizeMode: 'onChange',
  });

  const { rows } = table.getRowModel();

  const dragStart = (e: React.DragEvent<HTMLTableHeaderCellElement>, headerId: string) => {
    e.dataTransfer.setData('columnId', headerId);
  };

  const drop = (e: React.DragEvent<HTMLTableHeaderCellElement>, targetHeaderId: string) => {
    const sourceHeaderId = e.dataTransfer.getData('columnId');
    const newColumnOrder = [...columnOrder];
    const sourceIndex = newColumnOrder.indexOf(sourceHeaderId);
    const targetIndex = newColumnOrder.indexOf(targetHeaderId);
    
    newColumnOrder.splice(sourceIndex, 1);
    newColumnOrder.splice(targetIndex, 0, sourceHeaderId);
    
    setColumnOrder(newColumnOrder);
  };

  const allowDrop = (e: React.DragEvent<HTMLTableHeaderCellElement>) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Link href="/inventory/item-master" passHref>
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-xl font-semibold">Material Transactions</h1>
      </div>

      <div className="border rounded-md overflow-x-auto">
        <Table style={{ width: table.getCenterTotalSize() }}>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    draggable
                    onDragStart={e => dragStart(e, header.id)}
                    onDrop={e => drop(e, header.id)}
                    onDragOver={allowDrop}
                    className="relative bg-muted cursor-move border-r"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    <div
                      onMouseDown={header.getResizeHandler()}
                      onTouchStart={header.getResizeHandler()}
                      className={`absolute top-0 right-0 h-full w-1.5 cursor-col-resize select-none touch-none ${
                        header.column.getIsResizing() ? 'bg-primary' : ''
                      }`}
                    />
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
                    className="whitespace-nowrap overflow-hidden text-ellipsis border-r"
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
