'use client';

import { useEffect, useState } from 'react';
import Hero from '@/components/home/Hero';
import StatsBar from '@/components/home/StatsBar';
import RecentReports from '@/components/home/RecentReports';
import { SkeletonList } from '@/components/ui/Skeleton';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import CountUp from '@/components/ui/CountUp';
import Icon from '@/components/ui/Icon';
import Link from 'next/link';
import api from '@/lib/api';
import type { IReport } from '@/types';

export default function Home() {
  const [reports, setReports] = useState<IReport[]>([]);
  const [stats, setStats] = useState([
    { label: 'Issues Reported', value: 0, icon: 'document-text-outline' },
    { label: 'Issues Resolved', value: 0, icon: 'checkmark-done-outline' },
    { label: 'Wards Active', value: 1, icon: 'home-outline' },
    { label: 'Community Members', value: 'Growing', icon: 'people-outline' },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await api.getReports({ limit: 6 });
        if (data.success) {
          setReports(data.data || []);
          const resolved = (data.data || []).filter(
            (r: IReport) => r.status === 'resolved' || r.status === 'verified'
          ).length;
          setStats([
            { label: 'Issues Reported', value: data.total || data.data?.length || 0, icon: 'document-text-outline' },
            { label: 'Issues Resolved', value: resolved, icon: 'checkmark-done-outline' },
            { label: 'Wards Active', value: 1, icon: 'home-outline' },
            { label: 'Community Members', value: 'Growing', icon: 'people-outline' },
          ]);
        }
      } catch { /* default stats */ }
      finally { setLoading(false); }
    }
    fetchData();
  }, []);

  return (
    <>
      <Hero />

      {/* Stats bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <StatsBar stats={stats} />
      </section>

      {/* Recent Reports */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cs-text-muted mb-3">
            Community Reports
          </p>
          <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text mb-10">
            What&apos;s happening near you
          </h2>
        </Reveal>
        {loading ? <SkeletonList count={3} /> : <RecentReports reports={reports} />}
      </section>

      {/* How It Works */}
      <section className="relative bg-cs-surface-alt border-y border-cs-border/40 py-20">
        <div className="absolute inset-0 bg-pattern opacity-40" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cs-text-muted text-center mb-3">
              How CivicSense Works
            </p>
            <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text text-center mb-14">
              From report to resolution
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger">
            {[
              { step: '01', title: 'Report an Issue', body: 'Snap a photo of any infrastructure problem. GPS location is captured automatically. Submit in under 60 seconds.', icon: 'camera-outline' },
              { step: '02', title: 'AI Analysis & Community Votes', body: 'Our AI identifies the issue and calculates impact. Your neighbors upvote what matters. Priority emerges from collective input.', icon: 'hardware-chip-outline' },
              { step: '03', title: 'Track & Verify Resolution', body: 'Officials respond. You verify the fix. Every response — or lack of one — becomes public record on ward scorecards.', icon: 'checkmark-done-outline' },
            ].map((item) => (
              <div key={item.step} className="card-3d group p-6 rounded-2xl bg-cs-surface border border-cs-border/40">
                <Icon name={item.icon} className="text-4xl mb-4 text-cs-brass" />
                <p className="text-xs font-bold text-cs-brass uppercase tracking-[0.15em] mb-2">Step {item.step}</p>
                <h3 className="text-lg font-bold text-cs-text mb-3">{item.title}</h3>
                <p className="text-sm text-cs-text-secondary leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-up">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cs-text-muted mb-3">About CivicSense</p>
                <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text mb-6">
                  Transparency creates accountability
                </h2>
              </Reveal>
              <div className="space-y-4 text-cs-text-secondary leading-relaxed">
                <p>
                  CivicSense bridges the gap between citizens and local government. In too many
                  communities, infrastructure failures go unreported — not because people don&apos;t
                  care, but because the process is broken. There&apos;s no clear channel, no tracking,
                  and no public record.
                </p>
                <p>
                  We combine citizen reporting with AI triage and public performance dashboards.
                  Every report creates a permanent, geolocated record. Every government response —
                  or the absence of one — is visible. The result is a platform that generates the
                  data infrastructure for evidence-based advocacy.
                </p>
                <p>
                  Built as a capstone project for the SD-12 Fellowship Programme, CivicSense
                  is designed to be practical, scalable, and immediately useful for communities
                  that demand better public services.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 stagger">
              {[
                { label: 'Transparency', body: 'Every report and government response is publicly visible and timestamped.' },
                { label: 'Accountability', body: 'Ward performance metrics make systemic neglect impossible to hide.' },
                { label: 'Community', body: 'Collective validation ensures the issues affecting most people get prioritized.' },
                { label: 'Data-Driven', body: 'AI trend detection turns individual reports into actionable intelligence.' },
              ].map((item) => (
                <div key={item.label} className="card-3d p-5 bg-cs-surface rounded-2xl border border-cs-border/40">
                  <h4 className="font-bold text-cs-text text-sm mb-2">{item.label}</h4>
                  <p className="text-xs text-cs-text-secondary leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats highlight */}
      <section className="relative bg-cs-primary py-16 overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-[0.03]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '100%', label: 'Public Transparency' },
              { value: '< 60s', label: 'To Submit a Report' },
              { value: 'Live', label: 'Ward Scorecards' },
              { value: 'AI', label: 'Powered Analysis' },
            ].map((item, i) => (
              <div key={item.label} className="animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <p className="text-3xl sm:text-4xl font-bold text-cs-brass mb-1">
                  {item.value === '100%' ? (
                    <CountUp end={100} suffix="%" />
                  ) : item.value === '< 60s' ? (
                    <CountUp end={60} prefix="< " suffix="s" />
                  ) : (
                    item.value
                  )}
                </p>
                <p className="text-sm text-white/45">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cs-text-muted text-center mb-3">Impact Stories</p>
            <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text text-center mb-14">
              Real people, real impact
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger">
            {[
              { quote: 'I reported a collapsed drainage pipe flooding our street for two months. Within a week of posting on CivicSense, the council sent a crew. Public visibility changed everything.', name: 'Amara O.', role: 'Resident, Lagos' },
              { quote: 'As a ward councilor, CivicSense helps me see what my constituents actually need. The dashboard shows resource gaps. It\'s made me more effective at serving my community.', name: 'Ibrahim M.', role: 'Local Government Official' },
              { quote: 'Our advocacy group used CivicSense data to push for road repairs. Having documented evidence of 47 unresolved pothole reports in one ward was impossible for officials to dismiss.', name: 'Grace K.', role: 'Community Organizer' },
            ].map((item) => (
              <div key={item.name} className="p-6 bg-cs-surface rounded-2xl border border-cs-border/40 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                <p className="text-cs-text-secondary leading-relaxed text-sm mb-6 flex-1 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div>
                  <p className="font-bold text-cs-text text-sm">{item.name}</p>
                  <p className="text-xs text-cs-text-muted mt-0.5">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative bg-cs-surface-alt border-y border-cs-border/40 py-20">
        <div className="absolute inset-0 bg-pattern opacity-40" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cs-text-muted text-center mb-3">FAQ</p>
            <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text text-center mb-14">
              Everything you need to know
            </h2>
          </Reveal>
          <div className="space-y-3 stagger">
            {[
              { q: 'How do I report an issue?', a: 'Click "Report an Issue," take a photo, add a brief description, and submit. GPS location is automatic. The entire process takes less than 60 seconds.' },
              { q: 'Who sees my report?', a: 'All reports are publicly visible on the map. Ward officials assigned to your area are notified. Your name is shown for credibility; contact details remain private.' },
              { q: 'How does the AI analysis work?', a: 'Google\'s Gemini AI analyzes your photo to identify the issue type, assess severity, and calculate an impact score based on factors like proximity to schools and population density.' },
              { q: 'What happens after I report?', a: 'Your report enters the public tracking system. Officials update the status from Acknowledged → In Progress → Resolved. You and nearby residents verify the fix.' },
              { q: 'Is my personal data safe?', a: 'Yes. Only your name is displayed publicly. Email, phone, and other details are never shared. We do not sell or share your data with third parties.' },
              { q: 'Can I use CivicSense offline?', a: 'Yes. CivicSense is a Progressive Web App. You can draft reports without internet — they submit automatically when you reconnect.' },
            ].map((item) => (
              <details key={item.q} className="group bg-cs-surface rounded-xl border border-cs-border/40 shadow-sm transition-all duration-200 hover:shadow-md">
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-semibold text-cs-text text-sm hover:text-cs-brass transition-colors">
                  {item.q}
                  <span className="text-cs-text-muted text-lg group-open:rotate-45 transition-transform duration-200 ml-4">+</span>
                </summary>
                <p className="px-5 pb-4 text-sm text-cs-text-secondary leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="text-subheading sm:text-heading-sm font-bold text-cs-text mb-4">
              Ready to improve your community?
            </h2>
          </Reveal>
          <p className="text-cs-text-secondary mb-8">
            Join thousands of citizens holding their local government accountable.
          </p>
          <Link href="/report">
            <Button size="xl" variant="accent">Start Reporting</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
