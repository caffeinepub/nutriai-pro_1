import { Leaf } from 'lucide-react';

interface ChatMessageBubbleProps {
  message: string;
  sender: 'user' | 'bot';
  timestamp?: string;
}

export default function ChatMessageBubble({ message, sender, timestamp }: ChatMessageBubbleProps) {
  const isBot = sender === 'bot';

  return (
    <div className={`flex items-end gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}>
      {isBot && (
        <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center shrink-0 mb-1">
          <Leaf className="w-4 h-4 text-white" />
        </div>
      )}
      <div className={`max-w-[75%] ${isBot ? 'order-2' : 'order-1'}`}>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isBot
              ? 'bg-white shadow-neu-sm text-foreground rounded-bl-sm'
              : 'bg-primary text-primary-foreground rounded-br-sm'
          }`}
        >
          {message}
        </div>
        {timestamp && (
          <p className={`text-xs text-muted-foreground mt-1 ${isBot ? 'text-left' : 'text-right'}`}>
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
}
