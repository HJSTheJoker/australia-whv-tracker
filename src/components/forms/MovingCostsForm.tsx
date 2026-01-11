import { NumberInput } from '../shared/NumberInput';
import type { MovingCosts } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';

interface MovingCostsFormProps {
  costs: MovingCosts;
  onChange: (costs: MovingCosts) => void;
}

export function MovingCostsForm({ costs, onChange }: MovingCostsFormProps) {
  const { exchangeRate, format } = useCurrency();

  const updateField = <K extends keyof MovingCosts>(field: K, value: MovingCosts[K]) => {
    onChange({ ...costs, [field]: value });
  };

  // Calculate totals
  const audCosts =
    costs.visaFee +
    costs.weeklyAccommodation * costs.accommodationWeeks +
    costs.hrLicenseCost +
    costs.monthlyInsurance * costs.insuranceMonths;

  const gbpCosts = costs.flights + costs.otherCosts;
  const totalGBP = gbpCosts + audCosts / exchangeRate;

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold">Moving Costs</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Estimated costs for your move to Australia
        </p>
      </div>
      <div className="card-body space-y-6">
        {/* Visa Fee - Fixed */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            WHV 417 Visa Fee
          </label>
          <div className="flex items-center gap-2">
            <NumberInput
              value={costs.visaFee}
              onChange={(v) => updateField('visaFee', v)}
              prefix="$"
              suffix="AUD"
              disabled
            />
            <span className="text-xs text-gray-500 whitespace-nowrap">
              ({format(costs.visaFee / exchangeRate, 'GBP')})
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Official visa application fee - cannot be changed
          </p>
        </div>

        {/* Flights */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Flights (UK to Perth)
          </label>
          <NumberInput
            value={costs.flights}
            onChange={(v) => updateField('flights', v)}
            min={0}
            prefix="£"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            One-way flight - check Skyscanner for current prices
          </p>
        </div>

        {/* Accommodation */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Weeks of Accommodation
            </label>
            <NumberInput
              value={costs.accommodationWeeks}
              onChange={(v) => updateField('accommodationWeeks', v)}
              min={1}
              max={12}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Weekly Rate
            </label>
            <NumberInput
              value={costs.weeklyAccommodation}
              onChange={(v) => updateField('weeklyAccommodation', v)}
              min={0}
              prefix="$"
              suffix="AUD"
            />
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 -mt-4">
          Initial accommodation before FIFO starts ({format(costs.weeklyAccommodation * costs.accommodationWeeks / exchangeRate, 'GBP')} total)
        </p>

        {/* HR License */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            WA HR Truck License
          </label>
          <div className="flex items-center gap-2">
            <NumberInput
              value={costs.hrLicenseCost}
              onChange={(v) => updateField('hrLicenseCost', v)}
              min={0}
              prefix="$"
              suffix="AUD"
            />
            <span className="text-xs text-gray-500 whitespace-nowrap">
              ({format(costs.hrLicenseCost / exchangeRate, 'GBP')})
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Heavy Rigid license + training for dump truck operation
          </p>
        </div>

        {/* Health Insurance */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Insurance Months
            </label>
            <NumberInput
              value={costs.insuranceMonths}
              onChange={(v) => updateField('insuranceMonths', v)}
              min={1}
              max={12}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Monthly Premium
            </label>
            <NumberInput
              value={costs.monthlyInsurance}
              onChange={(v) => updateField('monthlyInsurance', v)}
              min={0}
              prefix="$"
              suffix="AUD"
            />
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 -mt-4">
          Overseas Visitor Health Cover (OVHC) - required for WHV
        </p>

        {/* Other Costs */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Other Costs
          </label>
          <NumberInput
            value={costs.otherCosts}
            onChange={(v) => updateField('otherCosts', v)}
            min={0}
            prefix="£"
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Misc: phone SIM, initial supplies, transport from airport, etc.
          </p>
        </div>

        {/* Total */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-700 dark:text-gray-300">
              Total Moving Costs
            </span>
            <div className="text-right">
              <span className="text-xl font-bold text-primary">
                £{Math.round(totalGBP).toLocaleString()}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                (${Math.round(totalGBP * exchangeRate).toLocaleString()} AUD)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
