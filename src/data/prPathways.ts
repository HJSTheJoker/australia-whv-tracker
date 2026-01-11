// Points system for skilled migration
export const POINTS_SYSTEM = {
  age: {
    '18-24': 25,
    '25-32': 30,    // Maximum points
    '33-39': 25,
    '40-44': 15,
    '45+': 0,       // Not eligible for points-tested visas
  },

  english: {
    competent: 0,       // IELTS 6 / PTE 50
    proficient: 10,     // IELTS 7 / PTE 65
    superior: 20,       // IELTS 8 / PTE 79
  },

  qualifications: {
    none: 0,
    trade: 10,          // Cert III/IV in relevant field
    bachelor: 15,       // Bachelor degree
    masters_phd: 20,    // Masters or Doctorate
  },

  // Overseas skilled employment (in nominated occupation)
  overseasExperience: {
    0: 0,
    3: 5,     // 3-4 years
    5: 10,    // 5-7 years
    8: 15,    // 8+ years
  },

  // Australian skilled employment
  australianExperience: {
    0: 0,
    1: 5,     // 1-2 years
    3: 10,    // 3-4 years
    5: 15,    // 5-7 years
    8: 20,    // 8+ years
  },

  // Nomination bonuses
  stateNomination190: 5,
  regionalNomination491: 15,

  // Other points (not implementing all, but noting them)
  other: {
    partnerSkillsEnglish: 10,
    partnerCompetentEnglish: 5,
    singleOrAustralianPartner: 10,
    credentialledCommunityLanguage: 5,
    studyInRegionalAustralia: 5,
    professionalYear: 5,
  },
};

// Calculate points from inputs
export function calculatePoints(inputs: {
  age: number;
  englishLevel: 'competent' | 'proficient' | 'superior';
  qualifications: 'none' | 'trade' | 'bachelor' | 'masters_phd';
  overseasExperience: number;
  australianExperience: number;
  stateNomination: boolean;
  regionalNomination: boolean;
}): { total: number; breakdown: Record<string, number> } {
  const breakdown: Record<string, number> = {};

  // Age points
  if (inputs.age >= 18 && inputs.age <= 24) breakdown.age = 25;
  else if (inputs.age >= 25 && inputs.age <= 32) breakdown.age = 30;
  else if (inputs.age >= 33 && inputs.age <= 39) breakdown.age = 25;
  else if (inputs.age >= 40 && inputs.age <= 44) breakdown.age = 15;
  else breakdown.age = 0;

  // English
  breakdown.english = POINTS_SYSTEM.english[inputs.englishLevel];

  // Qualifications
  breakdown.qualifications = POINTS_SYSTEM.qualifications[inputs.qualifications];

  // Overseas experience
  if (inputs.overseasExperience >= 8) breakdown.overseasExperience = 15;
  else if (inputs.overseasExperience >= 5) breakdown.overseasExperience = 10;
  else if (inputs.overseasExperience >= 3) breakdown.overseasExperience = 5;
  else breakdown.overseasExperience = 0;

  // Australian experience
  if (inputs.australianExperience >= 8) breakdown.australianExperience = 20;
  else if (inputs.australianExperience >= 5) breakdown.australianExperience = 15;
  else if (inputs.australianExperience >= 3) breakdown.australianExperience = 10;
  else if (inputs.australianExperience >= 1) breakdown.australianExperience = 5;
  else breakdown.australianExperience = 0;

  // Nominations (only one applies)
  if (inputs.regionalNomination) {
    breakdown.nomination = 15;
  } else if (inputs.stateNomination) {
    breakdown.nomination = 5;
  } else {
    breakdown.nomination = 0;
  }

  const total = Object.values(breakdown).reduce((sum, val) => sum + val, 0);

  return { total, breakdown };
}

// Mining-related occupations on skilled lists
export const MINING_OCCUPATIONS = [
  { anzsco: '712211', title: 'Driller', list: 'MLTSSL', assessing: 'TRA' },
  { anzsco: '721211', title: 'Earthmoving Plant Operator (General)', list: 'STSOL', assessing: 'TRA' },
  { anzsco: '721214', title: 'Loader Operator', list: 'STSOL', assessing: 'TRA' },
  { anzsco: '721912', title: 'Crane, Hoist or Lift Operator', list: 'STSOL', assessing: 'TRA' },
  { anzsco: '312611', title: 'Safety Inspector', list: 'MLTSSL', assessing: 'VETASSESS' },
  { anzsco: '233611', title: 'Mining Engineer', list: 'MLTSSL', assessing: 'Engineers Australia' },
];

// Pass marks info
export const PASS_MARKS = {
  minimum: 65,
  typical189: 90,     // Very competitive
  typical190: 75,     // Depends on state
  typical491: 70,     // Most accessible

  getViability: (points: number, visa: '189' | '190' | '491') => {
    const typical = visa === '189' ? 90 : visa === '190' ? 75 : 70;

    if (points < 65) {
      return { viable: false, likelihood: 'none' as const, message: `Need ${65 - points} more points to meet minimum` };
    }
    if (points >= typical + 10) {
      return { viable: true, likelihood: 'high' as const, message: 'Strong chance of invitation' };
    }
    if (points >= typical) {
      return { viable: true, likelihood: 'medium' as const, message: 'Good chance, may need to wait' };
    }
    return { viable: true, likelihood: 'low' as const, message: 'Meets minimum but competitive - consider gaining more points' };
  },
};
