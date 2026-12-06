import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface LabelProps {
  children: ReactNode;
  htmlFor?: string;
  required?: boolean;
  className?: string;
}

export function Label({ children, htmlFor, required = false, className }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        'block text-sm font-medium text-text-primary',
        required && 'after:content-["*"] after:ml-0.5 after:text-red-500',
        className
      )}
    >
      {children}
    </label>
  );
}