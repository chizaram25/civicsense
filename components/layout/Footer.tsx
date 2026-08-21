import Link from 'next/link';
import Icon from '@/components/ui/Icon';

export default function Footer() {
  return (
    <footer className="bg-cs-primary text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center w-8 h-8 bg-cs-brass text-white text-sm font-bold">
                C
              </span>
              <span className="font-bold text-white text-lg tracking-tight">CivicSense</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mb-4">
              AI-powered civic intelligence platform. Report issues, track government
              response, and hold authorities accountable with data.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/map', label: 'Issue Map' },
                { href: '/report', label: 'Report an Issue' },
                { href: '/dashboard', label: 'Ward Dashboard' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2.5">
              {[
                { href: '#', label: 'How It Works' },
                { href: '#', label: 'FAQ' },
                { href: '#', label: 'Privacy Policy' },
                { href: '#', label: 'Terms of Service' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2.5 text-sm text-white/50">
              <li className="flex items-center gap-2">
                <Icon name="mail-outline" className="text-base" /> hello@civicsense.app
              </li>
              <li className="flex items-center gap-2">
                <Icon name="location-outline" className="text-base" /> Abuja, Nigeria
              </li>
              <li className="pt-2">
                <span className="inline-block px-3 py-1.5 border border-white/15 text-xs text-white/40">
                  SD-12 Capstone Project
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/35">
          <p>&copy; {new Date().getFullYear()} CivicSense. All rights reserved.</p>
          <p>
            Built for the SD-12 Fellowship Programme &middot; Capstone Project
          </p>
        </div>
      </div>
    </footer>
  );
}
