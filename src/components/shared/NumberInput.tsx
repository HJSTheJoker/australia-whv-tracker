import { useState, useEffect, type ChangeEvent, type KeyboardEvent } from 'react';

interface NumberInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  disabled?: boolean;
}

export function NumberInput({
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  decimals = 0,
  className = '',
  disabled = false,
}: NumberInputProps) {
  const [localValue, setLocalValue] = useState(value.toFixed(decimals));

  useEffect(() => {
    setLocalValue(value.toFixed(decimals));
  }, [value, decimals]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value);
  };

  const applyValue = () => {
    let parsed = parseFloat(localValue);

    if (isNaN(parsed)) {
      parsed = value;
    }

    if (min !== undefined && parsed < min) parsed = min;
    if (max !== undefined && parsed > max) parsed = max;

    onChange(parsed);
    setLocalValue(parsed.toFixed(decimals));
  };

  const handleBlur = () => {
    applyValue();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      applyValue();
      (e.target as HTMLInputElement).blur();
    }
  };

  return (
    <div className={`relative flex items-center ${className}`}>
      {prefix && (
        <span className="absolute left-4 text-gray-400 dark:text-gray-500 font-semibold pointer-events-none">
          {prefix}
        </span>
      )}
      <input
        type="text"
        inputMode="decimal"
        value={localValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        step={step}
        disabled={disabled}
        className={`
          w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[#334155]
          bg-white dark:bg-[#1E293B] text-gray-900 dark:text-gray-100
          font-semibold text-base
          focus:border-primary focus:ring-4 focus:ring-primary/10 focus:outline-none
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200
          ${prefix ? 'pl-9' : ''}
          ${suffix ? 'pr-14' : ''}
        `}
      />
      {suffix && (
        <span className="absolute right-4 text-gray-400 dark:text-gray-500 font-medium text-sm pointer-events-none">
          {suffix}
        </span>
      )}
    </div>
  );
}
