import { useState, useEffect, useRef } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { useGetChatHistory, useAddChatMessage } from '../hooks/useQueries';
import ChatMessageBubble from '../components/ChatMessageBubble';
import TypingIndicator from '../components/TypingIndicator';
import QuickReplyChips from '../components/QuickReplyChips';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Leaf } from 'lucide-react';
import { getBotResponse, WELCOME_MESSAGE } from '../utils/chatbotResponses';
import type { ChatMessage } from '../backend';

interface LocalMessage {
  id: string;
  sender: 'user' | 'bot';
  message: string;
  timestamp: string;
  quickReplies?: string[];
}

function formatTime(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function AIChatPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: history = [], isLoading } = useGetChatHistory();
  const { mutate: saveMessage } = useAddChatMessage();

  const [localMessages, setLocalMessages] = useState<LocalMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [lastBotReplies, setLastBotReplies] = useState<string[]>(WELCOME_MESSAGE.quickReplies);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const initialized = useRef(false);

  // Load history into local messages once
  useEffect(() => {
    if (!isLoading && !initialized.current) {
      initialized.current = true;
      if (history.length > 0) {
        const loaded: LocalMessage[] = history.map(m => ({
          id: m.id.toString(),
          sender: m.sender === 'user' ? 'user' : 'bot',
          message: m.message,
          timestamp: formatTime(m.timestamp),
        }));
        setLocalMessages(loaded);
      } else {
        // Show welcome message
        setLocalMessages([{
          id: 'welcome',
          sender: 'bot',
          message: WELCOME_MESSAGE.message,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          quickReplies: WELCOME_MESSAGE.quickReplies,
        }]);
        setLastBotReplies(WELCOME_MESSAGE.quickReplies);
      }
    }
  }, [history, isLoading]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [localMessages, isTyping]);

  if (!identity) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="font-heading font-bold text-2xl mb-3">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to chat with NutriBot.</p>
          <Button onClick={() => navigate({ to: '/' })} className="bg-primary text-primary-foreground">Go to Homepage</Button>
        </div>
      </div>
    );
  }

  const sendMessage = async (text: string) => {
    if (!text.trim() || isTyping) return;
    const trimmed = text.trim();
    setInput('');

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: LocalMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      message: trimmed,
      timestamp: now,
    };

    setLocalMessages(prev => [...prev.map(m => ({ ...m, quickReplies: undefined })), userMsg]);
    setIsTyping(true);

    // Save user message to backend
    const backendUserMsg: ChatMessage = {
      id: BigInt(Date.now()),
      sender: 'user',
      message: trimmed,
      timestamp: BigInt(Date.now()) * BigInt(1_000_000),
    };
    saveMessage(backendUserMsg);

    // Simulate bot thinking
    const delay = 1000 + Math.random() * 1000;
    await new Promise(r => setTimeout(r, delay));

    const botResponse = getBotResponse(trimmed);
    const botMsg: LocalMessage = {
      id: `b_${Date.now()}`,
      sender: 'bot',
      message: botResponse.message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickReplies: botResponse.quickReplies,
    };

    setIsTyping(false);
    setLocalMessages(prev => [...prev, botMsg]);
    setLastBotReplies(botResponse.quickReplies);

    // Save bot message to backend
    const backendBotMsg: ChatMessage = {
      id: BigInt(Date.now() + 1),
      sender: 'bot',
      message: botResponse.message,
      timestamp: BigInt(Date.now()) * BigInt(1_000_000),
    };
    saveMessage(backendBotMsg);

    inputRef.current?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="min-h-screen bg-background-alt flex flex-col">
      {/* Chat Header */}
      <div className="bg-white border-b border-border shadow-xs sticky top-16 z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-heading font-bold text-foreground">NutriBot</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs text-muted-foreground">AI Nutrition Assistant · Always online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-4">
          {isLoading ? (
            <div className="text-center py-12 text-muted-foreground">Loading conversation...</div>
          ) : (
            localMessages.map((msg, i) => (
              <div key={msg.id}>
                <ChatMessageBubble
                  message={msg.message}
                  sender={msg.sender}
                  timestamp={msg.timestamp}
                />
                {msg.quickReplies && msg.quickReplies.length > 0 && i === localMessages.length - 1 && !isTyping && (
                  <div className="mt-2">
                    <QuickReplyChips replies={msg.quickReplies} onSelect={sendMessage} />
                  </div>
                )}
              </div>
            ))
          )}
          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-border sticky bottom-0">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <Input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask NutriBot anything about nutrition..."
              disabled={isTyping}
              className="flex-1 bg-muted/50 border-0 focus-visible:ring-1 focus-visible:ring-primary"
            />
            <Button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            NutriBot provides general nutrition guidance, not medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}
