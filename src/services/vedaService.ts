import { VEDA_SYSTEM_INSTRUCTION } from '../data/vedaKnowledge';

export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
}

export interface VedaResponse {
  content: string;
  error?: string;
}

const GEMINI_MODEL = 'gemini-2.5-flash';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

const FALLBACK_MESSAGE =
  'I am currently operating with limited connectivity. For immediate assistance with pricing, timelines, or project consultation, please connect directly with the VedVibes team via WhatsApp at +91 88825 26355 or by email at admin@vedvibes.com.';

export async function sendMessageToVeda(
  history: ChatMessage[],
  userMessage: string
): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey || apiKey === 'your_api_key_here') {
    return FALLBACK_MESSAGE;
  }

  // Limit context to the last 10 turns to avoid unbounded token growth.
  const recentHistory = history.slice(-10);

  const contents = [
    ...recentHistory.map((msg) => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    })),
    {
      role: 'user',
      parts: [{ text: userMessage }]
    }
  ];

  try {
    const response = await fetch(
      `${GEMINI_API_URL}/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: VEDA_SYSTEM_INSTRUCTION }]
          },
          contents,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 800
          }
        })
      }
    );

    if (!response.ok) {
      return FALLBACK_MESSAGE;
    }

    const data = await response.json();
    const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    return candidateText?.trim() || FALLBACK_MESSAGE;
  } catch {
    return FALLBACK_MESSAGE;
  }
}

