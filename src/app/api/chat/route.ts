// import { openai } from '@/lib/openai';
// import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // const result = await streamText({
  //   model: openai('gpt-4o'),
  //   system: 'You are Zylumine\'s AI Fashion Assistant. You help users find products, give style advice, and answer questions about the store. Your tone is helpful, stylish, and premium.',
  //   messages,
  // });

  // // return result.toDataStreamResponse();
  // return result.toTextStreamResponse();
}
