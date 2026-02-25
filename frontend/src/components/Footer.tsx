import { Link } from '@tanstack/react-router';
import { Leaf, Heart } from 'lucide-react';
import { SiInstagram, SiX, SiFacebook, SiYoutube } from 'react-icons/si';

const PRODUCT_LINKS = [
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Recipe Library', to: '/recipes' },
  { label: 'AI Consultation', to: '/consultation' },
];

const RESOURCES_LINKS = [
  { label: 'Blog', to: '/blog' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const ACCOUNT_LINKS = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Meal Plan', to: '/meal-plan' },
  { label: 'Progress', to: '/progress' },
  { label: 'Settings', to: '/settings' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'nutriai-pro');

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl">
                Nutri<span className="text-primary">AI</span> Pro
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              Transform your health with AI-powered personalized nutrition. Science-backed meal plans tailored to your unique biology and goals.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: SiInstagram, href: '#' },
                { Icon: SiX, href: '#' },
                { Icon: SiFacebook, href: '#' },
                { Icon: SiYoutube, href: '#' },
              ].map(({ Icon, href }, i) => (
                <a key={i} href={href} className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Product</h4>
            <ul className="space-y-2.5">
              {PRODUCT_LINKS.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Resources</h4>
            <ul className="space-y-2.5">
              {RESOURCES_LINKS.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/40 mb-4">Account</h4>
            <ul className="space-y-2.5">
              {ACCOUNT_LINKS.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {year} NutriAI Pro. All rights reserved.
          </p>
          <p className="text-white/40 text-sm flex items-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 fill-primary text-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
