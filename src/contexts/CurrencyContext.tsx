import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Currency } from '../types';
import { DEFAULT_EXCHANGE_RATE } from '../types';

interface CurrencyContextType {
  displayCurrency: Currency;
  exchangeRate: number;
  setDisplayCurrency: (currency: Currency) => void;
  setExchangeRate: (rate: number) => void;
  convert: (amount: number, from: Currency, to?: Currency) => number;
  format: (amount: number, currency: Currency) => string;
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [displayCurrency, setDisplayCurrency] = useState<Currency>('GBP');
  const [exchangeRate, setExchangeRate] = useState(DEFAULT_EXCHANGE_RATE);

  const convert = useCallback(
    (amount: number, from: Currency, to?: Currency): number => {
      const targetCurrency = to ?? displayCurrency;
      if (from === targetCurrency) return amount;
      if (from === 'GBP' && targetCurrency === 'AUD') return amount * exchangeRate;
      return amount / exchangeRate;
    },
    [displayCurrency, exchangeRate]
  );

  const format = useCallback((amount: number, currency: Currency): string => {
    const symbol = currency === 'GBP' ? '£' : '$';
    const formatted = Math.round(amount).toLocaleString('en-AU');
    return `${symbol}${formatted}`;
  }, []);

  return (
    <CurrencyContext.Provider
      value={{
        displayCurrency,
        exchangeRate,
        setDisplayCurrency,
        setExchangeRate,
        convert,
        format,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
