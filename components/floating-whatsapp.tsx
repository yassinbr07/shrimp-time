import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

type FloatingWhatsAppProps = {
  className?: string;
};

export function FloatingWhatsApp({ className = '' }: FloatingWhatsAppProps) {
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp.number}`}
      target="_blank"
      rel="noreferrer noopener"
      className={`fixed bottom-6 left-6 z-50 inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#1b8f4b] px-5 py-4 text-sm font-semibold text-white shadow-luxury transition hover:scale-105 hover:bg-[#23a05b] ${className}`}
      aria-label="Message Shrimp Time on WhatsApp"
    >
      <MessageCircle className="h-5 w-5" /> WhatsApp
    </a>
  );
}
