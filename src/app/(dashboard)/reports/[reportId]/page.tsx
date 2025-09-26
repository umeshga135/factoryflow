
'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
    Search,
    ChevronDown,
    Printer
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { DateRangePicker } from '@/components/shared/date-range-picker';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

function ReportContent() {
  const searchParams = useSearchParams();
  const reportName = searchParams.get('name') || 'New Report';

  const LabeledInput = ({ label, id }: { label: string, id: string }) => (
      <div className="space-y-1">
          <Label htmlFor={id}>{label}</Label>
          <div className="flex">
              <Input id={id} />
              <Button variant="outline" size="icon" className="ml-1">
                  <Search className="h-4 w-4"/>
              </Button>
          </div>
      </div>
  )

  return (
    <div className="flex flex-col h-full space-y-4">
        <div className="flex items-center gap-4">
             <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-xl font-bold p-2">
                    {reportName}
                    <ChevronDown className="h-5 w-5 ml-2" />
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                <DropdownMenuItem>Switch Report</DropdownMenuItem>
                <DropdownMenuItem>Manage Reports</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>

        <Card>
            <CardContent className="p-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                        <Label>Date *</Label>
                        <DateRangePicker />
                    </div>
                    <LabeledInput label="Workcenter Group" id="workcenter-group"/>
                    <LabeledInput label="Workcenter" id="workcenter"/>
                    <LabeledInput label="Building" id="building"/>
                    <LabeledInput label="Workcenter Type" id="workcenter-type"/>
                    <LabeledInput label="Department" id="department"/>
                    <LabeledInput label="Part Status" id="part-status"/>
                    <LabeledInput label="Shift" id="shift"/>
                    <LabeledInput label="Part No" id="part-no"/>
                    <LabeledInput label="Area" id="area"/>
                    <LabeledInput label="Master" id="master"/>
                    <div className="space-y-1">
                         <Label htmlFor="sort">Sort</Label>
                         <Select defaultValue="workcenter">
                            <SelectTrigger id="sort">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="workcenter">Workcenter</SelectItem>
                                <SelectItem value="part">Part</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="standard-rate" />
                            <Label htmlFor="standard-rate" className="font-normal">Standard Rate</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="show-part-data" defaultChecked />
                            <Label htmlFor="show-part-data" className="font-normal">Show Part Data</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="group-by-shift" />
                            <Label htmlFor="group-by-shift" className="font-normal">Group By Shift</Label>
                        </div>
                    </div>
                     <div className="flex items-center gap-2">
                        <Button variant="link" size="sm">Hide Filters</Button>
                        <Button variant="link" size="sm">Save As Default</Button>
                        <Button>Search</Button>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm"><Printer className="h-4 w-4 mr-2"/>Print</Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                                Export As
                                <ChevronDown className="h-4 w-4 ml-2"/>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                            <DropdownMenuItem>PDF</DropdownMenuItem>
                            <DropdownMenuItem>Excel</DropdownMenuItem>
                            <DropdownMenuItem>CSV</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="overflow-x-auto border rounded-md">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted">
                                <TableHead>Part</TableHead>
                                <TableHead>Workcenter</TableHead>
                                <TableHead>Good Qty</TableHead>
                                <TableHead>Rejected Qty</TableHead>
                                <TableHead>Scrap Qty</TableHead>
                                <TableHead>Operating Hrs</TableHead>
                                <TableHead>Plan Hrs</TableHead>
                                <TableHead>Availability</TableHead>
                                <TableHead>Performance</TableHead>
                                <TableHead>Quality</TableHead>
                                <TableHead>OEE</TableHead>
                                <TableHead>Downtime Reasons</TableHead>
                                <TableHead>Downtime</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell colSpan={13} className="text-center text-muted-foreground py-12">
                                    Type your search criteria above, then press Search to find matching items.
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}

export default function ReportPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ReportContent />
        </Suspense>
    )
}
