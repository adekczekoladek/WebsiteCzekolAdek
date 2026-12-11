import { CalcResult, CalcState, Preset } from '../types/calculator';

export const WORK_WEEKS_PER_YEAR = 46; // 52 tyg. minus urlop i święta (~230 dni roboczych)
export const HOURS_PER_MONTH = 168;

export const DEFAULT_STATE: CalcState = {
  salaryMode: 'monthly',
  monthlyNet: 8500,
  officeDaysPerWeek: 5,
  horizonYears: 5,

  commuteMinutesOneWay: 40,
  prepMinutesPerDay: 25,
  valueLostTime: true,

  transportMode: 'transit',
  transitMonthlyCost: 110,
  carDistanceKmOneWay: 14,
  carCostPerKm: 1.0,
  hasPaidParking: false,
  parkingMonthlyCost: 350,

  foodMode: 'buy',
  lunchPrice: 38,
  homeMealBaseCost: 15,

  includeCoffee: true,
  coffeePerOfficeDay: 15,
  includeClothes: false,
  clothesPerMonth: 150,
  includeHealth: false,
  healthPerYear: 400,
  deductHoUtilities: true,
  hoUtilitiesPerMonth: 80,

  investSavings: true,
  annualReturnPct: 7,
  applyBelkaTax: true,
};

export const PRESETS: Preset[] = [
  {
    id: 'korpo-waw',
    label: 'Korpo Warszawa',
    meta: '5 dni • 45 min • 10 500 zł',
    values: {
      monthlyNet: 10500,
      officeDaysPerWeek: 5,
      commuteMinutesOneWay: 45,
      prepMinutesPerDay: 25,
      transportMode: 'transit',
      transitMonthlyCost: 110,
      foodMode: 'buy',
      lunchPrice: 42,
      includeCoffee: true,
      coffeePerOfficeDay: 18,
      includeClothes: true,
      clothesPerMonth: 150,
    },
  },
  {
    id: 'hybryda',
    label: 'Hybryda 3/2 (auto)',
    meta: '3 dni • 25 min • 8 000 zł',
    values: {
      monthlyNet: 8000,
      officeDaysPerWeek: 3,
      commuteMinutesOneWay: 25,
      prepMinutesPerDay: 20,
      transportMode: 'car',
      carDistanceKmOneWay: 15,
      carCostPerKm: 1.0,
      hasPaidParking: false,
      foodMode: 'home',
      includeCoffee: true,
      coffeePerOfficeDay: 12,
      includeClothes: false,
    },
  },
  {
    id: 'junior',
    label: 'Junior na etacie',
    meta: '5 dni • 35 min • 5 200 zł',
    values: {
      monthlyNet: 5200,
      officeDaysPerWeek: 5,
      commuteMinutesOneWay: 35,
      prepMinutesPerDay: 20,
      transportMode: 'transit',
      transitMonthlyCost: 110,
      foodMode: 'home',
      includeCoffee: true,
      coffeePerOfficeDay: 10,
      includeClothes: false,
    },
  },
];

