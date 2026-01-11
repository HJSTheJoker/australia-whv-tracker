import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import type { SavingsProfile, MovingCosts } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import {
  calculateTargetAmount,
  calculateMonthlySavings,
  generateSavingsProjections,
  formatDate,
} from '../../utils/calculations';

interface SavingsChartProps {
  profile: SavingsProfile;
  costs: MovingCosts;
}

export function SavingsChart({ profile, costs }: SavingsChartProps) {
  const { exchangeRate } = useCurrency();

  const data = useMemo(() => {
    const targetAmount = calculateTargetAmount(costs, profile.targetBuffer, exchangeRate);
    const monthlySavings = calculateMonthlySavings(profile);

    const projections = generateSavingsProjections(
      profile.currentSavings,
      monthlySavings,
      targetAmount,
      24
    );

    return projections.map((p) => ({
      month: formatDate(p.date),
      savings: p.totalSavings,
      target: p.targetAmount,
    }));
  }, [profile, costs, exchangeRate]);

  const targetAmount = calculateTargetAmount(costs, profile.targetBuffer, exchangeRate);

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold">Savings Projection</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          24-month forecast based on current savings rate
        </p>
      </div>
      <div className="card-body">
        <div className="h-64">
          <ResponsiveContainer width="100%" height={256} minWidth={300}>
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0066FF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0066FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `£${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
                  padding: '12px 16px',
                }}
                formatter={(value) => value !== undefined ? [`£${Number(value).toLocaleString()}`, 'Savings'] : null}
              />
              <ReferenceLine
                y={targetAmount}
                stroke="#10B981"
                strokeDasharray="6 4"
                strokeWidth={2}
                label={{
                  value: 'Target',
                  position: 'right',
                  fill: '#10B981',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              />
              <Area
                type="monotone"
                dataKey="savings"
                stroke="#0066FF"
                strokeWidth={3}
                fill="url(#savingsGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-gray-600 dark:text-gray-400">Projected Savings</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-0.5 bg-secondary" style={{ borderStyle: 'dashed' }} />
            <span className="text-gray-600 dark:text-gray-400">Target</span>
          </div>
        </div>
      </div>
    </div>
  );
}
