import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Leaf } from 'lucide-react';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import type { UserProfile } from '../backend';

const AVATAR_COLORS = [
  '#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336', '#00BCD4',
];

interface ProfileSetupModalProps {
  open: boolean;
}

export default function ProfileSetupModal({ open }: ProfileSetupModalProps) {
  const [name, setName] = useState('');
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
  const [error, setError] = useState('');
  const { mutate: saveProfile, isPending } = useSaveCallerUserProfile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError('Please enter your name.'); return; }
    const profile: UserProfile = {
      name: name.trim(),
      emailDisplay: '',
      avatarColor,
      dietaryPreferences: '[]',
      notificationPrefs: { email: true, push: false },
    };
    saveProfile(profile);
  };

  return (
    <Dialog open={open}>
      <DialogContent className="max-w-sm" onInteractOutside={e => e.preventDefault()}>
        <DialogHeader>
          <div className="flex justify-center mb-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center">
              <Leaf className="w-7 h-7 text-white" />
            </div>
          </div>
          <DialogTitle className="font-heading text-center text-xl">Welcome to NutriAI Pro!</DialogTitle>
          <DialogDescription className="text-center">
            Let's set up your profile to personalize your experience.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="profile-name">Your Name</Label>
            <Input
              id="profile-name"
              placeholder="e.g. Alex Johnson"
              value={name}
              onChange={e => { setName(e.target.value); setError(''); }}
              autoFocus
            />
            {error && <p className="text-xs text-destructive">{error}</p>}
          </div>
          <div className="space-y-2">
            <Label>Avatar Color</Label>
            <div className="flex gap-2">
              {AVATAR_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setAvatarColor(color)}
                  className={`w-8 h-8 rounded-full transition-transform ${avatarColor === color ? 'scale-125 ring-2 ring-offset-2 ring-foreground' : ''}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          {name && (
            <div className="flex justify-center">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-heading font-bold text-xl" style={{ backgroundColor: avatarColor }}>
                {name.charAt(0).toUpperCase()}
              </div>
            </div>
          )}
          <Button type="submit" disabled={isPending} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green">
            {isPending ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : 'Get Started 🚀'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
