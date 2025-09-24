
'use client';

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

export default function MaterialTransactionsPage() {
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

      <div className="border rounded-md">
        <div className="overflow-x-auto">
          <Table className="min-w-full divide-y divide-gray-200">
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead className="sticky left-0 bg-muted">#</TableHead>
                <TableHead>Transaction Number</TableHead>
                <TableHead>Transaction Date</TableHead>
                <TableHead>Transaction Type</TableHead>
                <TableHead>Reference Type</TableHead>
                <TableHead>Backflush</TableHead>
                <TableHead>Warehouse</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Lot</TableHead>
                <TableHead>Work Center</TableHead>
                <TableHead>Ref Number</TableHead>
                <TableHead>Ref Line</TableHead>
                <TableHead>Ref Release</TableHead>
                <TableHead>Reason Code</TableHead>
                <TableHead>Reason Description</TableHead>
                <TableHead>Item</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>U/M</TableHead>
                <TableHead className="text-right">Quantity</TableHead>
                <TableHead className="text-right">Material Cost</TableHead>
                <TableHead className="text-right">Labor Cost</TableHead>
                <TableHead className="text-right">Outside Cost</TableHead>
                <TableHead className="text-right">Fovhd Cost</TableHead>
                <TableHead>Transaction Description</TableHead>
                <TableHead className="text-right">Unit Cost</TableHead>
                <TableHead className="text-right">Total Posted</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {materialTransactions.map((tx, index) => (
                <TableRow key={tx.id} className={index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}>
                  <TableCell className="sticky left-0 bg-inherit font-medium">{index + 1}</TableCell>
                  <TableCell>{tx.transactionNumber}</TableCell>
                  <TableCell>{format(tx.transactionDate, 'P')}</TableCell>
                  <TableCell>{tx.transactionType}</TableCell>
                  <TableCell>{tx.referenceType}</TableCell>
                  <TableCell><Checkbox checked={tx.backflush} /></TableCell>
                  <TableCell>{tx.warehouse}</TableCell>
                  <TableCell>{tx.location}</TableCell>
                  <TableCell>{tx.lot}</TableCell>
                  <TableCell>{tx.workCenter}</TableCell>
                  <TableCell>{tx.refNumber}</TableCell>
                  <TableCell>{tx.refLine}</TableCell>
                  <TableCell>{tx.refRelease}</TableCell>
                  <TableCell>{tx.reasonCode}</TableCell>
                  <TableCell>{tx.reasonDescription}</TableCell>
                  <TableCell>{tx.item}</TableCell>
                  <TableCell>{tx.description}</TableCell>
                  <TableCell>{tx.um}</TableCell>
                  <TableCell className="text-right">{tx.quantity.toFixed(3)}</TableCell>
                  <TableCell className="text-right">{tx.materialCost.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{tx.laborCost.toFixed(5)}</TableCell>
                  <TableCell className="text-right">{tx.outsideCost.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{tx.fovhdCost.toFixed(2)}</TableCell>
                  <TableCell>{tx.transactionDescription}</TableCell>
                  <TableCell className="text-right">{tx.unitCost.toFixed(2)}</TableCell>
                  <TableCell className="text-right">{tx.totalPosted.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
