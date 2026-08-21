'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Icon from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import api from '@/lib/api';

export default function VerifyResolution({ reportId }: { reportId: string }) {
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const { toast } = useToast();

  const handleVerify = async () => {
    setLoading(true);
    try {
      const res = await api.verifyReport(reportId);
      if (res.success) {
        setVerified(true);
        toast('Resolution verified! Thank you for confirming.', 'success');
      } else {
        toast(res.error || 'Verification failed', 'error');
      }
    } catch (err: any) {
      toast(err.message || 'Failed to verify. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (verified) {
    return (
      <Card className="text-center">
        <Icon name="checkmark-circle" className="text-3xl text-emerald-400" />
        <p className="font-medium text-emerald-300 mt-2">You verified this resolution</p>
        <p className="text-sm text-emerald-400/80 mt-1">Thank you for keeping our community accountable!</p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-start gap-3">
        <Icon name="location-outline" className="text-2xl text-cs-text-muted mt-0.5" />
        <div className="flex-1">
          <p className="font-medium text-cs-text">Was this issue actually resolved?</p>
          <p className="text-sm text-cs-text-secondary mt-1 mb-4">
            This report was marked as resolved. Please confirm the fix is real — your verification
            holds authorities accountable.
          </p>
          <Button onClick={handleVerify} loading={loading} variant="primary" size="sm">
            Yes, It&apos;s Fixed
          </Button>
        </div>
      </div>
    </Card>
  );
}
