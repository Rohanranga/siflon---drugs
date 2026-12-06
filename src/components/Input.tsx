import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'tel' | 'number' | 'password';
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  name?: string;
  id?: string;
  className?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      placeholder,
      type = 'text',
      value,
      onChange,
      disabled = false,
      error = false,
      helperText,
      name,
      id,
      className,
    },
    ref
  ) => {
    const inputId = id || name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-text-primary mb-1"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-disabled={disabled}
          aria-invalid={error}
          aria-describedby={helperText ? `${inputId}-helper` : undefined}
          placeholder={placeholder}
          className={cn(
            'w-full px-3 py-2 border rounded-md transition-colors',
            'focus:ring-2 focus:ring-primary focus:border-transparent',
            disabled && 'bg-gray-50 cursor-not-allowed',
            error && 'border-red-500 focus:ring-red-500',
            'bg-white',
            className
          )}
        />
        {helperText && (
          <p
            id={`${inputId}-helper`}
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

Input.displayName = 'Input';