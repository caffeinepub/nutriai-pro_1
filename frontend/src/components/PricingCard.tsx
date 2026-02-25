import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface PricingCardProps {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  cta: string;
  recommended?: boolean;
  onSelect: () => void;
  annualDiscount?: number;
}

export default function PricingCard({
  name, price, period, description, features, cta, recommended, onSelect, annualDiscount,
}: PricingCardProps) {
  return (
    <div className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 ${
      recommended
        ? 'bg-gradient-brand text-white shadow-brand-green scale-105'
        : 'bg-white shadow-neu hover:shadow-lg'
    }`}>
      {recommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <Badge className="bg-accent text-accent-foreground font-heading font-semibold px-4 py-1 text-sm shadow-brand-orange">
            ⭐ Most Popular
          </Badge>
        </div>
      )}
      {annualDiscount && (
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className={`text-xs font-semibold ${recommended ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
            Save {annualDiscount}%
          </Badge>
        </div>
      )}

      <div className="mb-6">
        <h3 className={`font-heading font-bold text-xl mb-2 ${recommended ? 'text-white' : 'text-foreground'}`}>{name}</h3>
        <p className={`text-sm ${recommended ? 'text-white/80' : 'text-muted-foreground'}`}>{description}</p>
      </div>

      <div className="mb-8">
        <div className="flex items-end gap-1">
          <span className={`font-heading font-bold text-5xl ${recommended ? 'text-white' : 'text-foreground'}`}>
            ${price}
          </span>
          <span className={`text-sm mb-2 ${recommended ? 'text-white/70' : 'text-muted-foreground'}`}>/{period}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
              recommended ? 'bg-white/20' : 'bg-primary/10'
            }`}>
              <Check className={`w-3 h-3 ${recommended ? 'text-white' : 'text-primary'}`} />
            </div>
            <span className={`text-sm ${recommended ? 'text-white/90' : 'text-muted-foreground'}`}>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        onClick={onSelect}
        className={`w-full font-heading font-semibold ${
          recommended
            ? 'bg-white text-primary hover:bg-white/90'
            : 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green'
        }`}
      >
        {cta}
      </Button>
    </div>
  );
}
