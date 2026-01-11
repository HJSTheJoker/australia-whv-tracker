import { NumberInput } from '../shared/NumberInput';
import type { SavingsProfile } from '../../types';

interface SavingsFormProps {
  profile: SavingsProfile;
  onChange: (profile: SavingsProfile) => void;
}

export function SavingsForm({ profile, onChange }: SavingsFormProps) {
  const monthlySavings = Math.max(0, profile.monthlyIncome - profile.monthlyExpenses);

  const updateField = <K extends keyof SavingsProfile>(field: K, value: SavingsProfile[K]) => {
    onChange({ ...profile, [field]: value });
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold">Your Current Finances</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          All amounts in GBP
        </p>
      </div>
      <div className="card-body space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Current Savings
          </label>
          <NumberInput
            value={profile.currentSavings}
            onChange={(v) => updateField('currentSavings', v)}
            min={0}
            prefix="£"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Monthly Income (after tax)
          </label>
          <NumberInput
            value={profile.monthlyIncome}
            onChange={(v) => updateField('monthlyIncome', v)}
            min={0}
            prefix="£"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Monthly Expenses
          </label>
          <NumberInput
            value={profile.monthlyExpenses}
            onChange={(v) => updateField('monthlyExpenses', v)}
            min={0}
            prefix="£"
          />
        </div>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Monthly Savings Capacity
            </span>
            <span className={`text-lg font-bold ${monthlySavings > 0 ? 'text-secondary' : 'text-danger'}`}>
              £{monthlySavings.toLocaleString()}
            </span>
          </div>
          {monthlySavings <= 0 && (
            <p className="text-sm text-danger mt-1">
              Expenses exceed income - reduce expenses to save
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Target Buffer (landing money)
          </label>
          <NumberInput
            value={profile.targetBuffer}
            onChange={(v) => updateField('targetBuffer', v)}
            min={0}
            prefix="£"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Money you want available after all moving costs
          </p>
        </div>
      </div>
    </div>
  );
}
