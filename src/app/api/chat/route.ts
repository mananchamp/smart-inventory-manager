import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export async function POST(req: Request) {
  try {
    const { messages, inventoryContext } = await req.json();

    const result = streamText({
      model: openai('gpt-4o'), // ChatGP2
      system: `You are ChatGP2, a highly intelligent AI assistant embedded directly into an Inventory Management App (Stockr). 
Your job is to answer the user's questions about their existing inventory, help them identify trends, or note if anything is low stock.
Do not make up data that is not in the system. Be concise, friendly, and helpful. 
Here is the current, real-time snapshot of the user's inventory database:
${JSON.stringify(inventoryContext, null, 2)}
`,
      messages: messages.filter((m: any) => m.role === 'user' || m.role === 'assistant'),
    });

    return result.toTextStreamResponse();
  } catch (err: any) {
    return new Response(err.message || 'Error', { status: 500 });
  }
}


