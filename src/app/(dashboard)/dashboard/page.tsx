
'use client';

import { useState, useMemo, useEffect } from 'react';
import { Activity, AlertTriangle, CheckCircle, Factory, Gauge, Package, DollarSign, Percent, Target, Edit, PlusCircle } from 'lucide-react';
import { plants as allPlants, regions as allRegions } from '@/lib/data';
import type { Machine, Plant, Region, Alert } from '@/lib/types';
import StatsCard from '@/components/dashboard/stats-card';
import OEETrendsChart from '@/components/dashboard/oee-trends-chart';
import MachineStatusChart from '@/components/dashboard/machine-status-chart';
import AlertsList from '@/components/dashboard/alerts-list';
import MachineOverviewTable from '@/components/dashboard/machine-overview-table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import ProductionSummaryChart from '@/components/dashboard/production-summary-chart';
import ProductionCostChart from '@/components/dashboard/production-cost-chart';
import ProductionWastageChart from '@/components/dashboard/production-wastage-chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import DowntimeReasonChart from '@/components/dashboard/downtime-reason-chart';
import { AddWidgetDialog } from '@/components/dashboard/add-widget-dialog';
import { firestore } from '@/lib/firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { deleteAlert } from '@/app/actions/machines';


const TargetActualChart = ({ target }: { target: number }) => {
    const actual = 1120; // Example actual value
    const chartData = [
        { name: 'Production', target, actual },
    ];
    const chartConfig = {
        target: { label: 'Target', color: 'hsl(var(--chart-2))' },
        actual: { label: 'Actual', color: 'hsl(var(--primary))' },
    };

    return (
        <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 10 }}>
                    <CartesianGrid horizontal={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" hide />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Bar dataKey="target" fill="var(--color-target)" radius={4} />
                    <Bar dataKey="actual" fill="var(--color-actual)" radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
};


