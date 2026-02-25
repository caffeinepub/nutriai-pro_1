interface QuickReplyChipsProps {
  replies: string[];
  onSelect: (reply: string) => void;
}

export default function QuickReplyChips({ replies, onSelect }: QuickReplyChipsProps) {
  return (
    <div className="flex flex-wrap gap-2 pl-10">
      {replies.map((reply, i) => (
        <button
          key={i}
          onClick={() => onSelect(reply)}
          className="text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary bg-primary/5 hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
        >
          {reply}
        </button>
      ))}
    </div>
  );
}
