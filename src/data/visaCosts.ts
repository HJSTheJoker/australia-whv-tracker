// All costs in AUD unless otherwise noted
export const VISA_COSTS = {
  // Working Holiday Visa
  WHV_417: 635,

  // Skilled Visas
  SKILLS_ASSESSMENT_TRA: 450,      // Trades Recognition Australia
  SKILLS_ASSESSMENT_VETASSESS: 630,

  // English Tests
  ENGLISH_PTE: 410,
  ENGLISH_IELTS: 395,

  // Medical & Police
  HEALTH_EXAM: 400,
  POLICE_CHECK_UK_GBP: 18,        // ACRO certificate (in GBP)
  POLICE_CHECK_AU: 50,             // AFP national police check

  // Skilled Migration Visas
  VISA_189: 4640,                  // Skilled Independent
  VISA_190: 4640,                  // Skilled Nominated
  VISA_491: 4640,                  // Skilled Work Regional
  VISA_887: 430,                   // Skilled Regional (PR from 491)
};

export const VISA_INFO = {
  whv417: {
    name: 'Working Holiday Visa (subclass 417)',
    description: 'Live and work in Australia for up to 12 months',
    processingTime: '14-33 days',
    ageLimit: 30, // must apply before 31st birthday
    eligibleCountries: ['UK', 'Ireland', 'Canada', 'France', 'Germany', 'Italy', 'Netherlands', 'Belgium', 'Sweden', 'Norway', 'Denmark', 'Finland', 'Japan', 'South Korea', 'Taiwan', 'Hong Kong'],
    workRestrictions: 'Can work for same employer up to 6 months (longer in regional areas)',
    secondYearRequirement: '88 days of specified work in regional Australia',
    thirdYearRequirement: '6 months of specified work in regional Australia during second WHV',
  },
  visa190: {
    name: 'Skilled Nominated (subclass 190)',
    description: 'Permanent residence with state/territory nomination',
    pointsRequired: 65,
    typicalPoints: 75,
    nominationPoints: 5,
  },
  visa491: {
    name: 'Skilled Work Regional (subclass 491)',
    description: '5-year provisional visa leading to PR via 191',
    pointsRequired: 65,
    typicalPoints: 70,
    nominationPoints: 15,
    prPathway: 'After 3 years on 491, can apply for 191 (PR)',
  },
  visa189: {
    name: 'Skilled Independent (subclass 189)',
    description: 'Permanent residence without nomination',
    pointsRequired: 65,
    typicalPoints: 90,
  },
};

// Estimated timeline for PR pathway
export const PR_TIMELINE = {
  whvToSecondYear: 12,           // months - first WHV duration
  secondYearToThird: 12,         // months - second WHV duration
  thirdYearDuration: 12,         // months - third WHV duration
  skillsAssessment: 2,           // months processing
  visaProcessing491: 6,          // months average for 491
  visaProcessing190: 8,          // months average for 190
  visaProcessing189: 12,         // months average for 189
  yearOn491ForPR: 36,            // months living in regional area before 191 eligible
};
