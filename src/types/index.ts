// Currency types
export type Currency = 'GBP' | 'AUD';

// User's current financial situation
export interface SavingsProfile {
  currentSavings: number;           // in GBP
  monthlyIncome: number;            // in GBP
  monthlyExpenses: number;          // in GBP
  targetBuffer: number;             // in GBP (default £6,500)
}

// Moving costs breakdown
export interface MovingCosts {
  visaFee: number;                  // AUD $635
  flights: number;                  // GBP
  accommodationWeeks: number;       // weeks before FIFO starts
  weeklyAccommodation: number;      // AUD per week
  hrLicenseCost: number;            // AUD
  insuranceMonths: number;          // months of coverage
  monthlyInsurance: number;         // AUD per month
  otherCosts: number;               // GBP for misc
}

// Cost of living comparison item
export interface CostOfLivingItem {
  category: string;
  ukCost: number;                   // monthly in GBP
  perthCost: number;                // monthly in AUD
  fifoAdjustment: number;           // multiplier (1 = no change, 0.5 = half)
  notes?: string;
}

// PR pathway tracking
export interface PRProgress {
  currentVisaType: 'none' | 'whv_first' | 'whv_second' | 'whv_third' | 'skilled';
  regionalWorkDays: number;         // tracking toward 88 days
  sixMonthRegionalComplete: boolean; // for 3rd year WHV
  targetVisa: '190' | '491' | '189' | null;
}

// Points calculator inputs
export interface PointsInputs {
  age: number;
  englishLevel: 'competent' | 'proficient' | 'superior';
  qualifications: 'none' | 'trade' | 'bachelor' | 'masters_phd';
  overseasExperience: number;       // years in occupation
  australianExperience: number;     // years in Australia
  stateNomination: boolean;         // for 190
  regionalNomination: boolean;      // for 491
}

// Milestone tracking
export interface Milestone {
  id: string;
  name: string;
  type: 'savings' | 'visa' | 'work' | 'pr';
  targetDate: Date | null;
  isComplete: boolean;
  description: string;
  requiredAmount?: number;
}

// Savings projection data point
export interface SavingsProjection {
  month: number;
  date: Date;
  totalSavings: number;
  targetAmount: number;
}

// Main application state
export interface AppState {
  savingsProfile: SavingsProfile;
  movingCosts: MovingCosts;
  prProgress: PRProgress;
  pointsInputs: PointsInputs;
  exchangeRate: number;
  displayCurrency: Currency;
}

// Default values
export const DEFAULT_SAVINGS_PROFILE: SavingsProfile = {
  currentSavings: 0,
  monthlyIncome: 2500,
  monthlyExpenses: 1800,
  targetBuffer: 6500,
};

export const DEFAULT_MOVING_COSTS: MovingCosts = {
  visaFee: 635,
  flights: 1000,
  accommodationWeeks: 2,
  weeklyAccommodation: 350,
  hrLicenseCost: 3000,
  insuranceMonths: 3,
  monthlyInsurance: 150,
  otherCosts: 500,
};

export const DEFAULT_PR_PROGRESS: PRProgress = {
  currentVisaType: 'none',
  regionalWorkDays: 0,
  sixMonthRegionalComplete: false,
  targetVisa: '491',
};

export const DEFAULT_POINTS_INPUTS: PointsInputs = {
  age: 25,
  englishLevel: 'competent',
  qualifications: 'none',
  overseasExperience: 0,
  australianExperience: 0,
  stateNomination: false,
  regionalNomination: true,
};

export const DEFAULT_EXCHANGE_RATE = 1.95; // GBP to AUD
