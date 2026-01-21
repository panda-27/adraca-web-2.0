import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        // 1. Parse the incoming message
        const { messages } = await req.json();

        // Debug: Log that we're attempting to call OpenAI
        console.log('Chat API called with', messages.length, 'messages');

        // 2. Create the AI Stream
        const result = await streamText({
            model: openai('gpt-4o-mini'),
            messages,
            system: `You are the Adraca Sovereign Architect, an AI assistant for Adraca - a technology consultancy specializing in AI solutions. 
            Keep answers concise, professional, and helpful.`,
        });

        // 3. Return the stream (v3.x uses toAIStreamResponse)
        return result.toAIStreamResponse();
    } catch (error) {
        // Log the full error for debugging
        console.error('Chat API Error:', error);

        // Return a proper error response
        return new Response(
            JSON.stringify({
                error: 'Chat API failed',
                message: error instanceof Error ? error.message : 'Unknown error',
            }),
            {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            }
        );
    }
}
