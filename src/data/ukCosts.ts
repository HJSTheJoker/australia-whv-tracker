// Monthly costs in GBP for UK (average, outside London)
export const UK_COSTS = {
  rent: {
    shareHouse: 550,              // per room
    oneBedApartment: 850,         // varies significantly by area
    twoBedApartment: 1000,
    studio: 700,
  },
  utilities: {
    electricity: 80,
    water: 35,
    gas: 60,
    internet: 35,
    councilTax: 120,              // Band C average
  },
  transport: {
    publicTransport: 80,
    carInsurance: 60,
    fuel: 100,
    roadTax: 15,                  // monthly equivalent
  },
  groceries: {
    budget: 180,
    moderate: 280,
    comfortable: 400,
  },
  phone: {
    budget: 15,
    standard: 30,
    premium: 50,
  },
  healthcare: {
    nhs: 0,                       // Free at point of use
    dentalCheckup: 25,            // NHS Band 1
  },
  entertainment: {
    minimal: 60,
    moderate: 150,
    social: 250,
  },
};

// Total monthly estimates at different lifestyle levels
export function getUKMonthlyTotal(lifestyle: 'budget' | 'moderate' | 'comfortable'): number {
  const c = UK_COSTS;
  const base = c.utilities.electricity + c.utilities.water + c.utilities.gas +
               c.utilities.internet + c.utilities.councilTax + c.phone.standard;

  switch (lifestyle) {
    case 'budget':
      return c.rent.shareHouse + base + c.transport.publicTransport +
             c.groceries.budget + c.entertainment.minimal;
    case 'moderate':
      return c.rent.oneBedApartment + base + c.transport.publicTransport +
             c.groceries.moderate + c.entertainment.moderate;
    case 'comfortable':
      return c.rent.oneBedApartment + base + c.transport.carInsurance +
             c.transport.fuel + c.groceries.comfortable + c.entertainment.social;
  }
}
