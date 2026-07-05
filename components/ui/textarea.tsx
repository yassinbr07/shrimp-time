import * as React from 'react';
import { cn } from '@/lib/utils';

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'min-h-[140px] w-full rounded-3xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-gold/60 focus:bg-white/10',
        className
      )}
      {...props}
    />
  );
}
