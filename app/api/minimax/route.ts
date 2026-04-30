import { NextRequest, NextResponse } from 'next/server';
import { callMiniMax } from '@/lib/minimax';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, systemPrompt, maxTokens } = body;

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    const response = await callMiniMax(
      prompt,
      systemPrompt || 'You are a helpful assistant.',
      maxTokens || 1000
    );

    return NextResponse.json(response);
  } catch (error) {
    console.error('MiniMax API error:', error);
    return NextResponse.json(
      { error: 'Failed to call MiniMax API' },
      { status: 500 }
    );
  }
}
