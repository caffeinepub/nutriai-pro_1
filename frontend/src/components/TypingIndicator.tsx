import { Leaf } from 'lucide-react';

export default function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5 justify-start">
      <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center shrink-0">
        <Leaf className="w-4 h-4 text-white" />
      </div>
      <div className="bg-white shadow-neu-sm px-4 py-3 rounded-2xl rounded-bl-sm">
        <div className="flex gap-1.5 items-center h-4">
          <span className="w-2 h-2 rounded-full bg-muted-foreground typing-dot" />
          <span className="w-2 h-2 rounded-full bg-muted-foreground typing-dot" />
          <span className="w-2 h-2 rounded-full bg-muted-foreground typing-dot" />
        </div>
      </div>
    </div>
  );
}
