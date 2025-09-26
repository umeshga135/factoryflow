
'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Trash2, PlusSquare, Settings2 } from 'lucide-react';
import Link from 'next/link';
import { areaWorkcenters } from '@/lib/areas-data';
import type { AreaWorkcenter } from '@/lib/types';
import { format } from 'date-fns';

export default function AreasPage() {
  const [activeTab, setActiveTab] = useState('CookieDemo');

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Areas</h1>
      
      <div className="flex border-b">
        <div className="flex items-center gap-4">
            <button 
                onClick={() => setActiveTab('CookieDemo')}
                className={`py-2 px-4 text-sm font-medium ${activeTab === 'CookieDemo' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground'}`}
            >
                CookieDemo
            </button>
            <Button variant="ghost" size="sm">
                <PlusSquare className="mr-2 h-4 w-4"/>
                New Area
            </Button>
        </div>
      </div>
      
      <div>
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold">{activeTab} Overview</h2>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon"><Trash2 className="h-4 w-4"/></Button>
                <Button variant="ghost" size="icon"><PlusSquare className="h-4 w-4"/></Button>
                <Button variant="ghost" size="icon"><Settings2 className="h-4 w-4"/></Button>
            </div>
        </div>
        <div className="border rounded-lg overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Workcenter</TableHead>
                <TableHead>Workcenter Code</TableHead>
                <TableHead>Part Number</TableHead>
                <TableHead>Job Number</TableHead>
                <TableHead>Job Quantity</TableHead>
                <TableHead>Target Pc/Hr</TableHead>
                <TableHead>Produced</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>OEE</TableHead>
                <TableHead>Scrap Pcs</TableHead>
                <TableHead>Good %</TableHead>
                <TableHead>Machine Downtime</TableHead>
                <TableHead>Current Shift</TableHead>
                <TableHead>Time Loaded</TableHead>
                <TableHead>Calc Complete Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {areaWorkcenters.map((wc) => (
                <TableRow key={wc.workcenterCode}>
                  <TableCell>
                    <Link href={`/areas/CookieDemo/${wc.workcenter.toLowerCase()}`} className="text-primary underline font-medium">
                      {wc.workcenter}
                    </Link>
                  </TableCell>
                  <TableCell>{wc.workcenterCode}</TableCell>
                  <TableCell>{wc.partNumber}</TableCell>
                  <TableCell>{wc.jobNo}</TableCell>
                  <TableCell>{wc.jobQty}</TableCell>
                  <TableCell>{wc.targetPcHr}</TableCell>
                  <TableCell>{wc.produced}</TableCell>
                  <TableCell>{wc.target}</TableCell>
                  <TableCell>{wc.oee.toFixed(2)}</TableCell>
                  <TableCell>{wc.scrapPcs}</TableCell>
                  <TableCell>{wc.goodPercent.toFixed(2)}</TableCell>
                  <TableCell>{wc.machineDowntime.toFixed(2)}</TableCell>
                  <TableCell>{wc.currentShift}</TableCell>
                  <TableCell>{format(new Date(wc.timeLoaded), 'MM/dd HH:mm')}</TableCell>
                  <TableCell>{format(new Date(wc.calcCompleteTime), 'M/d/yy HH:mm')}</TableCell>
                  <TableCell>
                    <Badge className="bg-green-200 text-green-800 hover:bg-green-300">
                      {wc.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
