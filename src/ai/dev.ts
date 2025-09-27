import { config } from 'dotenv';
config();

// Import your flows here
import '@/ai/flows/failure-prediction.ts';

// The following is template code that you can modify to fit your needs.
import { ai, defineFlow } from 'genkit';
import { express } from 'genkit/plugins';
import * as z from 'zod';
import cors from 'cors';

// Important: Data Connect requires its flows to be imported to be registered.
import '../dataconnect/example/accounts';

const helloFlow = defineFlow(
  {
    name: 'helloFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (name) => {
    const { text } = await ai.generate({
      prompt: `You are a friendly AI assistant. Say hello to ${name}.`,
    });
    return text;
  }
);

ai.flow('hello', helloFlow);

ai.use(
  express({
    // Handle CORS, more options here: https://github.com/expressjs/cors
    cors: cors({
        origin: 'http://localhost:9002'
    }),
  })
);
