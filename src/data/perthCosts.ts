// Monthly costs in AUD for Perth, Western Australia
export const PERTH_COSTS = {
  rent: {
    shareHouse: 900,              // per room in shared house
    oneBedApartment: 1800,        // CBD/inner suburbs
    twoBedApartment: 2200,
    studio: 1400,
  },
  utilities: {
    electricity: 120,
    water: 60,
    gas: 50,
    internet: 70,
  },
  transport: {
    publicTransport: 150,         // SmartRider monthly
    carInsurance: 100,            // basic TPPD
    fuel: 200,                    // moderate usage
    registration: 65,             // monthly equivalent
  },
  groceries: {
    budget: 350,
    moderate: 500,
    comfortable: 700,
  },
  phone: {
    budget: 30,
    standard: 50,
    premium: 80,
  },
  healthcare: {
    ovhc: 120,                    // Overseas Visitor Health Cover
    privateInsurance: 200,        // after PR
    medicare: 0,                  // after PR
  },
  entertainment: {
    minimal: 100,
    moderate: 250,
    social: 400,
  },
};

// FIFO (Fly-In Fly-Out) specific adjustments
// FIFO workers typically work 2 weeks on / 1 week off or similar rosters
export const FIFO_INFO = {
  typicalRosters: [
    { name: '2/1', description: '2 weeks on, 1 week off', daysOn: 14, daysOff: 7 },
    { name: '8/6', description: '8 days on, 6 days off', daysOn: 8, daysOff: 6 },
    { name: '4/3', description: '4 days on, 3 days off', daysOn: 4, daysOff: 3 },
  ],

  // What's typically provided on-site
  providedOnSite: {
    accommodation: true,
    meals: true,              // breakfast, lunch, dinner
    laundry: true,
    gym: true,
    internet: true,           // usually limited
    flights: true,            // to/from Perth
  },

  // Cost reduction multipliers when on FIFO
  // e.g., 0.4 means you only pay 40% of normal costs
  costReductions: {
    rent: 0.4,                // Still need base when home, but much less
    groceries: 0.4,           // Meals provided on-site
    transport: 0.3,           // Flights provided, minimal driving
    utilities: 0.5,           // Reduced usage when away
    entertainment: 0.6,       // Less time in Perth
  },

  // Typical FIFO dump truck operator salary range (AUD per year)
  salaryRange: {
    entry: 80000,             // Starting out
    experienced: 120000,      // 2-3 years
    senior: 150000,           // 5+ years
  },
};

// Regional work info for WHV requirements
export const REGIONAL_WORK_INFO = {
  perthIsRegional: true,      // Perth is designated regional!
  eligibleIndustries: [
    'Mining',
    'Construction',
    'Agriculture',
    'Fishing',
    'Forestry',
    'Tourism and hospitality (in regional areas)',
  ],
  daysForSecondYear: 88,
  monthsForThirdYear: 6,
};
