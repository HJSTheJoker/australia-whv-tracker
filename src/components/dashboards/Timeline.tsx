import { useMemo } from 'react';
import type { SavingsProfile, MovingCosts, PRProgress } from '../../types';
import { useCurrency } from '../../contexts/CurrencyContext';
import {
  calculateTargetAmount,
  calculateMonthlySavings,
  calculateTargetDate,
  formatDate,
} from '../../utils/calculations';

interface TimelineProps {
  profile: SavingsProfile;
  costs: MovingCosts;
  progress: PRProgress;
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  date: Date | null;
  isComplete: boolean;
  type: 'savings' | 'visa' | 'work' | 'pr';
}

export function Timeline({ profile, costs, progress }: TimelineProps) {
  const { exchangeRate } = useCurrency();

  const milestones = useMemo(() => {
    const targetAmount = calculateTargetAmount(costs, profile.targetBuffer, exchangeRate);
    const monthlySavings = calculateMonthlySavings(profile);
    const readyDate = calculateTargetDate(profile.currentSavings, monthlySavings, targetAmount);
    const isReady = profile.currentSavings >= targetAmount;

    const now = new Date();
    const results: Milestone[] = [];

    // Savings target
    results.push({
      id: 'savings',
      title: 'Savings Target Reached',
      description: 'Have enough for moving costs + buffer',
      date: isReady ? now : readyDate,
      isComplete: isReady,
      type: 'savings',
    });

    // Apply for WHV (1 month before target ready date)
    if (readyDate || isReady) {
      const applyDate = new Date(isReady ? now : readyDate!);
      applyDate.setMonth(applyDate.getMonth() - 1);
      results.push({
        id: 'apply-whv',
        title: 'Apply for WHV 417',
        description: 'Submit visa application online',
        date: applyDate > now ? applyDate : now,
        isComplete: progress.currentVisaType !== 'none',
        type: 'visa',
      });
    }

    // Arrive in Perth
    if (readyDate || isReady) {
      const arriveDate = new Date(isReady ? now : readyDate!);
      results.push({
        id: 'arrive',
        title: 'Arrive in Perth',
        description: 'Land in Australia, start your adventure',
        date: arriveDate > now ? arriveDate : null,
        isComplete: false,
        type: 'work',
      });
    }

    // Get HR License
    if (readyDate || isReady) {
      const licenseDate = new Date(isReady ? now : readyDate!);
      licenseDate.setMonth(licenseDate.getMonth() + 1);
      results.push({
        id: 'hr-license',
        title: 'Obtain HR Truck License',
        description: 'Complete training and get WA HR license',
        date: licenseDate > now ? licenseDate : null,
        isComplete: false,
        type: 'work',
      });
    }

    // Start FIFO
    if (readyDate || isReady) {
      const fifoDate = new Date(isReady ? now : readyDate!);
      fifoDate.setMonth(fifoDate.getMonth() + 2);
      results.push({
        id: 'start-fifo',
        title: 'Start FIFO Work',
        description: 'Begin dump truck operator role',
        date: fifoDate > now ? fifoDate : null,
        isComplete: false,
        type: 'work',
      });
    }

    // 88 days regional work
    const regionalComplete = progress.regionalWorkDays >= 88;
    if (readyDate || isReady) {
      const regionalDate = new Date(isReady ? now : readyDate!);
      regionalDate.setMonth(regionalDate.getMonth() + 5); // ~4-5 months of work
      results.push({
        id: 'regional-88',
        title: '88 Days Regional Work',
        description: 'Qualify for second year WHV',
        date: regionalComplete ? now : (regionalDate > now ? regionalDate : null),
        isComplete: regionalComplete,
        type: 'visa',
      });
    }

    // Second year WHV
    if (readyDate || isReady) {
      const secondYearDate = new Date(isReady ? now : readyDate!);
      secondYearDate.setFullYear(secondYearDate.getFullYear() + 1);
      results.push({
        id: 'second-whv',
        title: 'Second Year WHV',
        description: 'Apply for and receive second year visa',
        date: secondYearDate > now ? secondYearDate : null,
        isComplete: progress.currentVisaType === 'whv_second' || progress.currentVisaType === 'whv_third',
        type: 'visa',
      });
    }

    // PR Application
    if (readyDate || isReady) {
      const prDate = new Date(isReady ? now : readyDate!);
      prDate.setFullYear(prDate.getFullYear() + 2);
      results.push({
        id: 'pr-eligible',
        title: 'PR Application Eligible',
        description: 'Enough experience for skilled visa application',
        date: prDate > now ? prDate : null,
        isComplete: false,
        type: 'pr',
      });
    }

    return results.sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return a.date.getTime() - b.date.getTime();
    });
  }, [profile, costs, progress, exchangeRate]);

  const typeGradients = {
    savings: 'bg-gradient-to-br from-primary to-[#00D4FF]',
    visa: 'bg-gradient-to-br from-secondary to-[#34D399]',
    work: 'bg-gradient-to-br from-accent to-[#FBBF24]',
    pr: 'bg-gradient-to-br from-purple-500 to-[#A855F7]',
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="text-lg font-semibold">Your Journey Timeline</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Key milestones on your path to Australia
        </p>
      </div>
      <div className="card-body">
        <div className="relative">
          {/* Gradient vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-purple-500" />

          {/* Milestones */}
          <div className="space-y-5">
            {milestones.map((milestone, index) => (
              <div key={milestone.id} className="relative flex items-start gap-4 group">
                {/* Dot with gradient */}
                <div
                  className={`
                    relative z-10 w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110
                    ${milestone.isComplete
                      ? 'bg-gradient-to-br from-secondary to-[#34D399] text-white shadow-secondary/30'
                      : typeGradients[milestone.type] + ' text-white shadow-gray-200 dark:shadow-gray-800'
                    }
                  `}
                >
                  {milestone.isComplete ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-xs font-bold">{index + 1}</span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-1">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h3 className={`font-semibold ${milestone.isComplete ? 'text-secondary' : 'text-gray-900 dark:text-white'}`}>
                        {milestone.title}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                        {milestone.description}
                      </p>
                    </div>
                    {milestone.date && (
                      <span className={`text-sm font-medium whitespace-nowrap ${milestone.isComplete ? 'text-secondary' : 'text-gray-500 dark:text-gray-400'}`}>
                        {formatDate(milestone.date)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-gray-100 dark:border-[#334155]">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-primary to-[#00D4FF]" />
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Savings</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-secondary to-[#34D399]" />
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Visa</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-accent to-[#FBBF24]" />
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Work</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-[#A855F7]" />
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">PR</span>
          </div>
        </div>
      </div>
    </div>
  );
}
