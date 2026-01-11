import { useMemo } from 'react';
import { ProgressBar } from '../shared/ProgressBar';
import type { SavingsProfile, MovingCosts } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import {
  calculateTotalMovingCosts,
  calculateTargetAmount,
  calculateMonthlySavings,
  calculateMonthsToTarget,
  calculateTargetDate,
  formatDate,
} from '../../utils/calculations';

interface SavingsProgressProps {
  profile: SavingsProfile;
  costs: MovingCosts;
}

export function SavingsProgress({ profile, costs }: SavingsProgressProps) {
  const { exchangeRate, format } = useCurrency();

  const calculations = useMemo(() => {
    const movingCosts = calculateTotalMovingCosts(costs, exchangeRate);
    const targetAmount = calculateTargetAmount(costs, profile.targetBuffer, exchangeRate);
    const monthlySavings = calculateMonthlySavings(profile);
    const monthsToTarget = calculateMonthsToTarget(profile.currentSavings, monthlySavings, targetAmount);
    const targetDate = calculateTargetDate(profile.currentSavings, monthlySavings, targetAmount);
    const progress = (profile.currentSavings / targetAmount) * 100;

    return {
      movingCosts,
      targetAmount,
      monthlySavings,
      monthsToTarget,
      targetDate,
      progress,
    };
  }, [profile, costs, exchangeRate]);

  const isReady = profile.currentSavings >= calculations.targetAmount;

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold">Savings Progress</h2>
      </div>
      <div className="card-body space-y-6">
        {/* Main Progress - Hero Section */}
        <div>
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Current Savings</p>
              <p className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                {format(profile.currentSavings, 'GBP')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Target</p>
              <p className="text-3xl font-bold tracking-tight gradient-text">
                {format(calculations.targetAmount, 'GBP')}
              </p>
            </div>
          </div>
          <ProgressBar
            value={profile.currentSavings}
            max={calculations.targetAmount}
            color={isReady ? 'secondary' : 'primary'}
            size="lg"
          />
        </div>

        {/* Target Breakdown */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 dark:bg-[#1E293B]/50 rounded-xl p-4">
            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wide">Moving Costs</p>
            <p className="font-bold text-lg mt-1">{format(calculations.movingCosts, 'GBP')}</p>
          </div>
          <div className="bg-gray-50 dark:bg-[#1E293B]/50 rounded-xl p-4">
            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium uppercase tracking-wide">Buffer</p>
            <p className="font-bold text-lg mt-1">{format(profile.targetBuffer, 'GBP')}</p>
          </div>
        </div>

        {/* Timeline Status */}
        {isReady ? (
          <div className="bg-gradient-to-r from-secondary/10 to-secondary/5 border border-secondary/30 rounded-2xl p-5 text-center">
            <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-secondary font-bold text-xl">
              You're ready to move!
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              You have enough saved for moving costs plus your buffer
            </p>
          </div>
        ) : calculations.monthlySavings > 0 ? (
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/30 rounded-2xl p-5">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">Ready by</p>
                <p className="text-2xl font-bold gradient-text">
                  {calculations.targetDate ? formatDate(calculations.targetDate) : 'N/A'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-1">Months left</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {calculations.monthsToTarget === Infinity ? '—' : calculations.monthsToTarget}
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-primary/20">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Saving {format(calculations.monthlySavings, 'GBP')}/month • Need{' '}
                <span className="font-semibold text-gray-900 dark:text-white">
                  {format(calculations.targetAmount - profile.currentSavings, 'GBP')}
                </span>{' '}
                more
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-danger/10 to-danger/5 border border-danger/30 rounded-2xl p-5 text-center">
            <div className="w-12 h-12 rounded-full bg-danger/20 flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <p className="text-danger font-bold text-lg">
              No monthly savings capacity
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Reduce expenses or increase income to start saving
            </p>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100 dark:border-[#334155]">
          <div className="text-center">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Progress</p>
            <p className="font-bold text-lg mt-1">{Math.min(100, calculations.progress).toFixed(0)}%</p>
          </div>
          <div className="text-center border-x border-gray-100 dark:border-[#334155]">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Monthly</p>
            <p className="font-bold text-lg mt-1">{format(calculations.monthlySavings, 'GBP')}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Remaining</p>
            <p className="font-bold text-lg mt-1">
              {format(Math.max(0, calculations.targetAmount - profile.currentSavings), 'GBP')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
