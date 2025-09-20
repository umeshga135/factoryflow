import { AddMachineDialog } from "@/components/dashboard/add-machine-dialog";
import MachineOverviewTable from "@/components/dashboard/machine-overview-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function MachinesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Machines</h1>
          <p className="text-muted-foreground">
            Manage and monitor all factory machines.
          </p>
        </div>
        <AddMachineDialog />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Machines</CardTitle>
          <CardDescription>
            An overview of all machines in the factory.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MachineOverviewTable />
        </CardContent>
      </Card>
    </div>
  );
}
