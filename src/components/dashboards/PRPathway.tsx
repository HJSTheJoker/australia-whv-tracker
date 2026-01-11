import { useMemo } from 'react';
import { ProgressBar } from '../shared/ProgressBar';
import type { PRProgress, PointsInputs } from '../../types';
import { calculatePoints, PASS_MARKS } from '../../data/prPathways';
import { REGIONAL_WORK_INFO } from '../../data/perthCosts';
import { VISA_COSTS, VISA_INFO } from '../../data/visaCosts';
import { useCurrency } from '../../contexts/CurrencyContext';

interface PRPathwayProps {
  progress: PRProgress;
  pointsInputs: PointsInputs;
  onProgressChange: (progress: PRProgress) => void;
}

export function PRPathway({ progress, pointsInputs, onProgressChange }: PRPathwayProps) {
  const { format, exchangeRate } = useCurrency();

  const pointsResult = useMemo(() => {
    return calculatePoints(pointsInputs);
  }, [pointsInputs]);

  const viability = useMemo(() => {
    const targetVisa = pointsInputs.regionalNomination ? '491' : pointsInputs.stateNomination ? '190' : '189';
    return PASS_MARKS.getViability(pointsResult.total, targetVisa);
  }, [pointsResult.total, pointsInputs]);

  const regionalProgress = (progress.regionalWorkDays / REGIONAL_WORK_INFO.daysForSecondYear) * 100;

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold">PR Pathway Progress</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Track your journey to permanent residency
        </p>
      </div>
      <div className="card-body space-y-6">
        {/* Points Summary - Hero */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 dark:from-[#1E293B] dark:to-[#1E293B]/50 rounded-2xl p-5">
          <div className="flex justify-between items-center mb-5">
            <div>
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Estimated Points</p>
              <p className="text-4xl font-bold gradient-text">{pointsResult.total}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1">Pass Mark</p>
              <p className="text-2xl font-bold text-gray-700 dark:text-gray-300">65</p>
            </div>
          </div>

          {/* Points Breakdown */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm border-t border-gray-200 dark:border-[#334155] pt-4">
            {Object.entries(pointsResult.breakdown).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <span className="font-bold text-gray-900 dark:text-white">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Viability Assessment */}
        <div
          className={`rounded-2xl p-5 ${
            viability.likelihood === 'high'
              ? 'bg-gradient-to-r from-secondary/10 to-secondary/5 border border-secondary/30'
              : viability.likelihood === 'medium'
              ? 'bg-gradient-to-r from-amber-50 to-amber-50/50 dark:from-amber-900/20 dark:to-amber-900/10 border border-amber-300 dark:border-amber-700/30'
              : viability.likelihood === 'low'
              ? 'bg-gradient-to-r from-orange-50 to-orange-50/50 dark:from-orange-900/20 dark:to-orange-900/10 border border-orange-300 dark:border-orange-700/30'
              : 'bg-gradient-to-r from-danger/10 to-danger/5 border border-danger/30'
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            {viability.likelihood === 'high' && (
              <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
            <span className={`font-bold text-lg ${
              viability.likelihood === 'high' ? 'text-secondary' :
              viability.likelihood === 'medium' ? 'text-amber-700 dark:text-amber-300' :
              viability.likelihood === 'low' ? 'text-orange-700 dark:text-orange-300' :
              'text-danger'
            }`}>
              {viability.likelihood === 'high' ? 'Strong Chance' :
               viability.likelihood === 'medium' ? 'Good Chance' :
               viability.likelihood === 'low' ? 'Possible' : 'Need More Points'}
            </span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">{viability.message}</p>
        </div>

        {/* Regional Work Tracker */}
        <div className="bg-gray-50 dark:bg-[#1E293B]/50 rounded-2xl p-5">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Regional Work Days
            </span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">
              {progress.regionalWorkDays} / {REGIONAL_WORK_INFO.daysForSecondYear}
            </span>
          </div>
          <ProgressBar
            value={progress.regionalWorkDays}
            max={REGIONAL_WORK_INFO.daysForSecondYear}
            showPercentage={false}
            color={regionalProgress >= 100 ? 'secondary' : 'primary'}
            size="lg"
          />
          <div className="mt-3">
            <input
              type="range"
              min={0}
              max={88}
              value={progress.regionalWorkDays}
              onChange={(e) => onProgressChange({
                ...progress,
                regionalWorkDays: parseInt(e.target.value),
              })}
              className="w-full accent-primary"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Perth is designated regional - FIFO mining work counts!
          </p>
        </div>

        {/* Visa Costs Reference */}
        <div className="border-t border-gray-100 dark:border-[#334155] pt-5">
          <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-4">
            Skilled Visa Costs
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Skills Assessment</span>
              <span className="font-semibold">{format(VISA_COSTS.SKILLS_ASSESSMENT_TRA / exchangeRate, 'GBP')} - {format(VISA_COSTS.SKILLS_ASSESSMENT_VETASSESS / exchangeRate, 'GBP')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">English Test (PTE/IELTS)</span>
              <span className="font-semibold">{format(VISA_COSTS.ENGLISH_PTE / exchangeRate, 'GBP')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">Visa 491/190/189</span>
              <span className="font-semibold">{format(VISA_COSTS.VISA_491 / exchangeRate, 'GBP')}</span>
            </div>
          </div>
        </div>

        {/* Pathway Info */}
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-5 text-sm">
          <p className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            Recommended: {VISA_INFO.visa491.name}
          </p>
          <p className="text-gray-600 dark:text-gray-400">
            {VISA_INFO.visa491.description}. {VISA_INFO.visa491.prPathway}
          </p>
        </div>
      </div>
    </div>
  );
}
