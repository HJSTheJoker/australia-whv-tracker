import { useCurrency } from '../../contexts/CurrencyContext';
import type { Currency } from '../../types';

export function CurrencyToggle() {
  const { displayCurrency, setDisplayCurrency } = useCurrency();

  const options: { value: Currency; label: string; symbol: string }[] = [
    { value: 'GBP', label: 'GBP', symbol: '£' },
    { value: 'AUD', label: 'AUD', symbol: '$' },
  ];

  return (
    <div className="inline-flex rounded-xl bg-gray-100 dark:bg-[#1E293B] p-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => setDisplayCurrency(option.value)}
          className={`
            px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200
            ${
              displayCurrency === option.value
                ? 'bg-white dark:bg-[#334155] text-primary shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }
          `}
        >
          <span className="mr-1">{option.symbol}</span>
          {option.label}
        </button>
      ))}
    </div>
  );
}
