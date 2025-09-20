
'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { ProductionJob } from '@/lib/types';
import { format } from 'date-fns';
import { Separator } from '@/components/ui/separator';

interface JobDetailDialogProps {
  job: ProductionJob | null;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'outline' | 'warning';
} = {
  'In Progress': 'default',
  Planned: 'secondary',
  Completed: 'outline',
  'On Hold': 'warning',
  Cancelled: 'destructive',
  Released: 'default',
};

const priorityVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'warning';
} = {
  Urgent: 'destructive',
  High: 'warning',
  Medium: 'default',
  Low: 'secondary',
};

export function JobDetailDialog({ job, isOpen, setIsOpen }: JobDetailDialogProps) {
  if (!job) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Job: {job.id}</DialogTitle>
          <DialogDescription>
            Part: {job.partNumber} Rev {job.revision} for {job.customerName}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4 text-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-muted-foreground">Quantity</p>
              <p className="font-medium">{job.quantity}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Job Production</p>
              <p className="font-medium">{job.jobProduction}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Inventory Qty</p>
              <p className="font-medium">{job.inventoryQty}</p>
            </div>
             <div>
              <p className="text-muted-foreground">Job Allocation</p>
              <p className="font-medium">{job.jobAllocation}</p>
            </div>
          </div>
          <Separator />
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-muted-foreground">Job Status</p>
              <Badge variant={statusVariants[job.jobStatus]}>{job.jobStatus}</Badge>
            </div>
            <div>
              <p className="text-muted-foreground">Job Type</p>
              <p className="font-medium">{job.jobType}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Job Priority</p>
              <Badge variant={priorityVariants[job.jobPriority]}>{job.jobPriority}</Badge>
            </div>
             <div>
              <p className="text-muted-foreground">Current Operation</p>
              <p className="font-medium">{job.currentOperation}</p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-muted-foreground">Job Created</p>
                <p className="font-medium">{format(job.jobCreated, 'PPP')}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Start Date</p>
                <p className="font-medium">{format(job.startDate, 'PPP')}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Earliest Start</p>
                <p className="font-medium">{format(job.earliestStartDate, 'PPP')}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Scheduled Complete</p>
                <p className="font-medium">{format(job.schedJobComplete, 'PPP')}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Job Due</p>
                <p className="font-medium text-red-500">{format(job.jobDue, 'PPP')}</p>
              </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
