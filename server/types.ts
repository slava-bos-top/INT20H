interface TaxRate {
  state: number;     
  county: number;    
  city: number;      
  special: number;   
  combined: number;
}

const NY_TAX_RATES: Record<string, TaxRate> = {
  "New York City": { state: 0.04, county: 0.045, city: 0, special: 0.00375, combined: 0.08875 },
  "Kings": { state: 0.04, county: 0.045, city: 0, special: 0.00375, combined: 0.08875 },
  "Queens": { state: 0.04, county: 0.045, city: 0, special: 0.00375, combined: 0.08875 },
  "Bronx": { state: 0.04, county: 0.045, city: 0, special: 0.00375, combined: 0.08875 },
  "Richmond": { state: 0.04, county: 0.045, city: 0, special: 0.00375, combined: 0.08875 },
  "New York": { state: 0.04, county: 0.045, city: 0, special: 0.00375, combined: 0.08875 },
  "Albany": { state: 0.04, county: 0.04, city: 0, special: 0, combined: 0.08 },
  "Erie": { state: 0.04, county: 0.0475, city: 0, special: 0, combined: 0.0875 },
  "Suffolk": { state: 0.04, county: 0.0425, city: 0, special: 0.00375, combined: 0.08625 },
  "Nassau": { state: 0.04, county: 0.0425, city: 0, special: 0.00375, combined: 0.08625 },
  "Westchester": { state: 0.04, county: 0.04375, city: 0, special: 0, combined: 0.08375 },
  "Monroe": { state: 0.04, county: 0.04, city: 0, special: 0, combined: 0.08 },
  "Onondaga": { state: 0.04, county: 0.04, city: 0, special: 0, combined: 0.08 }
};


export function calculateOrderTax(countyName: string, subtotal: number) {
  const rates = NY_TAX_RATES[countyName] || NY_TAX_RATES["New York City"];
  const taxAmount = subtotal * rates.combined;

  return {
    composite_tax_rate: rates.combined, 
    tax_amount: taxAmount, 
    total_amount: subtotal + taxAmount, 
    breakdown: {
      state_rate: rates.state,
      county_rate: rates.county,
      city_rate: rates.city,
      special_rates: rates.special
    }
  };
}