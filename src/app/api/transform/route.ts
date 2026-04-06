import Anthropic from '@anthropic-ai/sdk';
import { getModeById } from '@/lib/modes';
import { buildSystemPrompt } from '@/lib/prompts';
import { TransformRequest } from '@/lib/types';

const anthropic = new Anthropic();

export async function POST(request: Request) {
  const body: TransformRequest = await request.json();
  const { text, mode, intensity } = body;

  if (!text || !mode || !intensity) {
    return new Response('Missing required fields', { status: 400 });
  }

  const modeConfig = getModeById(mode);
  if (!modeConfig) {
    return new Response('Invalid mode', { status: 400 });
  }

  const systemPrompt = buildSystemPrompt(modeConfig, intensity);

  const stream = await anthropic.messages.stream({
    model: 'claude-sonnet-4-6',
    max_tokens: 4096,
    system: systemPrompt,
    messages: [{ role: 'user', content: text }],
  });

  const encoder = new TextEncoder();
  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(event.delta.text)}\n\n`)
          );
        }
      }
      controller.enqueue(encoder.encode('data: [DONE]\n\n'));
      controller.close();
    },
  });

  return new Response(readableStream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}
