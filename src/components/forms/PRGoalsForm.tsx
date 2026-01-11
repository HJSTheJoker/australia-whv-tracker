import { NumberInput } from '../shared/NumberInput';
import type { PointsInputs } from '../../types';

interface PRGoalsFormProps {
  inputs: PointsInputs;
  onChange: (inputs: PointsInputs) => void;
}

export function PRGoalsForm({ inputs, onChange }: PRGoalsFormProps) {
  const updateField = <K extends keyof PointsInputs>(field: K, value: PointsInputs[K]) => {
    onChange({ ...inputs, [field]: value });
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold">PR Points Calculator</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Estimate your skilled migration points
        </p>
      </div>
      <div className="card-body space-y-4">
        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Your Age
          </label>
          <NumberInput
            value={inputs.age}
            onChange={(v) => updateField('age', v)}
            min={18}
            max={50}
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Age 25-32 gets maximum 30 points
          </p>
        </div>

        {/* English Level */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            English Proficiency
          </label>
          <select
            value={inputs.englishLevel}
            onChange={(e) => updateField('englishLevel', e.target.value as PointsInputs['englishLevel'])}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
            <option value="competent">Competent (IELTS 6 / PTE 50) - 0 pts</option>
            <option value="proficient">Proficient (IELTS 7 / PTE 65) - 10 pts</option>
            <option value="superior">Superior (IELTS 8 / PTE 79) - 20 pts</option>
          </select>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Higher English scores add significant points
          </p>
        </div>

        {/* Qualifications */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Qualifications
          </label>
          <select
            value={inputs.qualifications}
            onChange={(e) => updateField('qualifications', e.target.value as PointsInputs['qualifications'])}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
            <option value="none">No formal qualifications - 0 pts</option>
            <option value="trade">Trade Certificate (Cert III/IV) - 10 pts</option>
            <option value="bachelor">Bachelor Degree - 15 pts</option>
            <option value="masters_phd">Masters or PhD - 20 pts</option>
          </select>
        </div>

        {/* Overseas Experience */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Years of Overseas Work Experience (in nominated occupation)
          </label>
          <NumberInput
            value={inputs.overseasExperience}
            onChange={(v) => updateField('overseasExperience', v)}
            min={0}
            max={20}
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Must be in your nominated skilled occupation
          </p>
        </div>

        {/* Australian Experience */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Years of Australian Work Experience (in nominated occupation)
          </label>
          <NumberInput
            value={inputs.australianExperience}
            onChange={(v) => updateField('australianExperience', v)}
            min={0}
            max={10}
          />
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Australian experience is weighted more heavily
          </p>
        </div>

        {/* Nomination Type */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Visa Pathway
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              checked={inputs.regionalNomination}
              onChange={() => {
                updateField('regionalNomination', true);
                updateField('stateNomination', false);
              }}
              className="w-4 h-4 text-primary"
            />
            <span className="text-sm">Regional (491) - 15 bonus points</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              checked={inputs.stateNomination && !inputs.regionalNomination}
              onChange={() => {
                updateField('stateNomination', true);
                updateField('regionalNomination', false);
              }}
              className="w-4 h-4 text-primary"
            />
            <span className="text-sm">State Nominated (190) - 5 bonus points</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              checked={!inputs.stateNomination && !inputs.regionalNomination}
              onChange={() => {
                updateField('stateNomination', false);
                updateField('regionalNomination', false);
              }}
              className="w-4 h-4 text-primary"
            />
            <span className="text-sm">Independent (189) - No bonus points</span>
          </label>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            491 regional visa is often the most accessible pathway
          </p>
        </div>
      </div>
    </div>
  );
}
