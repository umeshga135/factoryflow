'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Cpu, AlertTriangle, Wrench, Loader2 } from 'lucide-react';
import { getFailurePrediction } from '@/app/actions/predict';
import type { FailurePredictionOutput } from '@/ai/flows/failure-prediction';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  machineData: z.string().min(50, 'Please provide detailed machine data.'),
  maintenanceLogs: z.string().min(50, 'Please provide detailed maintenance logs.'),
});

const defaultMachineData = `Sensor Readings:
- Temperature: Avg 85°C, Peak 95°C (last 24h)
- Vibration: 0.75g (increasing trend over last 3 days)
- Pressure: Fluctuating between 280-320 psi
- Power Consumption: 15% above normal

Performance Metrics:
- Cycle Time: Increased by 10%
- Error Rate: 5% (up from 1%)

Error Logs:
- Code 503: Torque overload fault (3 times in last 48h)
- Code 211: Communication timeout (frequent)`;

const defaultMaintenanceLogs = `Last 6 Months:
- 2023-11-15: Replaced main bearing (Part #B-123)
- 2024-01-20: Lubricated all joints
- 2024-02-10: Calibrated pressure sensors
- 2024-03-05: Inspected hydraulic system, no issues found
- 2024-04-01: Software update v2.3.1`;

export default function PredictiveMaintenancePage() {
  const [prediction, setPrediction] = useState<FailurePredictionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      machineData: defaultMachineData,
      maintenanceLogs: defaultMaintenanceLogs,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPrediction(null);
    try {
      const result = await getFailurePrediction(values);
      setPrediction(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not get a prediction. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8">
      <header className="flex items-center gap-4">
        <Bot className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Predictive Maintenance AI</h1>
          <p className="text-muted-foreground">
            Leverage AI to forecast machine failures and get maintenance recommendations.
          </p>
        </div>
      </header>
      
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Analyze Machine Health</CardTitle>
            <CardDescription>
              Input historical and real-time data to predict potential failures.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="machineData"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Machine Data</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste sensor readings, performance metrics, and error logs..."
                          className="h-48 resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="maintenanceLogs"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maintenance Logs</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste historical maintenance records..."
                          className="h-48 resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Cpu className="mr-2 h-4 w-4" />
                      Predict Failure
                    </>
                  )}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        <div className="space-y-8">
          {isLoading && (
            <Card className="flex flex-col items-center justify-center p-8 h-full">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-lg font-medium">AI is analyzing the data...</p>
                <p className="text-muted-foreground">This may take a moment.</p>
            </Card>
          )}

          {prediction && (
            <>
              <Card className="border-destructive bg-destructive/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    <span>Predicted Failure</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{prediction.predictedFailure}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-primary" />
                    <span>Recommended Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm whitespace-pre-wrap">{prediction.recommendedActions}</p>
                </CardContent>
              </Card>
            </>
          )}

           {!isLoading && !prediction && (
             <Card className="flex flex-col items-center justify-center p-8 h-full">
                <Bot className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-lg font-medium">Awaiting Analysis</p>
                <p className="text-muted-foreground text-center">Your AI prediction results will appear here.</p>
            </Card>
           )}
        </div>
      </div>
    </div>
  );
}
