
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, CalendarIcon, Search, HelpCircle, Copy, Printer, Trash2, Plus, Flame } from 'lucide-react';
import Link from 'next/link';

const initialLines = [
    { id: 1, accountNo: '601000-0000-000', accountingJob: '', description: 'Advertising Expense', debit: '1,291.51', credit: '0.00', eurDebit: '1,000.00', eurCredit: '0.00' },
    { id: 2, accountNo: '230000-0000-000', accountingJob: '', description: 'Accrued Expenses', debit: '0.00', credit: '1,291.51', eurDebit: '0.00', eurCredit: '1,000.00' },
];

const FormField = ({ label, children, id, help = true }: { label: string, children: React.ReactNode, id: string, help?: boolean }) => (
    <div className="flex items-center gap-2">
        <Label htmlFor={id} className="text-right w-24">{label}</Label>
        <div className="relative flex-1">
            {children}
            {help && <HelpCircle className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />}
        </div>
    </div>
);

const LookupInput = ({ id, value, icon }: { id: string, value: string, icon?: React.ReactNode }) => (
    <div className="relative">
        <Input id={id} defaultValue={value} />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground">
            {icon || <Search />}
        </div>
    </div>
);

export default function JournalEntryDetailPage({ params }: { params: { id: string }}) {
  const [lines, setLines] = useState(initialLines);

  const handleAddRow = () => {
    const newId = lines.length > 0 ? Math.max(...lines.map(l => l.id)) + 1 : 1;
    setLines([...lines, { id: newId, accountNo: '', accountingJob: '', description: '', debit: '0.00', credit: '0.00', eurDebit: '0.00', eurCredit: '0.00' }]);
  }

  const handleDeleteRow = (id: number) => {
    setLines(lines.filter(line => line.id !== id));
  }

  const handleInputChange = (id: number, field: keyof typeof lines[0], value: string) => {
    setLines(lines.map(line => line.id === id ? { ...line, [field]: value } : line));
  }
  
  const totalDebit = lines.reduce((acc, line) => acc + parseFloat(line.debit.replace(/,/g, '')), 0).toFixed(2);
  const totalCredit = lines.reduce((acc, line) => acc + parseFloat(line.credit.replace(/,/g, '')), 0).toFixed(2);
  const totalEurDebit = lines.reduce((acc, line) => acc + parseFloat(line.eurDebit.replace(/,/g, '')), 0).toFixed(2);
  const totalEurCredit = lines.reduce((acc, line) => acc + parseFloat(line.eurCredit.replace(/,/g, '')), 0).toFixed(2);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/accounting/general-ledger/journal-entries">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <h1 className="text-2xl font-bold flex items-center gap-2">
            Journal Entry {params.id}
            <Copy className="h-5 w-5 text-muted-foreground cursor-pointer"/>
            <Printer className="h-5 w-5 text-muted-foreground cursor-pointer"/>
        </h1>
      </div>

      <Card>
        <CardContent className="p-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4">
                <div className="space-y-2">
                    <FormField id="post-date" label="Post Date:">
                        <div className="relative">
                            <Input id="post-date" defaultValue="7/15/2014" className="pr-8"/>
                            <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                    </FormField>
                     <FormField id="period" label="Period:">
                        <LookupInput id="period" value="07-2014" />
                    </FormField>
                    <FormField id="reversing-period" label="Reversing Period:">
                        <LookupInput id="reversing-period" value="" icon={<Flame className="text-orange-500"/>} />
                    </FormField>
                     <FormField id="13th-period" label="13th Period:" help={false}>
                        <Checkbox />
                    </FormField>
                </div>
                 <div className="space-y-2">
                     <FormField id="status" label="Status:">
                        <Select defaultValue="booked">
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent><SelectItem value="booked">Booked</SelectItem></SelectContent>
                        </Select>
                    </FormField>
                    <FormField id="description" label="Description:">
                        <Input id="description" defaultValue="Accrue Advertising Expenses" />
                    </FormField>
                    <FormField id="note" label="Note:">
                        <Input id="note" />
                    </FormField>
                 </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 items-end">
                <div className="space-y-2">
                    <FormField id="currency" label="Currency:">
                        <LookupInput id="currency" value="EUR" />
                    </FormField>
                     <FormField id="exchange-rate" label="Exchange Rate:">
                        <Input id="exchange-rate" defaultValue="0.774289995" />
                    </FormField>
                </div>
                 <div>
                    <p className="text-sm text-muted-foreground">Created: 9/11/14 12:22 PM Suchoski, Carl</p>
                 </div>
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted">
                  <TableHead className="w-[200px]">Account No</TableHead>
                  <TableHead className="w-[150px]">Accounting Job</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right w-[120px]">Debit</TableHead>
                  <TableHead className="text-right w-[120px]">Credit</TableHead>
                  <TableHead className="text-right w-[120px]">EUR Debit</TableHead>
                  <TableHead className="text-right w-[120px]">EUR Credit</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lines.map(line => (
                  <TableRow key={line.id}>
                    <TableCell><LookupInput id={`acc-no-${line.id}`} value={line.accountNo} /></TableCell>
                    <TableCell><LookupInput id={`acc-job-${line.id}`} value={line.accountingJob} /></TableCell>
                    <TableCell><Input value={line.description} onChange={(e) => handleInputChange(line.id, 'description', e.target.value)}/></TableCell>
                    <TableCell><Input className="text-right" value={line.debit} onChange={(e) => handleInputChange(line.id, 'debit', e.target.value)} /></TableCell>
                    <TableCell><Input className="text-right" value={line.credit} onChange={(e) => handleInputChange(line.id, 'credit', e.target.value)} /></TableCell>
                    <TableCell><Input className="text-right" value={line.eurDebit} onChange={(e) => handleInputChange(line.id, 'eurDebit', e.target.value)} /></TableCell>
                    <TableCell><Input className="text-right" value={line.eurCredit} onChange={(e) => handleInputChange(line.id, 'eurCredit', e.target.value)} /></TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => handleDeleteRow(line.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
        <div className="p-4 border-t space-y-2">
            <Button variant="link" size="sm" className="p-0 h-auto" onClick={handleAddRow}>
              <Plus className="mr-2 h-4 w-4" />
              Add Row
            </Button>
            <div className="flex justify-end gap-4">
                <div className="flex items-center gap-2">
                    <Input readOnly value={totalDebit} className="w-32 text-right font-bold bg-muted" />
                    <Input readOnly value={totalCredit} className="w-32 text-right font-bold bg-muted" />
                    <Input readOnly value={totalEurDebit} className="w-32 text-right font-bold bg-muted" />
                    <Input readOnly value={totalEurCredit} className="w-32 text-right font-bold bg-muted" />
                    <div className="w-[50px]"></div>
                </div>
            </div>
             <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline">Save</Button>
                <Button>Post Journal Entry</Button>
            </div>
        </div>
      </Card>
    </div>
  );
}
