import { Activity, AlertTriangle, CheckCircle, Factory, Gauge } from 'lucide-react';
import { machines } from '@/lib/data';
import StatsCard from '@/components/dashboard/stats-card';
import OEETrendsChart from '@/components/dashboard/oee-trends-chart';
import MachineStatusChart from '@/components/dashboard/machine-status-chart';
import AlertsList from '@/components/dashboard/alerts-list';
import MachineOverviewTable from '@/components/dashboard/machine-overview-table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export default function DashboardPage() {
  const totalMachines = machines.length;
  const runningMachines = machines.filter(m => m.status === 'Running').length;
  const avgOEE = (machines.reduce((acc, m) => acc + m.oee.overall, 0) / totalMachines * 100).toFixed(1);
  const highAlerts = machines.flatMap(m => m.sensors).filter(s => s.status === 'Critical').length;
  
  return (
    <div className="grid gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Machines" value={totalMachines} icon={<Factory className="h-4 w-4 text-muted-foreground" />} description="All registered machines" />
        <StatsCard title="Machines Running" value={runningMachines} icon={<Activity className="h-4 w-4 text-muted-foreground" />} description={`${((runningMachines/totalMachines)*100).toFixed(0)}% of total`} />
        <StatsCard title="Average OEE" value={`${avgOEE}%`} icon={<Gauge className="h-4 w-4 text-muted-foreground" />} description="Overall equipment effectiveness" />
        <StatsCard title="Critical Alerts" value={highAlerts} icon={<AlertTriangle className="h-4 w-4 text-muted-foreground" />} description="Require immediate attention" />
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>OEE Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <OEETrendsChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Machine Status</CardTitle>
          </CardHeader>
          <CardContent>
            <MachineStatusChart />
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Machine Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <MachineOverviewTable />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <AlertsList />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
