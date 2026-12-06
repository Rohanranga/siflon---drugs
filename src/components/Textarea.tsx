import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface TextareaProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  name?: string;
  id?: string;
  rows?: number;
  className?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      placeholder,
      value,
      onChange,
      disabled = false,
      error = false,
      helperText,
      name,
      id,
      rows = 5,
      className,
    },
    ref
  ) => {
    const textareaId = id || name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-text-primary mb-1"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-disabled={disabled}
          aria-invalid={error}
          aria-describedby={helperText ? `${textareaId}-helper` : undefined}
          placeholder={placeholder}
          rows={rows}
          className={cn(
            'w-full px-3 py-2 border rounded-md transition-colors resize-y',
            'focus:ring-2 focus:ring-primary focus:border-transparent',
            disabled && 'bg-gray-50 cursor-not-allowed',
            error && 'border-red-500 focus:ring-red-500',
            'bg-white',
            className
          )}
        />
        {helperText && (
          <p
            id={`${textareaId}-helper`}
            className={cn(
              'text-xs mt-1',
              error ? 'text-red-600' : 'text-text-muted'
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';