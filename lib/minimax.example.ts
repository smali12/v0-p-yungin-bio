/**
 * MiniMax Integration Example
 * 
 * This file demonstrates how to use the MiniMax API with the Anthropic SDK.
 * 
 * Setup:
 * 1. Copy .env.local.example to .env.local
 * 2. Add your MiniMax API key to MINIMAX_API_KEY
 * 
 * API Key format: sk-cp-xxxxxxxxxxxxx
 */

import { callMiniMax } from './minimax';

// Example: Basic text generation
async function example() {
  const response = await callMiniMax(
    'Hi, how are you?',
    'You are a helpful assistant.'
  );

  console.log('Thinking:', response.thinking);
  console.log('Text:', response.text);
}

// Example: Music-related query (fitting for a musician's EPK)
async function musicQuery() {
  const response = await callMiniMax(
    'Write a short bio for an R&B artist from Baltimore.',
    'You are a professional music publicist.'
  );

  console.log('Bio:', response.text);
}
