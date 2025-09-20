
'use client';

import { useState } from 'react';
import { format } from 'date-fns';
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
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, Printer, Paperclip } from 'lucide-react';
import { complianceRequirements as initialRequirements } from '@/lib/compliance-data';
import type { ComplianceRequirement, ComplianceStatus } from '@/lib/types';

const statusColors: Record<ComplianceStatus, string> = {
    'Complete, in compliance': 'bg-green-600 text-white',
    'Review In-Process': 'bg-orange-500 text-white',
    'Not Started': 'bg-gray-400 text-white',
};

const nextReviewColors = (date?: Date): string => {
    if (!date) return '';
    const today = new Date();
    if (date < today) return 'bg-red-200';
    return '';
}

function RequirementRow({ requirement, level = 0 }: { requirement: ComplianceRequirement; level?: number }) {
  const isParent = !!requirement.children && requirement.children.length > 0;
  const rowStyle = isParent ? { backgroundColor: 'hsl(var(--muted))', fontWeight: 'bold' } : {};
  const paddingLeft = `${level * 20}px`;

  return (
    <>
      <TableRow style={rowStyle}>
        <TableCell style={{ paddingLeft }}>{requirement.requirementNumber}</TableCell>
        <TableCell>{requirement.requirement}</TableCell>
        <TableCell>{requirement.fulfillmentNote}</TableCell>
        <TableCell>{requirement.lastReviewDate ? format(requirement.lastReviewDate, 'M/d/yyyy') : ''}</TableCell>
        <TableCell>
            {requirement.lastReviewStatus && (
                <Badge className={`${statusColors[requirement.lastReviewStatus]}`}>{requirement.lastReviewStatus}</Badge>
            )}
        </TableCell>
        <TableCell className={nextReviewColors(requirement.nextReviewDate)}>
            {requirement.nextReviewDate ? format(requirement.nextReviewDate, 'M/d/yyyy') : ''}
        </TableCell>
        <TableCell>{requirement.actions}</TableCell>
      </TableRow>
      {requirement.children?.map(child => (
        <RequirementRow key={child.id} requirement={child} level={level + 1} />
      ))}
    </>
  );
}

export default function CompliancePage() {
  const [requirements, setRequirements] = useState<ComplianceRequirement[]>(initialRequirements);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">IATF 16949 (Compliance Requirements)</h1>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <label htmlFor="req-no" className="text-sm">Requirement No</label>
                    <Input id="req-no" type="text" />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                    <label htmlFor="req" className="text-sm">Requirement</label>
                    <Input id="req" type="text" />
                </div>
            </div>
            <div className="flex items-end gap-2">
                <Button variant="link" className="p-0 h-auto">Hide Filters</Button>
                <Button variant="link" className="p-0 h-auto">Save As Default</Button>
                <Button>Search</Button>
            </div>
          </div>
          <div className="flex items-center gap-2 border-b pt-4 pb-2">
                <Button variant="outline" size="sm">Add</Button>
                <Button variant="outline" size="sm">Edit</Button>
                <Button variant="outline" size="sm">Copy</Button>
                <Button variant="outline" size="sm"><Printer className="h-4 w-4 mr-2"/>Print</Button>
                 <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                            <Paperclip className="h-4 w-4 mr-2"/>
                            Attachments
                            <ChevronDown className="h-4 w-4 ml-2"/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>View Attachments</DropdownMenuItem>
                        <DropdownMenuItem>Add Attachment</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" size="sm">Review</Button>
                <Button variant="outline" size="sm">Edit Compliance Standard</Button>
                <Button variant="outline" size="sm">Application Links</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">No</TableHead>
                <TableHead className="w-1/4">Requirement</TableHead>
                <TableHead className="w-1/2">Fulfillment Note</TableHead>
                <TableHead>Last Review Date</TableHead>
                <TableHead>Last Review Status</TableHead>
                <TableHead>Next Review</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requirements.map((req) => (
                <RequirementRow key={req.id} requirement={req} />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
