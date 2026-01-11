import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { UK_COSTS } from '../../data/ukCosts';
import { PERTH_COSTS, FIFO_INFO } from '../../data/perthCosts';
import { useCurrency } from '../../contexts/CurrencyContext';

interface CostComparisonProps {
  isFifo?: boolean;
}

export function CostComparison({ isFifo: initialFifo = true }: CostComparisonProps) {
  const [isFifo, setIsFifo] = useState(initialFifo);
  const { exchangeRate, displayCurrency } = useCurrency();

  const data = useMemo(() => {
    const categories = [
      {
        category: 'Rent',
        uk: UK_COSTS.rent.shareHouse,
        perth: PERTH_COSTS.rent.shareHouse,
        fifoMultiplier: FIFO_INFO.costReductions.rent,
      },
      {
        category: 'Groceries',
        uk: UK_COSTS.groceries.moderate,
        perth: PERTH_COSTS.groceries.moderate,
        fifoMultiplier: FIFO_INFO.costReductions.groceries,
      },
      {
        category: 'Transport',
        uk: UK_COSTS.transport.publicTransport + UK_COSTS.transport.fuel * 0.5,
        perth: PERTH_COSTS.transport.publicTransport + PERTH_COSTS.transport.fuel * 0.5,
        fifoMultiplier: FIFO_INFO.costReductions.transport,
      },
      {
        category: 'Utilities',
        uk: UK_COSTS.utilities.electricity + UK_COSTS.utilities.water + UK_COSTS.utilities.gas + UK_COSTS.utilities.internet,
        perth: PERTH_COSTS.utilities.electricity + PERTH_COSTS.utilities.water + PERTH_COSTS.utilities.gas + PERTH_COSTS.utilities.internet,
        fifoMultiplier: FIFO_INFO.costReductions.utilities,
      },
      {
        category: 'Entertainment',
        uk: UK_COSTS.entertainment.moderate,
        perth: PERTH_COSTS.entertainment.moderate,
        fifoMultiplier: FIFO_INFO.costReductions.entertainment,
      },
    ];

    return categories.map((cat) => {
      let perthCost = cat.perth;
      if (isFifo) {
        perthCost = cat.perth * cat.fifoMultiplier;
      }

      // Convert to display currency
      const ukDisplay = displayCurrency === 'GBP' ? cat.uk : cat.uk * exchangeRate;
      const perthDisplay = displayCurrency === 'GBP' ? perthCost / exchangeRate : perthCost;

      return {
        category: cat.category,
        UK: Math.round(ukDisplay),
        Perth: Math.round(perthDisplay),
      };
    });
  }, [isFifo, exchangeRate, displayCurrency]);

  const totals = useMemo(() => {
    const ukTotal = data.reduce((sum, d) => sum + d.UK, 0);
    const perthTotal = data.reduce((sum, d) => sum + d.Perth, 0);
    return { uk: ukTotal, perth: perthTotal };
  }, [data]);

  const currencySymbol = displayCurrency === 'GBP' ? '£' : '$';

  return (
    <div className="card">
      <div className="card-header flex justify-between items-start">
        <div>
          <h2 className="text-lg font-semibold">Cost of Living Comparison</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Monthly expenses: UK vs Perth
          </p>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={isFifo}
            onChange={(e) => setIsFifo(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400">FIFO lifestyle</span>
        </label>
      </div>
      <div className="card-body">
        <div className="h-64">
          <ResponsiveContainer width="100%" height={256} minWidth={300}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis
                dataKey="category"
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${currencySymbol}${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  padding: '12px 16px',
                }}
                formatter={(value) => value !== undefined ? [`${currencySymbol}${value}`, ''] : null}
              />
              <Legend wrapperStyle={{ paddingTop: '16px' }} />
              <Bar dataKey="UK" fill="#6366F1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="Perth" fill="#F59E0B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Totals */}
        <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-[#334155]">
          <div className="text-center p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">UK Monthly</p>
            <p className="text-2xl font-bold text-indigo-500 mt-1">
              {currencySymbol}{totals.uk.toLocaleString()}
            </p>
          </div>
          <div className="text-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Perth {isFifo && '(FIFO)'}
            </p>
            <p className="text-2xl font-bold text-amber-500 mt-1">
              {currencySymbol}{totals.perth.toLocaleString()}
            </p>
          </div>
        </div>

        {isFifo && (
          <div className="mt-4 bg-gradient-to-r from-amber-50 to-amber-50/50 dark:from-amber-900/20 dark:to-amber-900/10 border border-amber-200 dark:border-amber-700/30 rounded-xl p-4 text-sm">
            <p className="font-semibold text-amber-800 dark:text-amber-200 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              FIFO Benefits
            </p>
            <p className="text-amber-700 dark:text-amber-300 mt-2">
              Accommodation and meals are typically provided on-site during your roster,
              significantly reducing your living costs. Based on 2/1 roster (2 weeks on, 1 week off).
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
