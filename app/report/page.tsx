'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import AIAnalysisCard from '@/components/report/AIAnalysisCard';
import Icon from '@/components/ui/Icon';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useOffline } from '@/hooks/useOffline';
import { useToast } from '@/components/ui/Toast';
import api from '@/lib/api';
import type { AIAnalysis } from '@/types';

const CATEGORIES = [
  { value: 'pothole', label: 'Pothole', icon: 'alert-circle-outline' },
  { value: 'streetlight', label: 'Streetlight', icon: 'bulb-outline' },
  { value: 'garbage', label: 'Garbage', icon: 'trash-outline' },
  { value: 'drainage', label: 'Drainage', icon: 'rainy-outline' },
  { value: 'water', label: 'Water', icon: 'water-outline' },
  { value: 'electricity', label: 'Electricity', icon: 'flash-outline' },
  { value: 'road', label: 'Road', icon: 'car-outline' },
  { value: 'vandalism', label: 'Vandalism', icon: 'brush-outline' },
  { value: 'flooding', label: 'Flooding', icon: 'umbrella-outline' },
  { value: 'noise', label: 'Noise', icon: 'volume-high-outline' },
  { value: 'other', label: 'Other', icon: 'clipboard-outline' },
];

export default function ReportPage() {
  const router = useRouter();
  const { lat, lng, loading: geoLoading, error: geoError, retry: retryGeo } = useGeolocation();
  const { isOnline, saveDraft } = useOffline();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('other');
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handlePhotoCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPhotoPreview(dataUrl);
      setPhotoDataUrl(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = api.getTokenSync();
    if (!token) {
      toast('Please sign in to submit a report', 'error');
      router.push('/auth/login');
      return;
    }

    if (!title.trim() || !description.trim()) {
      toast('Please provide a title and description', 'error');
      return;
    }

    if (!lat || !lng) {
      toast('Location is required. Please enable GPS.', 'error');
      return;
    }

    if (!isOnline) {
      saveDraft({ title, description, category, photoDataUrl, lat, lng });
      toast('Saved offline! Will submit when back online.', 'info');
      return;
    }

    setSubmitting(true);

    try {
      let photoUrls: string[] | undefined;

      // PHASE 2: Upload photo to Cloudinary first
      if (photoDataUrl) {
        setUploading(true);
        try {
          const uploadRes = await api.uploadPhoto(photoDataUrl);
          if (uploadRes.success && uploadRes.data) {
            photoUrls = [uploadRes.data.url];
          }
        } catch {
          toast('Photo upload failed. Submitting without photo.', 'error');
        } finally {
          setUploading(false);
        }
      }

      const res = await api.createReport({
        title,
        description,
        category,
        lat,
        lng,
        address: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        photoUrls,
        photoDataUrl: photoUrls ? undefined : (photoDataUrl || undefined), // fallback to base64 if upload failed
      });

      if (res.success) {
        setAiAnalysis(res.data.aiAnalysis);
        setSubmitted(true);
        toast('Report submitted! AI is analyzing your issue.', 'success');
        setTimeout(() => router.push(`/report/${res.data._id}`), 2000);
      } else {
        toast(res.error || 'Submission failed', 'error');
      }
    } catch (err: any) {
      toast(err.message || 'Network error. Your report was saved offline.', 'error');
      saveDraft({ title, description, category, photoDataUrl, lat, lng });
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted && aiAnalysis) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 animate-fade-in text-center">
        <Icon name="checkmark-circle" className="text-6xl text-emerald-400" />
        <h1 className="text-2xl font-bold text-cs-text mt-4">Report Submitted!</h1>
        <p className="text-cs-text-secondary mt-2 mb-8">
          AI has analyzed your issue. Redirecting to your report...
        </p>
        <AIAnalysisCard analysis={aiAnalysis} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 sm:py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-cs-text">Report an Issue</h1>
        <p className="text-cs-text-secondary mt-1">
          Snap a photo, tag the location, and let AI handle the rest.
        </p>
      </div>

      {!isOnline && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3">
          <Icon name="cloud-offline-outline" className="text-xl text-amber-300 flex-shrink-0" />
          <div>
            <p className="font-medium text-amber-300">You&apos;re offline</p>
            <p className="text-sm text-amber-400/80">
              Your report will be saved and submitted when you reconnect.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo */}
        <Card>
          <label className="flex items-center gap-2 font-medium text-cs-text mb-3">
            <Icon name="camera-outline" className="text-lg" />
            Photo <span className="text-cs-text-muted font-normal">(recommended)</span>
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handlePhotoCapture}
            className="hidden"
          />
          {photoPreview ? (
            <div className="relative rounded-xl overflow-hidden">
              <img src={photoPreview} alt="Preview" className="w-full h-64 object-cover" />
              <button
                type="button"
                onClick={() => { setPhotoPreview(null); setPhotoDataUrl(null); }}
                className="absolute top-3 right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70"
                aria-label="Remove photo"
              >
                <Icon name="close-outline" className="text-base" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-48 border-2 border-dashed border-cs-border rounded-xl flex flex-col items-center justify-center gap-2 hover:border-cs-teal/50 hover:bg-cs-teal/5 transition-colors"
            >
              <Icon name="camera-outline" className="text-4xl text-cs-text-muted" />
              <span className="font-medium text-cs-text-secondary">Tap to take a photo</span>
              <span className="text-xs text-cs-text-muted">or select from gallery</span>
            </button>
          )}
        </Card>

        {/* Title */}
        <Card>
          <label className="flex items-center gap-2 font-medium text-cs-text mb-2" htmlFor="title">
            <Icon name="create-outline" className="text-lg" />
            What&apos;s the issue?
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Large pothole on Main Street"
            className="w-full px-4 py-3 rounded-xl border border-cs-border bg-cs-bg text-cs-text placeholder:text-cs-text-muted focus:outline-none focus:border-cs-teal focus:ring-2 focus:ring-cs-teal/20 transition-all"
            maxLength={200}
            required
          />
        </Card>

        {/* Description */}
        <Card>
          <label className="flex items-center gap-2 font-medium text-cs-text mb-2" htmlFor="description">
            <Icon name="document-text-outline" className="text-lg" />
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the issue — how long has it been there? How does it affect people?"
            className="w-full px-4 py-3 rounded-xl border border-cs-border bg-cs-bg text-cs-text placeholder:text-cs-text-muted focus:outline-none focus:border-cs-teal focus:ring-2 focus:ring-cs-teal/20 transition-all resize-none"
            rows={4}
            maxLength={2000}
            required
          />
        </Card>

        {/* Category */}
        <Card>
          <label className="flex items-center gap-2 font-medium text-cs-text mb-3">
            <Icon name="pricetag-outline" className="text-lg" />
            Category
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border text-sm transition-all ${
                  category === cat.value
                    ? 'border-cs-teal bg-cs-teal/10 text-cs-teal font-medium'
                    : 'border-cs-border text-cs-text-secondary hover:border-cs-teal/30'
                }`}
              >
                <Icon name={cat.icon} className="text-xl" />
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </Card>

        {/* Location */}
        <Card>
          <label className="flex items-center gap-2 font-medium text-cs-text mb-2">
            <Icon name="location-outline" className="text-lg" />
            Location
          </label>
          {geoLoading ? (
            <p className="text-sm text-cs-text-muted">Getting your location...</p>
          ) : geoError ? (
            <div className="flex items-center gap-3">
              <p className="text-sm text-cs-coral">{geoError}</p>
              <Button type="button" size="sm" variant="outline" onClick={retryGeo}>
                Retry
              </Button>
            </div>
          ) : (
            <div>
              <p className="text-sm font-medium text-cs-text flex items-center gap-1.5">
                <Icon name="checkmark-circle-outline" className="text-base text-emerald-400" />
                Location captured
              </p>
              <p className="text-xs text-cs-text-muted mt-0.5">
                {lat?.toFixed(4)}, {lng?.toFixed(4)}
              </p>
            </div>
          )}
        </Card>

        {/* Submit */}
        <Button
          type="submit"
          size="lg"
          loading={submitting || uploading}
          disabled={!lat || !lng || geoLoading}
          className="w-full"
        >
          {uploading ? 'Uploading photo...' : submitting ? 'Submitting...' : (
            <span className="flex items-center gap-2">
              <Icon name="send-outline" className="text-base" />
              Submit Report
            </span>
          )}
        </Button>
      </form>
    </div>
  );
}
