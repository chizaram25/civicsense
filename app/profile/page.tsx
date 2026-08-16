'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { useToast } from '@/components/ui/Toast';
import api from '@/lib/api';

export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState<any>(null);
  const [phone, setPhone] = useState('');
  const [whatsappEnabled, setWhatsappEnabled] = useState(false);
  const [statusChange, setStatusChange] = useState(true);
  const [verificationRequest, setVerificationRequest] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  // Load user profile on mount
  useEffect(() => {
    (async () => {
      try {
        const res = await api.getUser();
        if (res.success && res.data) {
          setUser(res.data);
          setPhone(res.data.phone || '');
          setWhatsappEnabled(res.data.whatsappEnabled || false);
          setStatusChange(res.data.notificationPreferences?.statusChange ?? true);
          setVerificationRequest(res.data.notificationPreferences?.verificationRequest ?? true);
          setWeeklyDigest(res.data.notificationPreferences?.weeklyDigest ?? false);
        }
      } catch {
        // Not authenticated
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingSpinner label="Loading profile..." />;

  const token = api.getTokenSync();
  if (!token || !user) {
    router.push('/auth/login');
    return null;
  }

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.updateUser({
        phone,
        whatsappEnabled,
        notificationPreferences: {
          statusChange,
          verificationRequest,
          weeklyDigest,
        },
      });
      if (res.success) {
        setUser(res.data);
        toast('Preferences saved!', 'success');
      } else {
        toast(res.error || 'Failed to save', 'error');
      }
    } catch (err: any) {
      toast(err.message || 'Failed to save', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12 animate-fade-in">
      <h1 className="text-2xl sm:text-3xl font-bold text-cs-text mb-8">Profile</h1>

      <div className="space-y-6">
        {/* Account info */}
        <Card>
          <h3 className="font-semibold text-cs-text mb-4">Account</h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-cs-text-muted">Name</p>
              <p className="font-medium text-cs-text">{user?.name || 'Not set'}</p>
            </div>
            <div>
              <p className="text-xs text-cs-text-muted">Email</p>
              <p className="font-medium text-cs-text">{user?.email || 'Not set'}</p>
            </div>
          </div>
        </Card>

        {/* Contact */}
        <Card>
          <h3 className="font-semibold text-cs-text mb-4">Contact & Notifications</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-cs-text mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234..."
                className="w-full px-4 py-2.5 rounded-xl border border-cs-border bg-cs-bg text-cs-text focus:outline-none focus:border-cs-teal transition-all"
              />
            </div>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappEnabled}
                onChange={(e) => setWhatsappEnabled(e.target.checked)}
                className="w-5 h-5 rounded-md border-cs-border text-cs-teal focus:ring-cs-teal"
              />
              <span className="text-sm text-cs-text">Enable WhatsApp notifications</span>
            </label>
          </div>
        </Card>

        {/* Notification preferences */}
        <Card>
          <h3 className="font-semibold text-cs-text mb-4">Notification Preferences</h3>
          <div className="space-y-3">
            {[
              { label: 'Status changes on my reports', value: statusChange, setter: setStatusChange },
              { label: 'Verification requests near me', value: verificationRequest, setter: setVerificationRequest },
              { label: 'Weekly ward digest', value: weeklyDigest, setter: setWeeklyDigest },
            ].map((pref, i) => (
              <label key={i} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pref.value}
                  onChange={(e) => pref.setter(e.target.checked)}
                  className="w-5 h-5 rounded-md border-cs-border text-cs-teal focus:ring-cs-teal"
                />
                <span className="text-sm text-cs-text">{pref.label}</span>
              </label>
            ))}
          </div>
        </Card>

        <Button onClick={handleSave} loading={saving} size="lg" className="w-full">
          Save Preferences
        </Button>
      </div>
    </div>
  );
}
