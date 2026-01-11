import type { SavingsProfile, MovingCosts, SavingsProjection } from '../types';

// Calculate total moving costs in GBP
export function calculateTotalMovingCosts(
  costs: MovingCosts,
  exchangeRate: number
): number {
  const audCosts =
    costs.visaFee +
    costs.weeklyAccommodation * costs.accommodationWeeks +
    costs.hrLicenseCost +
    costs.monthlyInsurance * costs.insuranceMonths;

  const audToGbp = audCosts / exchangeRate;
  const gbpCosts = costs.flights + costs.otherCosts;

  return audToGbp + gbpCosts;
}

// Calculate total target amount (moving costs + buffer)
export function calculateTargetAmount(
  costs: MovingCosts,
  buffer: number,
  exchangeRate: number
): number {
  return calculateTotalMovingCosts(costs, exchangeRate) + buffer;
}

// Calculate monthly savings capacity
export function calculateMonthlySavings(profile: SavingsProfile): number {
  return Math.max(0, profile.monthlyIncome - profile.monthlyExpenses);
}

// Calculate months until target reached
export function calculateMonthsToTarget(
  currentSavings: number,
  monthlySavings: number,
  targetAmount: number
): number {
  if (currentSavings >= targetAmount) return 0;
  if (monthlySavings <= 0) return Infinity;

  const deficit = targetAmount - currentSavings;
  return Math.ceil(deficit / monthlySavings);
}

// Calculate projected date when target will be reached
export function calculateTargetDate(
  currentSavings: number,
  monthlySavings: number,
  targetAmount: number
): Date | null {
  const months = calculateMonthsToTarget(currentSavings, monthlySavings, targetAmount);

  if (months === Infinity) return null;

  const targetDate = new Date();
  targetDate.setMonth(targetDate.getMonth() + months);
  return targetDate;
}

// Generate savings projections for chart
export function generateSavingsProjections(
  currentSavings: number,
  monthlySavings: number,
  targetAmount: number,
  months: number = 24
): SavingsProjection[] {
  const projections: SavingsProjection[] = [];
  let runningTotal = currentSavings;
  const startDate = new Date();

  for (let month = 0; month <= months; month++) {
    const date = new Date(startDate);
    date.setMonth(date.getMonth() + month);

    if (month > 0) {
      runningTotal += monthlySavings;
    }

    projections.push({
      month,
      date,
      totalSavings: Math.round(runningTotal),
      targetAmount,
    });
  }

  return projections;
}

// Format currency
export function formatCurrency(
  amount: number,
  currency: 'GBP' | 'AUD',
  decimals: number = 0
): string {
  const symbol = currency === 'GBP' ? '£' : '$';
  const formatted = amount.toLocaleString('en-AU', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${symbol}${formatted}`;
}

// Convert between currencies
export function convertCurrency(
  amount: number,
  from: 'GBP' | 'AUD',
  to: 'GBP' | 'AUD',
  exchangeRate: number // GBP to AUD rate
): number {
  if (from === to) return amount;
  if (from === 'GBP' && to === 'AUD') return amount * exchangeRate;
  return amount / exchangeRate;
}

// Format date nicely
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
  });
}

// Calculate regional work progress
export function calculateRegionalProgress(
  daysWorked: number,
  targetDays: number = 88
): { percentage: number; daysRemaining: number } {
  const percentage = Math.min(100, (daysWorked / targetDays) * 100);
  const daysRemaining = Math.max(0, targetDays - daysWorked);
  return { percentage, daysRemaining };
}