export function calculateRTO(state: CalcState): CalcResult {
  const hourlyNet = state.monthlyNet / HOURS_PER_MONTH;

  const officeDaysPerYear = state.officeDaysPerWeek * WORK_WEEKS_PER_YEAR;
  const officeDaysPerMonth = officeDaysPerYear / 12;

  const lostMinutesPerOfficeDay = state.commuteMinutesOneWay * 2 + state.prepMinutesPerDay;
  const lostHoursPerYear = (officeDaysPerYear * lostMinutesPerOfficeDay) / 60;
  const lostHoursPerMonth = lostHoursPerYear / 12;
  const lostFullDaysPerYear = lostHoursPerYear / 24;
  const freeWorkWeeksPerYear = lostHoursPerYear / 40;

  let transportMonthly = 0;
  if (state.transportMode === 'transit') {
    transportMonthly = state.transitMonthlyCost;
  } else if (state.transportMode === 'car') {
    const kmPerMonth = officeDaysPerMonth * (state.carDistanceKmOneWay * 2);
    transportMonthly =
      kmPerMonth * state.carCostPerKm + (state.hasPaidParking ? state.parkingMonthlyCost : 0);
  }

  const foodExtraMonthly =
    state.foodMode === 'buy'
      ? Math.max(0, state.lunchPrice - state.homeMealBaseCost) * officeDaysPerMonth
      : 0;

  const coffeeMonthly = state.includeCoffee ? state.coffeePerOfficeDay * officeDaysPerMonth : 0;
  const clothesMonthly = state.includeClothes ? state.clothesPerMonth : 0;
  const healthMonthly = state.includeHealth ? state.healthPerYear / 12 : 0;
  const hoUtilitiesOffset = state.deductHoUtilities ? state.hoUtilitiesPerMonth : 0;

  const directCashLossPerMonth =
    transportMonthly +
    foodExtraMonthly +
    coffeeMonthly +
    clothesMonthly +
    healthMonthly -
    hoUtilitiesOffset;

  const directCashLossPerYear = directCashLossPerMonth * 12;
  const directCashLossHorizon = directCashLossPerYear * state.horizonYears;

  const timeValuePerMonth = state.valueLostTime ? lostHoursPerMonth * hourlyNet : 0;
  const timeValuePerYear = timeValuePerMonth * 12;
  const totalEconomicLossPerMonth = directCashLossPerMonth + timeValuePerMonth;

  const officeHourlyRate =
    (state.monthlyNet - directCashLossPerMonth) / (HOURS_PER_MONTH + lostHoursPerMonth);

  const hourlyRateDropPct =
    hourlyNet > 0 ? ((officeHourlyRate - hourlyNet) / hourlyNet) * 100 : 0;

  // Procent składany (miesięczna kapitalizacja na dodatniej nadwyżce gotówkowej)
  const monthlyRate = state.annualReturnPct / 100 / 12;
  const pmt = Math.max(0, directCashLossPerMonth);

  const yearlySeries = [];
  for (let year = 1; year <= state.horizonYears; year++) {
    const months = year * 12;
    const contributed = pmt * months;
    const grossFutureValue =
      state.investSavings && monthlyRate > 0
        ? pmt * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
        : contributed;

    const grossProfit = Math.max(0, grossFutureValue - contributed);
    const netFutureValue = state.applyBelkaTax
      ? contributed + grossProfit * 0.81
      : grossFutureValue;

    yearlySeries.push({
      year,
      label: `${year} ${year === 1 ? 'rok' : year < 5 ? 'lata' : 'lat'}`,
      cashOnly: Math.round(directCashLossPerMonth * months),
      invested: Math.round(netFutureValue),
    });
  }

  const lastPoint = yearlySeries[yearlySeries.length - 1];
  const investedHorizonTotal = lastPoint ? lastPoint.invested : 0;
  const investedCompoundGain = Math.max(0, investedHorizonTotal - Math.max(0, directCashLossHorizon));

  const monthlyBreakdown = [
    { name: 'Dojazdy', amount: Math.round(transportMonthly), type: 'cash' as const },
    {
      name: 'Jedzenie i kawa',
      amount: Math.round(foodExtraMonthly + coffeeMonthly),
      type: 'cash' as const,
    },
    {
      name: 'Ubrania / inne',
      amount: Math.round(clothesMonthly + healthMonthly),
      type: 'cash' as const,
    },
    ...(state.valueLostTime
      ? [{ name: 'Wartość czasu', amount: Math.round(timeValuePerMonth), type: 'time' as const }]
      : []),
  ].filter((item) => item.amount > 0);

  return {
    hourlyNet,
    officeHourlyRate,
    hourlyRateDropPct,
    officeDaysPerYear,
    officeDaysPerMonth,
    lostHoursPerMonth,
    lostHoursPerYear,
    lostFullDaysPerYear,
    freeWorkWeeksPerYear,
    transportMonthly,
    foodExtraMonthly,
    coffeeMonthly,
    clothesMonthly,
    healthMonthly,
    hoUtilitiesOffset,
    directCashLossPerMonth,
    directCashLossPerYear,
    directCashLossHorizon,
    timeValuePerMonth,
    timeValuePerYear,
    totalEconomicLossPerMonth,
    investedHorizonTotal,
    investedCompoundGain,
    yearlySeries,
    monthlyBreakdown,
  };
}

export function formatPLN(value: number, decimals = 0): string {
  return new Intl.NumberFormat('pl-PL', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value) + ' zł';
}

export function formatNum(value: number, decimals = 1): string {
  return new Intl.NumberFormat('pl-PL', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}