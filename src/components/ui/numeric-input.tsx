import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { formatNumber, parseNumeric } from '@/lib/utils';

interface NumericInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
}

export function NumericInput({ value, onChange, prefix, ...props }: NumericInputProps) {
  const [displayValue, setDisplayValue] = useState(formatNumber(value));

  useEffect(() => {
    setDisplayValue(formatNumber(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = parseNumeric(rawValue);
    setDisplayValue(formatNumber(numericValue));
    onChange(numericValue);
  };

  return (
    <div className="relative">
      {prefix && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">
          {prefix}
        </span>
      )}
      <Input
        {...props}
        className={`${prefix ? 'pl-10' : ''} ${props.className || ''}`}
        value={displayValue}
        onChange={handleChange}
      />
    </div>
  );
}
