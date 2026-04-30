import { Anthropic } from '@anthropic-ai/sdk';

const MINIMAX_API_KEY = process.env.MINIMAX_API_KEY;

if (!MINIMAX_API_KEY) {
  throw new Error('MINIMAX_API_KEY environment variable is not set');
}

export const minimaxClient = new Anthropic({
  apiKey: MINIMAX_API_KEY,
  baseURL: 'https://api.minimax.io/anthropic',
});

export interface MiniMaxMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface MiniMaxResponse {
  thinking?: string;
  text: string;
}

export async function callMiniMax(
  prompt: string,
  systemPrompt: string = 'You are a helpful assistant.',
  maxTokens: number = 1000
): Promise<MiniMaxResponse> {
  const message = await minimaxClient.messages.create({
    model: 'MiniMax-M2.7',
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: prompt,
          },
        ],
      },
    ],
  });

  let thinking: string | undefined;
  let text: string = '';

  for (const block of message.content) {
    if (block.type === 'thinking') {
      thinking = block.thinking;
    } else if (block.type === 'text') {
      text += block.text;
    }
  }

  return { thinking, text };
}
