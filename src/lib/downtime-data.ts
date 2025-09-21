
export interface DowntimeReason {
  reason: string;
  duration: number; // in minutes
  color: string;
}

export const downtimeReasons: DowntimeReason[] = [
  { reason: 'Unplanned Maintenance', duration: 120, color: 'hsl(var(--chart-1))' },
  { reason: 'Material Shortage', duration: 75, color: 'hsl(var(--chart-2))' },
  { reason: 'Operator Break', duration: 60, color: 'hsl(var(--chart-3))' },
  { reason: 'Tool Change', duration: 45, color: 'hsl(var(--chart-4))' },
  { reason: 'Quality Checks', duration: 30, color: 'hsl(var(--chart-5))' },
];

    