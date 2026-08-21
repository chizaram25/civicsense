'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import Icon from '@/components/ui/Icon';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export default function Modal({ open, onClose, title, children, size = 'md' }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cs-text/40 backdrop-blur-sm animate-pop-in"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div
        className={cn(
          'bg-cs-surface border border-cs-border rounded-2xl shadow-[0_0_0_1px_rgba(82,102,235,0.15),0_24px_60px_-12px_rgba(0,0,0,0.8)] w-full max-h-[90vh] overflow-y-auto',
          size === 'sm' && 'max-w-sm',
          size === 'md' && 'max-w-lg',
          size === 'lg' && 'max-w-2xl'
        )}
      >
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-cs-border">
            <h2 className="text-lg font-bold text-cs-text tracking-tight">{title}</h2>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-cs-text-muted hover:text-cs-text hover:bg-cs-surface-alt transition-colors font-bold"
              aria-label="Close"
            >
              <Icon name="close-outline" className="text-lg" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
