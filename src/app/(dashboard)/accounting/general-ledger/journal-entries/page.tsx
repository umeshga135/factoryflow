
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, CalendarIcon, Search, FileText } from 'lucide-react';
import Link from 'next/link';

const InputField = ({ label, id, children }: { label: string, id: string, children: React.ReactNode }) => (
    <div className="grid grid-cols-3 items-center gap-2">
        <Label htmlFor={id} className="text-right">{label}</Label>
        <div className="col-span-2">
            {children}
        </div>
    </div>
);

const DateInput = ({ id, defaultValue }: { id: string, defaultValue?: string }) => (
     <div className="relative">
        <Input id={id} defaultValue={defaultValue} className="pr-8" />
        <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
    </div>
);

const LookupInput = ({ id, defaultValue }: { id: string, defaultValue?: string }) => (
     <div className="relative">
        <Input id={id} defaultValue={defaultValue} className="pr-8" />
        <Search className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
    </div>
)

const searchResults = [
    {
        journalNo: '77',
        voucherNo: '',
        postDate: '7/15/2014',
        period: '07-2014',
        status: 'Booked',
        description: 'Accrue Advertising Expenses',
        amount: '1,291.51',
        memorized: '',
        reversed: '',
        doc: true
    }
]

export default function JournalEntriesPage() {
  const [showResults, setShowResults] = useState(false);

  const handleSearch = () => {
    setShowResults(true);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/accounting/general-ledger">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Journal Entries</h1>
          <p className="text-muted-foreground">
            Filter and search for journal entries.
          </p>
        </div>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader>
            <CardTitle className="text-center text-xl">Journal Entries</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                <div className="space-y-4">
                    <InputField label="Post Date From:" id="post-date-from"><DateInput id="post-date-from"/></InputField>
                    <InputField label="Post Date To:" id="post-date-to"><DateInput id="post-date-to"/></InputField>
                    <InputField label="Period Begin:" id="period-begin"><LookupInput id="period-begin" defaultValue="07-2014"/></InputField>
                    <InputField label="Period End:" id="period-end"><LookupInput id="period-end" defaultValue="10-2014"/></InputField>
                </div>
                 <div className="space-y-4">
                    <InputField label="Description:" id="description"><Input id="description"/></InputField>
                    <div className="grid grid-cols-3 items-center gap-2">
                        <Label htmlFor="journal-from" className="text-right">Journal No. From:</Label>
                        <Input id="journal-from" defaultValue="77"/>
                         <div className="flex items-center gap-2">
                             <Label htmlFor="journal-to">To:</Label>
                            <Input id="journal-to" defaultValue="77"/>
                        </div>
                    </div>
                     <div className="grid grid-cols-3 items-center gap-2">
                        <div/>
                        <div className="col-span-2 flex items-center gap-8">
                             <div className="flex items-center space-x-2">
                                <Checkbox id="memorized" />
                                <Label htmlFor="memorized" className="font-normal">Memorized</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="13th-period" />
                                <Label htmlFor="13th-period" className="font-normal">13th Period Only</Label>
                            </div>
                        </div>
                    </div>
                    <InputField label="Status:" id="status"><LookupInput id="status"/></InputField>
                </div>
                 <div className="md:col-span-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Label htmlFor="adjustment-entries">Period Adjustment Entries:</Label>
                        <Select defaultValue="include">
                            <SelectTrigger id="adjustment-entries" className="w-[120px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="include">Include</SelectItem>
                                <SelectItem value="exclude">Exclude</SelectItem>
                                <SelectItem value="only">Only</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <Button onClick={handleSearch}>Search</Button>
                </div>
            </div>
        </CardContent>
      </Card>
        
      {showResults && (
        <Card className="mt-4">
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Journal No</TableHead>
                            <TableHead>Voucher No</TableHead>
                            <TableHead>Post Date</TableHead>
                            <TableHead>Period</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead>Memorized</TableHead>
                            <TableHead>Reversed</TableHead>
                            <TableHead>Doc</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {searchResults.map((entry, index) => (
                            <TableRow key={index}>
                                <TableCell><Link href={`/accounting/general-ledger/journal-entries/${entry.journalNo}`} className="text-primary underline">{entry.journalNo}</Link></TableCell>
                                <TableCell>{entry.voucherNo}</TableCell>
                                <TableCell>{entry.postDate}</TableCell>
                                <TableCell>{entry.period}</TableCell>
                                <TableCell>{entry.status}</TableCell>
                                <TableCell>{entry.description}</TableCell>
                                <TableCell className="text-right">{entry.amount}</TableCell>
                                <TableCell>{entry.memorized}</TableCell>
                                <TableCell>{entry.reversed}</TableCell>
                                <TableCell className="flex items-center gap-2">
                                    {entry.doc && <FileText className="h-4 w-4 text-muted-foreground cursor-pointer" />}
                                    <Checkbox />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
