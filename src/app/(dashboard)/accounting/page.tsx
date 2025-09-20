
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PlusCircle, MoreHorizontal, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { accountsPayable, accountsReceivable, type Invoice } from '@/lib/accounting-data';
import { AddEditInvoiceDialog } from '@/components/accounting/add-edit-invoice-dialog';

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | 'warning';
} = {
  Paid: 'outline',
  Pending: 'secondary',
  Overdue: 'destructive',
};

function InvoiceTable({ 
  data, 
  type,
  onAdd,
  onEdit,
  onDelete
}: { 
  data: Invoice[], 
  type: 'payable' | 'receivable',
  onAdd: () => void,
  onEdit: (invoice: Invoice) => void,
  onDelete: (id: string) => void
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>{type === 'payable' ? 'Accounts Payable' : 'Accounts Receivable'}</CardTitle>
            <CardDescription>
            {type === 'payable' ? 'Manage invoices from suppliers.' : 'Manage invoices for customers.'}
            </CardDescription>
        </div>
        <Button onClick={onAdd}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Invoice
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>{type === 'payable' ? 'Supplier' : 'Customer'}</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">{invoice.id}</TableCell>
                <TableCell>{invoice.partyName}</TableCell>
                <TableCell>{format(invoice.issueDate, 'PPP')}</TableCell>
                <TableCell>{format(invoice.dueDate, 'PPP')}</TableCell>
                <TableCell className="text-right">${invoice.amount.toFixed(2)}</TableCell>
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
                      <DropdownMenuItem onClick={() => onEdit(invoice)}>Edit Invoice</DropdownMenuItem>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive" onClick={() => onDelete(invoice.id)}>Delete Invoice</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export default function AccountingPage() {
    const [apInvoices, setApInvoices] = useState<Invoice[]>(accountsPayable);
    const [arInvoices, setArInvoices] = useState<Invoice[]>(accountsReceivable);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [invoiceToEdit, setInvoiceToEdit] = useState<Invoice | null>(null);
    const [invoiceType, setInvoiceType] = useState<'payable' | 'receivable'>('payable');

    const handleAdd = (type: 'payable' | 'receivable') => {
        setInvoiceType(type);
        setInvoiceToEdit(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (invoice: Invoice, type: 'payable' | 'receivable') => {
        setInvoiceType(type);
        setInvoiceToEdit(invoice);
        setIsDialogOpen(true);
    };

    const handleDelete = (invoiceId: string, type: 'payable' | 'receivable') => {
        const updater = type === 'payable' ? setApInvoices : setArInvoices;
        updater(prev => prev.filter(inv => inv.id !== invoiceId));
    };

    const handleSave = (invoice: Invoice) => {
        const updater = invoiceType === 'payable' ? setApInvoices : setArInvoices;
        if (invoiceToEdit) {
            updater(prev => prev.map(i => i.id === invoice.id ? invoice : i));
        } else {
            const newId = `${invoiceType === 'payable' ? 'inv-p' : 'inv-r'}-${Date.now()}`;
            updater(prev => [{...invoice, id: newId}, ...prev]);
        }
    };

  return (
    <div className="space-y-8">
        <AddEditInvoiceDialog
            isOpen={isDialogOpen}
            setIsOpen={setIsDialogOpen}
            onSave={handleSave}
            invoice={invoiceToEdit}
            type={invoiceType}
        />
      <div>
        <h1 className="text-2xl font-bold">Accounting and Financials</h1>
        <p className="text-muted-foreground">
          Manage financial operations, including general ledger, accounts payable, and accounts receivable.
        </p>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="payable">Accounts Payable</TabsTrigger>
          <TabsTrigger value="receivable">Accounts Receivable</TabsTrigger>
          <TabsTrigger value="ledger">General Ledger</TabsTrigger>
          <TabsTrigger value="reports">Financial Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
           <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <span className="text-muted-foreground">$</span>
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">$45,231.89</div>
                <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Payables</CardTitle>
                <span className="text-muted-foreground">$</span>
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">$12,873.45</div>
                <p className="text-xs text-muted-foreground">Due in next 30 days</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
                <span className="text-muted-foreground">$</span>
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">$8,216.50</div>
                <p className="text-xs text-muted-foreground">+12% from last quarter</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Operating Margin</CardTitle>
                <span className="text-muted-foreground">%</span>
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">18.3%</div>
                <p className="text-xs text-muted-foreground">+1.2% from last month</p>
                </CardContent>
            </Card>
           </div>
        </TabsContent>
        <TabsContent value="payable">
          <InvoiceTable 
            data={apInvoices} 
            type="payable" 
            onAdd={() => handleAdd('payable')} 
            onEdit={(invoice) => handleEdit(invoice, 'payable')}
            onDelete={(id) => handleDelete(id, 'payable')}
          />
        </TabsContent>
        <TabsContent value="receivable">
          <InvoiceTable 
            data={arInvoices} 
            type="receivable"
            onAdd={() => handleAdd('receivable')}
            onEdit={(invoice) => handleEdit(invoice, 'receivable')}
            onDelete={(id) => handleDelete(id, 'receivable')}
          />
        </TabsContent>
        <TabsContent value="ledger">
          <Card>
            <CardHeader>
              <CardTitle>General Ledger</CardTitle>
              <CardDescription>A summary of all financial accounts.</CardDescription>
            </CardHeader>
            <CardContent>
              <p>General ledger functionality coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports">
            <Card>
                <CardHeader>
                    <CardTitle>Financial Reports</CardTitle>
                    <CardDescription>Generate and download financial statements.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Button variant="outline"><FileText className="mr-2"/> Income Statement</Button>
                    <Button variant="outline"><FileText className="mr-2"/> Balance Sheet</Button>
                    <Button variant="outline"><FileText className="mr-2"/> Cash Flow Statement</Button>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
