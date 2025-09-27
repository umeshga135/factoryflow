
import { alerts as mockAlerts } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '../ui/button';
import { Alert, Alert as TAlert } from '@/lib/types';

const severityClasses = {
  High: 'bg-destructive text-destructive-foreground',
  Medium: 'bg-accent text-accent-foreground',
  Low: 'bg-yellow-500 text-white',
};

interface AlertsListProps {
  alerts: TAlert[];
  onDismiss: (alertId: string) => void;
}

export default function AlertsList({ alerts, onDismiss }: AlertsListProps) {
  const sortedAlerts = [...alerts].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
      {sortedAlerts.map(alert => (
        <div key={alert.id} className="flex items-start gap-3">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${severityClasses[alert.severity]}`}
            >
              {alert.severity.charAt(0)}
            </span>
          <div className="flex-1">
            <p className="text-sm font-medium">{alert.machineName}</p>
            <p className="text-sm text-muted-foreground">{alert.message}</p>
            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
            </p>
          </div>
           <Button variant="ghost" size="sm" onClick={() => onDismiss(alert.id)}>Dismiss</Button>
        </div>
      ))}
    </div>
  );
}
