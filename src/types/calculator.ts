export type SalaryMode = 'monthly' | 'hourly';
export type TransportMode = 'transit' | 'car' | 'walk';
export type FoodMode = 'home' | 'buy';

export interface CalcState {
  salaryMode: SalaryMode;
  monthlyNet: number;
  officeDaysPerWeek: number;
  horizonYears: number;

  commuteMinutesOneWay: number;
  prepMinutesPerDay: number;
  valueLostTime: boolean;

  transportMode: TransportMode;
  transitMonthlyCost: number;
  carDistanceKmOneWay: number;
  carCostPerKm: number;
  hasPaidParking: boolean;
  parkingMonthlyCost: number;

  foodMode: FoodMode;
  lunchPrice: number;
  homeMealBaseCost: number;

  includeCoffee: boolean;
  coffeePerOfficeDay: number;
  includeClothes: boolean;
  clothesPerMonth: number;
  includeHealth: boolean;
  healthPerYear: number;
  deductHoUtilities: boolean;
  hoUtilitiesPerMonth: number;

  investSavings: boolean;
  annualReturnPct: number;
  applyBelkaTax: boolean;
}

export interface YearPoint {
  year: number;
  label: string;
  cashOnly: number;
  invested: number;
}

export interface BreakdownItem {
  name: string;
  amount: number;
  type: 'cash' | 'time';
}

export interface CalcResult {
  hourlyNet: number;
  officeHourlyRate: number;
  hourlyRateDropPct: number;

  officeDaysPerYear: number;
  officeDaysPerMonth: number;

  lostHoursPerMonth: number;
  lostHoursPerYear: number;
  lostFullDaysPerYear: number;
  freeWorkWeeksPerYear: number;

  transportMonthly: number;
  foodExtraMonthly: number;
  coffeeMonthly: number;
  clothesMonthly: number;
  healthMonthly: number;
  hoUtilitiesOffset: number;

  directCashLossPerMonth: number;
  directCashLossPerYear: number;
  directCashLossHorizon: number;

  timeValuePerMonth: number;
  timeValuePerYear: number;
  totalEconomicLossPerMonth: number;

  investedHorizonTotal: number;
  investedCompoundGain: number;

  yearlySeries: YearPoint[];
  monthlyBreakdown: BreakdownItem[];
}

export interface Preset {
  id: string;
  label: string;
  meta: string;
  values: Partial<CalcState>;
}