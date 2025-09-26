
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
import { Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { WhiteboardData } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

export function Whiteboard({ data }: { data: WhiteboardData }) {
  return (
    <div className="border rounded-lg bg-card text-card-foreground shadow-sm">
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="text-lg font-semibold">Whiteboard</h2>
        <div className="flex items-center gap-4 text-sm">
            <span>Job Number: <Input readOnly value={data.jobNo} className="inline-block w-auto h-8 bg-muted" /></span>
            <span>Part Number: <Input readOnly value={data.partNumber} className="inline-block w-auto h-8 bg-muted" /></span>
             <span className="p-2 rounded-md bg-green-200 text-green-800 font-semibold">Status: {data.status}</span>
        </div>
      </div>
      <ScrollArea className="h-[calc(100vh-22rem)]">
        <Table>
            <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow>
                <TableHead rowSpan={2} className="text-center align-middle">Hour</TableHead>
                <TableHead colSpan={3} className="text-center">Hour</TableHead>
                <TableHead colSpan={2} className="text-center">Cumulative</TableHead>
                <TableHead rowSpan={2} className="text-center align-middle">Down-mins</TableHead>
                <TableHead rowSpan={2} className="text-center align-middle">Scrap</TableHead>
                <TableHead rowSpan={2} className="text-center align-middle w-[200px]">Notes</TableHead>
                <TableHead rowSpan={2}></TableHead>
            </TableRow>
            <TableRow>
                <TableHead className="text-center">Plan</TableHead>
                <TableHead className="text-center">Actual</TableHead>
                <TableHead className="text-center">%</TableHead>
                <TableHead className="text-center">Plan</TableHead>
                <TableHead className="text-center">Actual</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {data.hourlyProduction.map((row) => {
                const percentage = row.hour.plan > 0 ? (row.hour.actual / row.hour.plan) * 100 : 0;
                return (
                    <TableRow key={row.hour.hour}>
                        <TableCell className="text-center font-medium">{row.hour.hour}</TableCell>
                        <TableCell className="text-right">{row.hour.plan}</TableCell>
                        <TableCell className={cn("text-right", percentage < 100 ? "text-red-500" : "text-green-500")}>
                            {row.hour.actual}
                        </TableCell>
                        <TableCell className={cn("text-right", percentage < 100 ? "text-red-500" : "text-green-500")}>
                            {percentage.toFixed(1)}
                        </TableCell>
                        <TableCell className="text-right">{row.cumulative.plan}</TableCell>
                        <TableCell className="text-right">{row.cumulative.actual}</TableCell>
                        <TableCell className="text-right">{row.downMins}</TableCell>
                        <TableCell className="text-right">{row.scrap}</TableCell>
                        <TableCell><Input className="h-8" /></TableCell>
                        <TableCell>
                            <Button size="icon" className="h-7 w-7 bg-blue-500 hover:bg-blue-600">
                                <Check className="h-4 w-4" />
                            </Button>
                        </TableCell>
                    </TableRow>
                )
            })}
            </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
}
