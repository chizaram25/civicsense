'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import api from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.register({ name, email, password, phone });

      if (res.success) {
        toast('Account created! Welcome to CivicSense.', 'success');
        router.push('/');
        router.refresh();
      } else {
        toast(res.error || 'Registration failed', 'error');
      }
    } catch (err: any) {
      toast(err.message || 'Registration failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <Icon name="business-outline" className="text-4xl text-cs-brass" />
          <h1 className="text-2xl font-bold text-cs-text mt-3">Join CivicSense</h1>
          <p className="text-cs-text-secondary mt-1">
            Start making your community better
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-cs-text mb-1.5">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-cs-border bg-cs-bg text-cs-text focus:outline-none focus:border-cs-teal focus:ring-2 focus:ring-cs-teal/20 transition-all"
              placeholder="Jane Doe"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-cs-text mb-1.5">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-cs-border bg-cs-bg text-cs-text focus:outline-none focus:border-cs-teal focus:ring-2 focus:ring-cs-teal/20 transition-all"
              placeholder="you@email.com"
              required
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-cs-text mb-1.5">
              Phone <span className="text-cs-text-muted font-normal">(for SMS updates)</span>
            </label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-cs-border bg-cs-bg text-cs-text focus:outline-none focus:border-cs-teal focus:ring-2 focus:ring-cs-teal/20 transition-all"
              placeholder="+234..."
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-cs-text mb-1.5">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-cs-border bg-cs-bg text-cs-text focus:outline-none focus:border-cs-teal focus:ring-2 focus:ring-cs-teal/20 transition-all"
              placeholder="Min. 8 characters"
              minLength={8}
              required
            />
          </div>

          <Button type="submit" loading={loading} className="w-full" size="lg">
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-cs-text-secondary mt-6">
          Already have an account?{' '}
          <Link href="/auth/login" className="font-medium text-cs-teal hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
