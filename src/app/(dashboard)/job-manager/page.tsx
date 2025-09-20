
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  PlusCircle,
  MoreHorizontal,
  Upload,
  Printer,
  Filter,
  Paperclip,
} from 'lucide-react';
import { format } from 'date-fns';
import { productionJobs as initialJobs } from '@/lib/job-manager-data';
import type { ProductionJob } from '@/lib/types';
import { AddEditJobDialog } from '@/components/job-manager/add-edit-job-dialog';
import { JobDetailDialog } from '@/components/job-manager/job-detail-dialog';

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | 'warning';
} = {
  'In Progress': 'default',
  Planned: 'secondary',
  Completed: 'outline',
  'On Hold': 'warning',
  Cancelled: 'destructive',
};

const priorityVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'warning';
} = {
  Urgent: 'destructive',
  High: 'warning',
  Medium: 'default',
  Low: 'secondary',
};

export default function JobManagerPage() {
  const [jobs, setJobs] = useState<ProductionJob[]>(initialJobs);
  const [isAddEditDialogOpen, setIsAddEditDialogOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState<ProductionJob | null>(null);
  const [jobToView, setJobToView] = useState<ProductionJob | null>(null);

  const handleAdd = () => {
    setJobToEdit(null);
    setIsAddEditDialogOpen(true);
  };

  const handleEdit = (job: ProductionJob) => {
    setJobToEdit(job);
    setIsAddEditDialogOpen(true);
  };

  const handleViewDetails = (job: ProductionJob) => {
    setJobToView(job);
    setIsDetailDialogOpen(true);
  };

  const handleDelete = (jobId: string) => {
    setJobs((prev) => prev.filter((job) => job.id !== jobId));
  };

  const handleSave = (job: ProductionJob) => {
    if (jobToEdit) {
      setJobs((prev) => prev.map((j) => (j.id === job.id ? job : j)));
    } else {
      const newJob = { ...job, id: `job-${Date.now()}` };
      setJobs((prev) => [newJob, ...prev]);
    }
  };

  return (
    <div className="space-y-8">
      <AddEditJobDialog
        isOpen={isAddEditDialogOpen}
        setIsOpen={setIsAddEditDialogOpen}
        onSave={handleSave}
        job={jobToEdit}
      />

      <JobDetailDialog
        isOpen={isDetailDialogOpen}
        setIsOpen={setIsDetailDialogOpen}
        job={jobToView}
      />
      
      <div>
        <h1 className="text-2xl font-bold">Production Job Manager</h1>
        <p className="text-muted-foreground">
          Oversee, schedule, and manage all production jobs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <CardTitle>All Jobs</CardTitle>
              <CardDescription>
                A comprehensive list of all production jobs.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Filter className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Filter jobs..." className="pl-8 w-40" />
              </div>
              <Input placeholder="Part number..." className="w-32" />
              <Input placeholder="Order..." className="w-32" />
              <Button variant="outline">
                <Paperclip className="mr-2 h-4 w-4" />
                Attachments
              </Button>
               <Button variant="outline">
                <Printer className="mr-2 h-4 w-4" />
                Print
              </Button>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Upload
              </Button>
              <Button onClick={handleAdd}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Job
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job #</TableHead>
                  <TableHead>Part #</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Current Operation</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.id} className="cursor-pointer" onClick={() => handleViewDetails(job)}>
                    <TableCell className="font-medium">{job.id}</TableCell>
                    <TableCell>{job.partNumber} rev {job.revision}</TableCell>
                    <TableCell>{job.quantity}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[job.jobStatus]}>
                        {job.jobStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={priorityVariants[job.jobPriority]}>
                        {job.jobPriority}
                      </Badge>
                    </TableCell>
                    <TableCell>{job.currentOperation}</TableCell>
                    <TableCell>{format(job.jobDue, 'PPP')}</TableCell>
                    <TableCell>{job.customerName}</TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => handleViewDetails(job)}>View Details</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEdit(job)}>Edit Job</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(job.id)}
                          >
                            Delete Job
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
