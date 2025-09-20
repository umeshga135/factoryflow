'use server';

import { predictFailure, FailurePredictionInput, FailurePredictionOutput } from '@/ai/flows/failure-prediction';

export async function getFailurePrediction(input: FailurePredictionInput): Promise<FailurePredictionOutput> {
  try {
    const result = await predictFailure(input);
    return result;
  } catch (error) {
    console.error('Error in getFailurePrediction:', error);
    // In a real app, you'd want more robust error handling and logging.
    throw new Error('Failed to get prediction from AI model.');
  }
}