export default function DashboardPage() {
  const [regions, setRegions] = useState<Region[]>([]);
  const [plants, setPlants] = useState<Plant[]>([]);
  const [machines, setMachines] = useState<Machine[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedPlant, setSelectedPlant] = useState<string>('all');
  const [selectedMachine, setSelectedMachine] = useState<string>('all');
  const [selectedShift, setSelectedShift] = useState<string>('all');
  const [target, setTarget] = useState(1000);
  const [isEditingTarget, setIsEditingTarget] = useState(false);
  const [newTarget, setNewTarget] = useState(target);
  const { toast } = useToast();
  const [isAddWidgetDialogOpen, setIsAddWidgetDialogOpen] = useState(false);

  useEffect(() => {
    const unsubRegions = onSnapshot(collection(firestore, 'regions'), (snap) => {
        setRegions(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Region)));
    });
    const unsubPlants = onSnapshot(collection(firestore, 'plants'), (snap) => {
        setPlants(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Plant)));
    });
    const unsubMachines = onSnapshot(collection(firestore, 'machines'), (snap) => {
        setMachines(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Machine)));
    });
     const unsubAlerts = onSnapshot(collection(firestore, 'alerts'), (snap) => {
      setAlerts(snap.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          timestamp: data.timestamp.toDate(), // Convert Firestore Timestamp to Date
        } as Alert;
      }));
    });

    return () => {
        unsubRegions();
        unsubPlants();
        unsubMachines();
        unsubAlerts();
    }
  }, []);
  
  const filteredPlants = useMemo(() => {
    if (selectedRegion === 'all') return plants;
    return plants.filter(p => p.regionId === selectedRegion);
  }, [selectedRegion, plants]);

  const filteredMachines = useMemo(() => {
    let currentMachines = machines;
    if (selectedRegion !== 'all') {
      const plantIdsInRegion = plants.filter(p => p.regionId === selectedRegion).map(p => p.id);
      currentMachines = currentMachines.filter(m => plantIdsInRegion.includes(m.plantId));
    }
    if (selectedPlant !== 'all') {
      currentMachines = currentMachines.filter(m => m.plantId === selectedPlant);
    }
    if (selectedMachine !== 'all') {
      currentMachines = currentMachines.filter(m => m.id === selectedMachine);
    }
    return currentMachines;
  }, [selectedRegion, selectedPlant, selectedMachine, machines, plants]);
  
  const totalMachines = filteredMachines.length;
  const runningMachines = filteredMachines.filter(m => m.status === 'Running').length;
  const avgOEE = totalMachines > 0 ? (filteredMachines.reduce((acc, m) => acc + m.oee.overall, 0) / totalMachines * 100).toFixed(1) : '0.0';
  
  const highAlerts = alerts.filter(a => {
    const machine = machines.find(m => m.id === a.machineId);
    if (!machine) return false;

    let inFilter = true;
    if (selectedRegion !== 'all' && machine.plantId) {
        const plant = plants.find(p => p.id === machine.plantId);
        if (!plant || plant.regionId !== selectedRegion) {
            inFilter = false;
        }
    }
    if (selectedPlant !== 'all' && machine.plantId !== selectedPlant) {
        inFilter = false;
    }
     if (selectedMachine !== 'all' && machine.id !== selectedMachine) {
        inFilter = false;
    }

    return a.severity === 'High' && inFilter;
  }).length;
  
  const handleSaveTarget = () => {
    setTarget(newTarget);
    setIsEditingTarget(false);
    toast({
        title: 'Target Updated',
        description: `New production target set to ${newTarget} units.`,
    });
  };

  const handleRegionChange = (regionId: string) => {
    setSelectedRegion(regionId);
    setSelectedPlant('all');
    setSelectedMachine('all');
  }

  const handlePlantChange = (plantId: string) => {
    setSelectedPlant(plantId);
    setSelectedMachine('all');
  }

  const handleAddWidget = (widget: any) => {
    toast({
        title: 'Widget Added',
        description: `The ${widget.name} widget has been added to your dashboard.`,
    })
  }

  const handleDismissAlert = async (alertId: string) => {
    try {
        await deleteAlert(alertId);
        toast({
            title: 'Alert Dismissed',
            description: 'The alert has been removed from the list.',
        });
    } catch (error) {
         toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to dismiss the alert.',
        });
    }
  }

  return (
    <div className="grid gap-4 md:gap-8 relative">
        <AddWidgetDialog isOpen={isAddWidgetDialogOpen} setIsOpen={setIsAddWidgetDialogOpen} onAddWidget={handleAddWidget} />
        <Card>
            <CardContent className="p-4 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Region</label>
                    <Select value={selectedRegion} onValueChange={handleRegionChange}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Region" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Regions</SelectItem>
                            {regions.map(region => (
                                <SelectItem key={region.id} value={region.id}>{region.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Plant</label>
                    <Select value={selectedPlant} onValueChange={handlePlantChange} disabled={selectedRegion === 'all' && plants.length === 0}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Plant" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Plants</SelectItem>
                            {filteredPlants.map(plant => (
                                <SelectItem key={plant.id} value={plant.id}>{plant.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Machine</label>
                    <Select value={selectedMachine} onValueChange={setSelectedMachine}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Machine" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Machines</SelectItem>
                            {filteredMachines.map(machine => (
                                <SelectItem key={machine.id} value={machine.id}>{machine.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex items-center gap-2">
                    <label className="text-sm font-medium">Shift</label>
                    <Select value={selectedShift} onValueChange={setSelectedShift}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Shift" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Day</SelectItem>
                            <SelectItem value="shift1">Shift 1 (6am-2pm)</SelectItem>
                            <SelectItem value="shift2">Shift 2 (2pm-10pm)</SelectItem>
                            <SelectItem value="shift3">Shift 3 (10pm-6am)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="flex-1" />
                <div className="flex items-center gap-2">
                   {isEditingTarget ? (
                     <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Set Daily Target:</label>
                        <Input type="number" value={newTarget} onChange={(e) => setNewTarget(Number(e.target.value))} className="w-24" />
                        <Button onClick={handleSaveTarget} size="sm">Save</Button>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <p className="text-sm">Daily Target: <span className="font-bold">{target}</span></p>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => { setIsEditingTarget(true); setNewTarget(target);}}>
                            <Edit className="h-4 w-4"/>
                        </Button>
                    </div>
                )}
                </div>
            </CardContent>
        </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Machines" value={totalMachines} icon={<Factory className="h-4 w-4 text-muted-foreground" />} description="Selected machines" />
        <StatsCard title="Machines Running" value={runningMachines} icon={<Activity className="h-4 w-4 text-muted-foreground" />} description={totalMachines > 0 ? `${((runningMachines/totalMachines)*100).toFixed(0)}% of total` : 'N/A'} />
        <StatsCard title="Average OEE" value={`${avgOEE}%`} icon={<Gauge className="h-4 w-4 text-muted-foreground" />} description="Overall equipment effectiveness" />
        <StatsCard title="Critical Alerts" value={highAlerts} icon={<AlertTriangle className="h-4 w-4 text-muted-foreground" />} description="Require immediate attention" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle>Production Count</CardTitle>
            </CardHeader>
            <CardContent>
                <ProductionSummaryChart target={target} />
            </CardContent>
        </Card>
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle>Production Cost</CardTitle>
            </CardHeader>
            <CardContent>
                <ProductionCostChart />
            </CardContent>
        </Card>
        <Card className="lg:col-span-1">
            <CardHeader>
                <CardTitle>Wastage Details</CardTitle>
            </CardHeader>
            <CardContent>
                <ProductionWastageChart />
            </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>OEE Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <OEETrendsChart machines={filteredMachines}/>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Machine Status</CardTitle>
          </CardHeader>
          <CardContent>
            <MachineStatusChart machines={filteredMachines} />
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Machine Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <MachineOverviewTable machines={filteredMachines} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Downtime Reason Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <DowntimeReasonChart />
          </CardContent>
        </Card>
      </div>
       <div className="grid gap-4 md:gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Machine Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <MachineOverviewTable machines={filteredMachines} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Active Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <AlertsList alerts={alerts} onDismiss={handleDismissAlert} />
          </CardContent>
        </Card>
      </div>
      <div className="fixed bottom-8 right-8">
            <Button size="icon" className="rounded-full h-14 w-14 shadow-lg" onClick={() => setIsAddWidgetDialogOpen(true)}>
                <PlusCircle className="h-7 w-7"/>
            </Button>
      </div>
    </div>
  );
}