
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
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { accountsPayable as initialPayable } from '@/lib/accounting-data';
import { accountsReceivable as initialReceivable } from '@/lib/accounting-data';
import type { Invoice } from '@/lib/types';
import { format } from 'date-fns';
import { AddEditInvoiceDialog } from '@/components/accounting/add-edit-invoice-dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive';
} = {
  Paid: 'default',
  Pending: 'secondary',
  Overdue: 'destructive',
};

function InvoicesTable({
  invoices,
  onEdit,
  onDelete,
  type,
}: {
  invoices: Invoice[];
  onEdit: (invoice: Invoice) => void;
  onDelete: (invoiceId: string) => void;
  type: 'payable' | 'receivable';
}) {
  const partyHeader = type === 'payable' ? 'Supplier' : 'Customer';
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice ID</TableHead>
          <TableHead>{partyHeader}</TableHead>
          <TableHead>Issue Date</TableHead>
          <TableHead>Due Date</TableHead>
          <TableHead className="text-right">Amount</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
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
                  <DropdownMenuItem onClick={() => onEdit(invoice)}>
                    Edit Invoice
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() => onDelete(invoice.id)}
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
  );
}

export default function AccountingPage() {
  const [payable, setPayable] = useState<Invoice[]>(initialPayable);
  const [receivable, setReceivable] = useState<Invoice[]>(initialReceivable);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [invoiceToEdit, setInvoiceToEdit] = useState<Invoice | null>(null);
  const [activeTab, setActiveTab] = useState<'payable' | 'receivable'>('payable');

  const handleAdd = () => {
    setInvoiceToEdit(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (invoice: Invoice) => {
    setInvoiceToEdit(invoice);
    setIsDialogOpen(true);
  };

  const handleSave = (invoiceData: Omit<Invoice, 'id'>) => {
    const list = activeTab === 'payable' ? payable : receivable;
    const setList = activeTab === 'payable' ? setPayable : setReceivable;

    if (invoiceToEdit) {
      setList(
        list.map((i) => (i.id === invoiceToEdit.id ? { ...invoiceToEdit, ...invoiceData } : i))
      );
    } else {
      const newId = `${activeTab === 'payable' ? 'inv-p' : 'inv-r'}-${Date.now()}`;
      setList([{ ...invoiceData, id: newId }, ...list]);
    }
  };

  const handleDelete = (invoiceId: string) => {
     if (activeTab === 'payable') {
        setPayable(payable.filter(i => i.id !== invoiceId));
    } else {
        setReceivable(receivable.filter(i => i.id !== invoiceId));
    }
  }

  return (
    <div className="space-y-8">
      <AddEditInvoiceDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        onSave={handleSave}
        invoice={invoiceToEdit}
        type={activeTab}
      />
      <div>
        <h1 className="text-2xl font-bold">Accounting</h1>
        <p className="text-muted-foreground">
          Manage accounts payable and receivable.
        </p>
      </div>

      <Tabs defaultValue="payable" onValueChange={(value) => setActiveTab(value as any)}>
        <div className="flex items-center justify-between">
            <TabsList>
                <TabsTrigger value="payable">Accounts Payable</TabsTrigger>
                <TabsTrigger value="receivable">Accounts Receivable</TabsTrigger>
            </TabsList>
            <Button onClick={handleAdd}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Invoice
            </Button>
        </div>
        <TabsContent value="payable">
          <Card>
            <CardHeader>
              <CardTitle>Payable Invoices</CardTitle>
              <CardDescription>
                An overview of all outstanding and paid supplier invoices.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <InvoicesTable
                invoices={payable}
                onEdit={handleEdit}
                onDelete={handleDelete}
                type="payable"
              />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="receivable">
           <Card>
            <CardHeader>
              <CardTitle>Receivable Invoices</CardTitle>
              <CardDescription>
                An overview of all outstanding and paid customer invoices.
              </CardDescription>
            </CardHeader>
            <CardContent>
               <InvoicesTable
                invoices={receivable}
                onEdit={handleEdit}
                onDelete={handleDelete}
                type="receivable"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
