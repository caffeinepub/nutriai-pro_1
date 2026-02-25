import { LucideIcon } from 'lucide-react';

interface SupportChannelCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
  color: string;
}

export default function SupportChannelCard({ icon: Icon, title, description, detail, color }: SupportChannelCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-neu p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mx-auto mb-4`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="font-heading font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground mb-3">{description}</p>
      <p className="text-sm font-semibold text-primary">{detail}</p>
    </div>
  );
}
