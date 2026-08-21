'use client';

import { ToastProvider } from '@/components/ui/Toast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BottomNav from '@/components/layout/BottomNav';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <Navbar />
      <main className="flex-1 pb-28 md:pb-0">{children}</main>
      <Footer />
      <BottomNav />
      <ServiceWorkerRegister />
    </ToastProvider>
  );
}
