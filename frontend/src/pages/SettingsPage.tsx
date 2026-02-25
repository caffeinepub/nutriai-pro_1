import { useState, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { useGetCallerUserProfile, useSaveCallerUserProfile, useDeleteAccount } from '../hooks/useQueries';
import DeleteAccountModal from '../components/DeleteAccountModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { LogOut, Trash2, Save, User, Bell, Utensils } from 'lucide-react';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import type { UserProfile } from '../backend';

const AVATAR_COLORS = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336', '#00BCD4', '#795548', '#607D8B'];

const DIETARY_OPTIONS = [
  { id: 'vegan', label: 'Vegan', icon: '🌱' },
  { id: 'vegetarian', label: 'Vegetarian', icon: '🥗' },
  { id: 'keto', label: 'Keto', icon: '🥑' },
  { id: 'paleo', label: 'Paleo', icon: '🥩' },
  { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
  { id: 'dairy-free', label: 'Dairy-Free', icon: '🥛' },
  { id: 'nut-free', label: 'Nut-Free', icon: '🥜' },
  { id: 'low-carb', label: 'Low-Carb', icon: '🍞' },
];

export default function SettingsPage() {
  const { identity, clear } = useInternetIdentity();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: profile, isLoading } = useGetCallerUserProfile();
  const { mutate: saveProfile, isPending: isSaving } = useSaveCallerUserProfile();
  const { mutate: deleteAccount, isPending: isDeleting } = useDeleteAccount();

  const [name, setName] = useState('');
  const [emailDisplay, setEmailDisplay] = useState('');
  const [avatarColor, setAvatarColor] = useState(AVATAR_COLORS[0]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setEmailDisplay(profile.emailDisplay || '');
      setAvatarColor(profile.avatarColor || AVATAR_COLORS[0]);
      try {
        const prefs = JSON.parse(profile.dietaryPreferences || '[]');
        setSelectedDietary(Array.isArray(prefs) ? prefs : []);
      } catch {
        setSelectedDietary([]);
      }
      setEmailNotifs(profile.notificationPrefs?.email ?? true);
      setPushNotifs(profile.notificationPrefs?.push ?? false);
    }
  }, [profile]);

  if (!identity) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <div className="text-6xl mb-6">🔒</div>
          <h2 className="font-heading font-bold text-2xl mb-3">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please log in to access settings.</p>
          <Button onClick={() => navigate({ to: '/' })} className="bg-primary text-primary-foreground">Go to Homepage</Button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    if (!name.trim()) { toast.error('Name cannot be empty.'); return; }
    const updated: UserProfile = {
      name: name.trim(),
      emailDisplay: emailDisplay.trim(),
      avatarColor,
      dietaryPreferences: JSON.stringify(selectedDietary),
      notificationPrefs: { email: emailNotifs, push: pushNotifs },
    };
    saveProfile(updated, {
      onSuccess: () => toast.success('Settings saved successfully!'),
      onError: () => toast.error('Failed to save settings.'),
    });
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/' });
  };

  const handleDeleteAccount = () => {
    deleteAccount(undefined, {
      onSuccess: async () => {
        toast.success('Account deleted.');
        await clear();
        queryClient.clear();
        navigate({ to: '/' });
      },
      onError: () => toast.error('Failed to delete account.'),
    });
  };

  const toggleDietary = (id: string) => {
    setSelectedDietary(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-background-alt">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="font-heading font-black text-3xl mb-1">Settings</h1>
          <p className="text-muted-foreground">Manage your profile and preferences</p>
        </div>

        {/* Profile Section */}
        <div className="bg-white rounded-2xl shadow-neu p-6 mb-6">
          <h2 className="font-heading font-bold text-lg mb-5 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" /> Profile
          </h2>

          {/* Avatar Preview */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white font-heading font-bold text-2xl shrink-0"
              style={{ backgroundColor: avatarColor }}
            >
              {name ? name.charAt(0).toUpperCase() : '?'}
            </div>
            <div>
              <p className="font-medium text-foreground">{name || 'Your Name'}</p>
              <p className="text-sm text-muted-foreground">{identity.getPrincipal().toString().slice(0, 20)}...</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="settings-name">Display Name</Label>
              <Input id="settings-name" value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="settings-email">Email (display only)</Label>
              <Input id="settings-email" type="email" value={emailDisplay} onChange={e => setEmailDisplay(e.target.value)} placeholder="your@email.com" />
            </div>
            <div className="space-y-2">
              <Label>Avatar Color</Label>
              <div className="flex gap-2 flex-wrap">
                {AVATAR_COLORS.map(color => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setAvatarColor(color)}
                    className={`w-8 h-8 rounded-full transition-transform ${avatarColor === color ? 'scale-125 ring-2 ring-offset-2 ring-foreground' : 'hover:scale-110'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dietary Preferences */}
        <div className="bg-white rounded-2xl shadow-neu p-6 mb-6">
          <h2 className="font-heading font-bold text-lg mb-5 flex items-center gap-2">
            <Utensils className="w-5 h-5 text-primary" /> Dietary Preferences
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DIETARY_OPTIONS.map(opt => (
              <button
                key={opt.id}
                onClick={() => toggleDietary(opt.id)}
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  selectedDietary.includes(opt.id)
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="text-xl mb-1">{opt.icon}</div>
                <div className="text-xs font-medium">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-neu p-6 mb-6">
          <h2 className="font-heading font-bold text-lg mb-5 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" /> Notifications
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive weekly progress summaries</p>
              </div>
              <Switch checked={emailNotifs} onCheckedChange={setEmailNotifs} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Push Notifications</p>
                <p className="text-sm text-muted-foreground">Daily meal reminders and tips</p>
              </div>
              <Switch checked={pushNotifs} onCheckedChange={setPushNotifs} />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-brand-green gap-2 mb-6 font-heading font-semibold"
        >
          {isSaving ? <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <Save className="w-4 h-4" />}
          Save Changes
        </Button>

        {/* Danger Zone */}
        <div className="bg-white rounded-2xl shadow-neu p-6 border border-destructive/20">
          <h2 className="font-heading font-bold text-lg mb-5 text-destructive">Danger Zone</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-medium text-foreground">Log Out</p>
                <p className="text-sm text-muted-foreground">Sign out of your account</p>
              </div>
              <Button variant="outline" onClick={handleLogout} className="gap-2">
                <LogOut className="w-4 h-4" /> Log Out
              </Button>
            </div>
            <Separator />
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="font-medium text-foreground">Delete Account</p>
                <p className="text-sm text-muted-foreground">Permanently delete all your data</p>
              </div>
              <Button
                variant="destructive"
                onClick={() => setShowDeleteModal(true)}
                className="gap-2"
              >
                <Trash2 className="w-4 h-4" /> Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>

      <DeleteAccountModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteAccount}
        isLoading={isDeleting}
      />
    </div>
  );
}
