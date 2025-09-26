
'use client';

import { useState } from 'react';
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
import { MoreHorizontal, PlusCircle, ArrowLeft } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { accountsReceivable as initialReceivable } from '@/lib/accounting-data';
import type { Invoice } from '@/lib/types';
import { format } from 'date-fns';
import { AddEditAccountingDialog } from '@/components/accounting/add-edit-accounting-dialog';
import Link from 'next/link';

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive';
} = {
  Paid: 'default',
  Pending: 'secondary',
  Overdue: 'destructive',
};

export default function AccountsReceivablePage() {
  const [receivable, setReceivable] = useState<Invoice[]>(initialReceivable);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [invoiceToEdit, setInvoiceToEdit] = useState<Invoice | null>(null);

  const handleAdd = () => {
    setInvoiceToEdit(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (invoice: Invoice) => {
    setInvoiceToEdit(invoice);
    setIsDialogOpen(true);
  };

  const handleSave = (invoiceData: Omit<Invoice, 'id'>) => {
    if (invoiceToEdit) {
      setReceivable(
        receivable.map((i) => (i.id === invoiceToEdit.id ? { ...invoiceToEdit, ...invoiceData } : i))
      );
    } else {
      const newId = `inv-r-${Date.now()}`;
      setReceivable([{ ...invoiceData, id: newId }, ...receivable]);
    }
  };

  const handleDelete = (invoiceId: string) => {
     setReceivable(receivable.filter(i => i.id !== invoiceId));
  }

  return (
    <div className="space-y-4">
      <AddEditAccountingDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        invoice={invoiceToEdit}
        type="receivable"
      />
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/accounting">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Accounts Receivable</h1>
          <p className="text-muted-foreground">
            Manage outstanding and paid customer invoices.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Receivable Invoices</CardTitle>
            <CardDescription>
              An overview of all outstanding and paid customer invoices.
            </CardDescription>
          </div>
          <Button onClick={handleAdd}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Invoice
          </Button>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Issue Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {receivable.map((invoice) => (
                <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell>{invoice.partyName}</TableCell>
                    <TableCell>{format(invoice.issueDate, 'PPP')}</TableCell>
                    <TableCell>{format(invoice.dueDate, 'PPP')}</TableCell>
                    <TableCell className="text-right">
                    ${invoice.amount.toFixed(2)}
                    </TableCell>
                    <TableCell>
                    <Badge variant={statusVariants[invoice.status]}>
                        {invoice.status}
                    </Badge>
                    </TableCell>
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
                        <DropdownMenuItem onClick={() => handleEdit(invoice)}>
                            Edit Invoice
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(invoice.id)}
                        >
                            Delete Invoice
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
