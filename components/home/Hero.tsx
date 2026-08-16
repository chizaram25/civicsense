'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Scroll parallax — background moves slower than the page
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      setOffset(Math.max(0, -rect.top) * 0.4);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mouse tilt — subtle 3D parallax on the whole scene
  const onMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * -10, y: y * -8 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative overflow-hidden bg-cs-primary"
      style={{ perspective: '1200px' }}
    >
      {/* 3D background image with parallax */}
      <div
        className="absolute inset-0 scale-110"
        style={{
          backgroundImage: 'url(/images/hero-3d.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translateY(${offset}px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: 'transform 0.3s ease-out',
          willChange: 'transform',
        }}
      />

      {/* Darkened overlay for text legibility */}
      <div className="absolute inset-0 bg-cs-primary/55" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(16,19,24,0.55) 100%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-28 sm:py-36 lg:py-44">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-white/10 text-white/80 text-xs font-semibold uppercase tracking-[0.15em] mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-cs-brass animate-pulse-subtle" />
            AI-Powered Civic Intelligence
          </div>

          <h1
            className="text-heading-lg lg:text-display font-bold text-white"
            style={{
              textShadow: '0 12px 40px rgba(0,0,0,0.5)',
              transform: 'translateZ(40px)',
            }}
          >
            Infrastructure issues{' '}
            <span className="text-cs-brass">shouldn&apos;t</span>
            <br />
            be ignored
          </h1>

          <p className="mt-8 text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl">
            Report, track, and verify civic issues in your community. Our AI analyzes impact,
            your neighbors validate priority, and government response becomes public record.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link href="/report">
              <Button size="xl" variant="accent" className="w-full sm:w-auto">
                Report an Issue
              </Button>
            </Link>
            <Link href="/map">
              <Button
                size="xl"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/8 hover:border-white/40 w-full sm:w-auto"
              >
                View the Map
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-8 sm:gap-12 mt-16 pt-12 border-t border-white/8">
            {[
              { value: 'Real-Time', label: 'Issue Tracking' },
              { value: 'AI-Driven', label: 'Impact Analysis' },
              { value: 'Public', label: 'Accountability Data' },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-white font-bold text-lg">{item.value}</p>
                <p className="text-white/40 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gradient fade into page background */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-cs-bg" />
    </section>
  );
}
