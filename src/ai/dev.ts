
import { config } from 'dotenv';
config();
import * as cors from 'cors';

// Import your flows here
import '@/ai/flows/failure-prediction.ts';

// The following is template code that you can modify to fit your needs.
import { ai, defineFlow } from 'genkit';
import { express } from 'genkit/plugins';
import * as z from 'zod';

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

const allowedOrigins = ['http://localhost:9002'];
const corsOptions: cors.CorsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true,
    optionsSuccessStatus: 200
};

ai.use(
  express({
    middleware: [cors(corsOptions)],
  })
);
