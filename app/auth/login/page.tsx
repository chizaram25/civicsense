'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import api from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.login({ email, password });

      if (res.success) {
        toast('Welcome back!', 'success');
        router.push('/');
        router.refresh();
      } else {
        toast(res.error || 'Login failed', 'error');
      }
    } catch (err: any) {
      toast(err.message || 'Login failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <Card className="w-full max-w-md animate-scale-in">
        <div className="text-center mb-8">
          <Icon name="business-outline" className="text-4xl text-cs-brass" />
          <h1 className="text-2xl font-bold text-cs-text mt-3">Welcome Back</h1>
          <p className="text-cs-text-secondary mt-1">Sign in to your CivicSense account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            <label htmlFor="password" className="block text-sm font-medium text-cs-text mb-1.5">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-cs-border bg-cs-bg text-cs-text focus:outline-none focus:border-cs-teal focus:ring-2 focus:ring-cs-teal/20 transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <Button type="submit" loading={loading} className="w-full" size="lg">
            Sign In
          </Button>
        </form>

        <p className="text-center text-sm text-cs-text-secondary mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="font-medium text-cs-teal hover:underline">
            Create one
          </Link>
        </p>
      </Card>
    </div>
  );
}
