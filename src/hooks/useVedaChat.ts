import { useState, useEffect } from 'react';
import type { ChatMessage } from '../services/vedaService';
import { sendMessageToVeda } from '../services/vedaService';

const STORAGE_KEY = 'vedvibes_veda_chat';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'veda-welcome',
  role: 'assistant',
  content:
    'Hello! I am Veda, your AI Digital Strategist at VedVibes. How can I help with your website, custom software, mobile app, or SEO goals today?',
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
};

function readStoredMessages(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [INITIAL_MESSAGE];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [INITIAL_MESSAGE];
  } catch {
    return [INITIAL_MESSAGE];
  }
}

function writeStoredMessages(messages: ChatMessage[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // Continue cleanly if storage quota is exceeded or access is restricted.
  }
}

export function useVedaChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(readStoredMessages);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    writeStoredMessages(messages);
  }, [messages]);

  const sendMessage = async (rawText: string): Promise<void> => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    setError(null);

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setIsLoading(true);

    try {
      const reply = await sendMessageToVeda(messages, text);
      const assistantMessage: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...nextMessages, assistantMessage]);
    } catch {
      setError('Failed to send message. Please try again or reach out on WhatsApp.');
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setError(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Continue cleanly if storage access is restricted.
    }
  };

  const openChat = () => setIsOpen(true);
  const closeChat = () => setIsOpen(false);
  const toggleChat = () => setIsOpen((prev) => !prev);

  return {
    messages,
    isOpen,
    isLoading,
    error,
    sendMessage,
    clearChat,
    openChat,
    closeChat,
    toggleChat
  };
}
