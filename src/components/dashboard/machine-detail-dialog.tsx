'use client';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import type { Machine, Sensor } from '@/lib/types';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Thermometer,
  Gauge,
  Waves,
  Zap,
  Power,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface MachineDetailDialogProps {
  machine: Machine | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const statusVariants: {
  [key: string]: 'default' | 'secondary' | 'destructive' | 'outline';
} = {
  Running: 'default',
  Idle: 'secondary',
  Maintenance: 'outline',
  Error: 'destructive',
};

const sensorIcons: { [key: string]: React.ElementType } = {
  Temperature: Thermometer,
  Pressure: Gauge,
  Vibration: Waves,
  Flow: Zap,
  Power: Power,
};

const sensorStatusIcons: { [key: string]: React.ElementType } = {
  Normal: CheckCircle,
  Warning: AlertTriangle,
  Critical: XCircle,
};

const sensorStatusColors: { [key: string]: string } = {
  Normal: 'text-green-500',
  Warning: 'text-yellow-500',
  Critical: 'text-red-500',
};

export function MachineDetailDialog({
  machine,
  open,
  onOpenChange,
}: MachineDetailDialogProps) {
  if (!machine) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl">{machine.name}</DialogTitle>
          <DialogDescription>
            {machine.type} - {machine.location}
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto pr-4">
          <div className="md:col-span-1 space-y-6">
            <Card>
              <CardContent className="p-0">
                <Image
                  src={machine.image}
                  alt={machine.name}
                  width={600}
                  height={400}
                  className="rounded-t-lg object-cover"
                />
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold">Status</h3>
                    <Badge variant={statusVariants[machine.status]}>
                      {machine.status}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>HMI Parameters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Speed:</span>
                  <span className="font-medium">
                    {machine.hmiParameters.speed} units/min
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Temperature:</span>
                  <span className="font-medium">
                    {machine.hmiParameters.temperature}°C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Pressure:</span>
                  <span className="font-medium">
                    {machine.hmiParameters.pressure} psi
                  </span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>OEE</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Overall:</span>
                  <span className="font-bold text-primary">
                    {(machine.oee.overall * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Availability:</span>
                  <span className="font-medium">
                    {(machine.oee.availability * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Performance:</span>
                  <span className="font-medium">
                    {(machine.oee.performance * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Quality:</span>
                  <span className="font-medium">
                    {(machine.oee.quality * 100).toFixed(1)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Sensor Readings</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sensor</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {machine.sensors.map((sensor: Sensor) => {
                      const Icon = sensorIcons[sensor.type];
                      const StatusIcon = sensorStatusIcons[sensor.status];
                      return (
                        <TableRow key={sensor.id}>
                          <TableCell className="flex items-center gap-2">
                            {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
                            {sensor.name}
                          </TableCell>
                          <TableCell>
                            {sensor.value.toFixed(2)} {sensor.unit}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <StatusIcon
                                className={`h-4 w-4 ${
                                  sensorStatusColors[sensor.status]
                                }`}
                              />
                              <span
                                className={sensorStatusColors[sensor.status]}
                              >
                                {sensor.status}
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
