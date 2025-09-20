// This file uses server-side code, and should not be exposed to the client.
'use server';

/**
 * @fileOverview Predicts potential machine failures based on historical and real-time data.
 *
 * - predictFailure - A function that predicts machine failures.
 * - FailurePredictionInput - The input type for the predictFailure function.
 * - FailurePredictionOutput - The return type for the predictFailure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FailurePredictionInputSchema = z.object({
  machineData: z.string().describe('Historical and real-time data from the machine, including sensor readings, performance metrics, and error logs.'),
  maintenanceLogs: z.string().describe('Historical maintenance logs, including dates, types of maintenance, and parts replaced.'),
});
export type FailurePredictionInput = z.infer<typeof FailurePredictionInputSchema>;

const FailurePredictionOutputSchema = z.object({
  predictedFailure: z.string().describe('A description of the predicted failure, including the type of failure, the probability of failure, and the estimated time to failure.'),
  recommendedActions: z.string().describe('Recommended maintenance actions to prevent the predicted failure, including specific tasks, parts to replace, and schedule for maintenance.'),
});
export type FailurePredictionOutput = z.infer<typeof FailurePredictionOutputSchema>;

export async function predictFailure(input: FailurePredictionInput): Promise<FailurePredictionOutput> {
  return failurePredictionFlow(input);
}

const failurePredictionPrompt = ai.definePrompt({
  name: 'failurePredictionPrompt',
  input: {schema: FailurePredictionInputSchema},
  output: {schema: FailurePredictionOutputSchema},
  prompt: `You are an expert in predictive maintenance for industrial machinery.

  Analyze the provided machine data and maintenance logs to predict potential machine failures and recommend proactive maintenance actions.

  Machine Data:
  {{machineData}}

  Maintenance Logs:
  {{maintenanceLogs}}

  Based on this information, predict any potential machine failures, including the type of failure, the probability of failure, and the estimated time to failure. Also recommend maintenance actions to prevent the predicted failure, including specific tasks, parts to replace, and a schedule for maintenance.
  Be concise and specific, focusing on actionable insights for a maintenance engineer.
  `,
});

const failurePredictionFlow = ai.defineFlow(
  {
    name: 'failurePredictionFlow',
    inputSchema: FailurePredictionInputSchema,
    outputSchema: FailurePredictionOutputSchema,
  },
  async input => {
    const {output} = await failurePredictionPrompt(input);
    return output!;
  }
);
