import { Bell } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { alerts } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const severityClasses = {
  High: 'bg-destructive',
  Medium: 'bg-accent',
  Low: 'bg-yellow-500',
};

export function Notifications() {
  const highPriorityAlerts = alerts.filter(a => a.severity === 'High').length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {highPriorityAlerts > 0 && (
            <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-xs text-destructive-foreground">
              {highPriorityAlerts}
            </span>
          )}
          <span className="sr-only">Toggle notifications</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>You have {alerts.length} unread messages.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
             <div className="flex flex-col gap-3 p-4 max-h-96 overflow-y-auto">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3">
                  <span className={`mt-1.5 h-2 w-2 rounded-full ${severityClasses[alert.severity]}`} />
                  <div className="grid gap-1">
                    <p className="text-sm font-medium leading-none">
                      {alert.machineName} - {alert.severity} Priority
                    </p>
                    <p className="text-sm text-muted-foreground">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
}
