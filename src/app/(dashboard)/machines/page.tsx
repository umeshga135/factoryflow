import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";
import MachineOverviewTable from "@/components/dashboard/machine-overview-table";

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
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Machine
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Machines</CardTitle>
          <CardDescription>An overview of all machines in the factory.</CardDescription>
        </CardHeader>
        <CardContent>
          <MachineOverviewTable />
        </CardContent>
      </Card>
    </div>
  );
}
