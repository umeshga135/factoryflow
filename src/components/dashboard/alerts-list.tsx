import { alerts } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';

const severityClasses = {
  High: 'bg-destructive text-destructive-foreground',
  Medium: 'bg-accent text-accent-foreground',
  Low: 'bg-yellow-500 text-white',
};

export default function AlertsList() {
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
        </div>
      ))}
    </div>
  );
}
