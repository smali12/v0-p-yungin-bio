'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export function AIGen() {
  const [prompt, setPrompt] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('You are a professional music publicist helping to write artist bios.');
  const [response, setResponse] = useState<{ thinking?: string; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showThinking, setShowThinking] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError(null);
    setResponse(null);
    setShowThinking(false);

    try {
      const res = await fetch('/api/minimax', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, systemPrompt, maxTokens: 1500 }),
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate');
      }

      setResponse(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0d0d0d] border border-white/10 p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-2 h-2 bg-[#8B0000] animate-pulse" />
        <span className="text-[10px] tracking-[0.4em] text-white/40 font-bold uppercase">AI Generator</span>
      </div>

      <h3 className="font-horst text-white text-2xl mb-6">Bio Generator</h3>

      {/* System Prompt */}
      <div className="mb-6">
        <label className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold block mb-2">
          System Prompt
        </label>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          className="w-full bg-[#080808] border border-white/10 text-white/70 text-sm p-4 h-20 resize-none focus:outline-none focus:border-[#C9A84C] transition-colors"
          placeholder="Instructions for the AI..."
        />
      </div>

      {/* User Prompt */}
      <div className="mb-6">
        <label className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold block mb-2">
          Prompt
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full bg-[#080808] border border-white/10 text-white/70 text-sm p-4 h-32 resize-none focus:outline-none focus:border-[#C9A84C] transition-colors"
          placeholder="Write a short bio for P Yungin, a rapper from Baltimore..."
        />
      </div>

      {/* Generate Button */}
      <motion.button
        onClick={handleGenerate}
        disabled={loading || !prompt.trim()}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-[#8B0000] text-white font-bold py-4 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#a00000] transition-colors"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            GENERATING...
          </span>
        ) : (
          'GENERATE'
        )}
      </motion.button>

      {/* Error */}
      {error && (
        <div className="mt-6 p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Response */}
      {response && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6"
        >
          {/* Thinking Toggle */}
          {response.thinking && (
            <button
              onClick={() => setShowThinking(!showThinking)}
              className="text-[#C9A84C] text-xs tracking-[0.2em] uppercase font-bold mb-2 hover:text-[#d4b65c] transition-colors"
            >
              {showThinking ? '▼ Hide Thinking' : '▶ Show Thinking'}
            </button>
          )}

          {/* Thinking */}
          {response.thinking && showThinking && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-4 p-4 bg-[#080808] border border-[#C9A84C]/20 text-white/40 text-xs font-mono overflow-auto max-h-48"
            >
              <p className="text-[#C9A84C]/60 mb-2">Thinking Process:</p>
              {response.thinking}
            </motion.div>
          )}

          {/* Generated Text */}
          <div className="p-6 bg-[#080808] border border-white/10">
            <p className="text-white/70 text-sm leading-relaxed whitespace-pre-wrap">
              {response.text}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
