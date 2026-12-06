import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  name?: string;
  id?: string;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      value,
      onChange,
      disabled = false,
      error = false,
      helperText,
      name,
      id,
      options,
      placeholder,
      className,
    },
    ref
  ) => {
    const selectId = id || name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-text-primary mb-1"
          >
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-disabled={disabled}
          aria-invalid={error}
          aria-describedby={helperText ? `${selectId}-helper` : undefined}
          className={cn(
            'w-full px-3 py-2 border rounded-md transition-colors',
            'focus:ring-2 focus:ring-primary focus:border-transparent',
            disabled && 'bg-gray-50 cursor-not-allowed',
            error && 'border-red-500 focus:ring-red-500',
            'bg-white appearance-none',
            className
          )}
        >
          {placeholder && !value && (
            <option value="" disabled className="text-gray-400">
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {helperText && (
          <p
            id={`${selectId}-helper`}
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

Select.displayName = 'Select';