import React from 'react';
import { CalcState, FoodMode, TransportMode } from '../types/calculator';
import { HOURS_PER_MONTH, formatPLN } from '../utils/calculations';

interface Props {
  state: CalcState;
  onChange: (patch: Partial<CalcState>) => void;
}

const SectionHeader: React.FC<{ index: string; title: string; subtitle?: string }> = ({
  index,
  title,
  subtitle,
}) => (
  <div className="mb-5 flex items-baseline justify-between border-b border-line pb-3">
    <div className="flex items-baseline gap-2.5">
      <span className="font-mono text-[11px] text-muted">{index}</span>
      <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-white">{title}</h2>
    </div>
    {subtitle && <span className="font-mono text-[11px] text-muted">{subtitle}</span>}
  </div>
);

interface SliderRowProps {
  label: string;
  valueDisplay: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  hint?: string;
  onChange: (val: number) => void;
}

const SliderRow: React.FC<SliderRowProps> = ({
  label,
  valueDisplay,
  min,
  max,
  step = 1,
  value,
  hint,
  onChange,
}) => (
  <div className="space-y-2.5">
    <div className="flex items-baseline justify-between gap-4">
      <label className="text-[13px] text-[#D4D4D4]">{label}</label>
      <span className="num text-sm font-semibold text-white">{valueDisplay}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="terminal-slider"
    />
    {hint && <p className="text-[11px] leading-relaxed text-muted">{hint}</p>}
  </div>
);

interface CheckRowProps {
  checked: boolean;
  onToggle: (checked: boolean) => void;
  label: string;
  sublabel?: string;
  numericValue?: number;
  unit?: string;
  onNumericChange?: (val: number) => void;
}

const CheckRow: React.FC<CheckRowProps> = ({
  checked,
  onToggle,
  label,
  sublabel,
  numericValue,
  unit,
  onNumericChange,
}) => (
  <div className="flex items-start justify-between gap-3 border-t border-line/70 py-3 first:border-t-0 first:pt-0 last:pb-0">
    <label className="flex cursor-pointer items-start gap-3 select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onToggle(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-white"
      />
      <span>
        <span className="block text-[13px] text-[#E5E5E5]">{label}</span>
        {sublabel && <span className="block text-[11px] text-muted">{sublabel}</span>}
      </span>
    </label>

    {checked && numericValue !== undefined && onNumericChange && (
      <div className="flex shrink-0 items-center border border-line bg-bg px-2 py-1">
        <input
          type="number"
          min={0}
          value={numericValue}
          onChange={(e) => onNumericChange(Math.max(0, Number(e.target.value)))}
          className="num w-14 bg-transparent text-right text-xs font-medium text-white outline-none"
        />
        {unit && <span className="ml-1 font-mono text-[10px] text-muted">{unit}</span>}
      </div>
    )}
  </div>
);

export const CalculatorInputs: React.FC<Props> = ({ state, onChange }) => {
  const hourlyVal = Math.round((state.monthlyNet / HOURS_PER_MONTH) * 10) / 10;

  return (
    <div className="divide-y divide-line border border-line bg-surface">
      {/* 01 ZAROBKI */}
      <section className="p-5 sm:p-6">
        <SectionHeader index="01" title="Zarobki i tryb" subtitle="168h / mies." />

        <div className="space-y-6">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-[13px] text-[#D4D4D4]">Twoja stawka netto</span>
              <div className="inline-flex border border-line bg-bg p-0.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => onChange({ salaryMode: 'monthly' })}
                  className={`px-2.5 py-1 transition-colors ${
                    state.salaryMode === 'monthly'
                      ? 'bg-white font-semibold text-black'
                      : 'text-muted hover:text-white'
                  }`}
                >
                  PLN / mies.
                </button>
                <button
                  type="button"
                  onClick={() => onChange({ salaryMode: 'hourly' })}
                  className={`px-2.5 py-1 transition-colors ${
                    state.salaryMode === 'hourly'
                      ? 'bg-white font-semibold text-black'
                      : 'text-muted hover:text-white'
                  }`}
                >
                  PLN / h
                </button>
              </div>
            </div>

            {state.salaryMode === 'monthly' ? (
              <div className="space-y-3">
                <div className="flex items-center border border-line bg-bg px-3 py-2.5 focus-within:border-[#555]">
                  <input
                    type="number"
                    min={1000}
                    max={100000}
                    step={100}
                    value={state.monthlyNet}
                    onChange={(e) => onChange({ monthlyNet: Math.max(0, Number(e.target.value)) })}
                    className="num w-full bg-transparent text-lg font-semibold text-white outline-none"
                  />
                  <span className="font-mono text-xs text-muted">PLN netto/mies.</span>
                </div>
                <input
                  type="range"
                  min={3500}
                  max={35000}
                  step={250}
                  value={Math.min(35000, state.monthlyNet)}
                  onChange={(e) => onChange({ monthlyNet: Number(e.target.value) })}
                  className="terminal-slider"
                />
                <div className="flex justify-between font-mono text-[11px] text-muted">
                  <span>Przelicznik: {hourlyVal.toFixed(2)} zł/h netto</span>
                  <span>B2B? Wpisz to, co zostaje na rękę</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center border border-line bg-bg px-3 py-2.5 focus-within:border-[#555]">
                  <input
                    type="number"
                    min={10}
                    max={1000}
                    step={1}
                    value={hourlyVal}
                    onChange={(e) =>
                      onChange({
                        monthlyNet: Math.round(Math.max(0, Number(e.target.value)) * HOURS_PER_MONTH),
                      })
                    }
                    className="num w-full bg-transparent text-lg font-semibold text-white outline-none"
                  />
                  <span className="font-mono text-xs text-muted">PLN netto/h</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={220}
                  step={1}
                  value={Math.min(220, Math.round(hourlyVal))}
                  onChange={(e) =>
                    onChange({ monthlyNet: Math.round(Number(e.target.value) * HOURS_PER_MONTH) })
                  }
                  className="terminal-slider"
                />
                <p className="font-mono text-[11px] text-muted">
                  Miesięcznie (168h): {formatPLN(state.monthlyNet)}
                </p>
              </div>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <div className="mb-2.5 flex items-baseline justify-between">
                <span className="text-[13px] text-[#D4D4D4]">Dni w biurze / tydz.</span>
                <span className="num text-sm font-semibold text-white">
                  {state.officeDaysPerWeek} {state.officeDaysPerWeek === 1 ? 'dzień' : 'dni'}
                </span>
              </div>
              <div className="grid grid-cols-5 border border-line bg-bg">
                {[1, 2, 3, 4, 5].map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => onChange({ officeDaysPerWeek: day })}
                    className={`num py-2 text-xs font-semibold transition-colors border-r border-line last:border-r-0 ${
                      state.officeDaysPerWeek === day
                        ? 'bg-white text-black'
                        : 'text-muted hover:bg-surface2 hover:text-white'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <SliderRow
              label="Horyzont analizy"
              valueDisplay={`${state.horizonYears} ${
                state.horizonYears === 1 ? 'rok' : state.horizonYears < 5 ? 'lata' : 'lat'
              }`}
              min={1}
              max={20}
              value={state.horizonYears}
              onChange={(v) => onChange({ horizonYears: v })}
            />
          </div>
        </div>
      </section>

      {/* 02 CZAS */}
      <section className="p-5 sm:p-6">
        <SectionHeader index="02" title="Czas (ukryty podatek)" subtitle="46 tyg. / rok" />

        <div className="space-y-6">
          <SliderRow
            label="Dojazd w JEDNĄ stronę"
            valueDisplay={`${state.commuteMinutesOneWay} min (×2 = ${
              state.commuteMinutesOneWay * 2
            } min)`}
            min={0}
            max={120}
            step={5}
            value={state.commuteMinutesOneWay}
            hint="Od wyjścia z mieszkania do wejścia do biura (łącznie z dojściem na przystanek / szukaniem miejsca)."
            onChange={(v) => onChange({ commuteMinutesOneWay: v })}
          />

          <SliderRow
            label="Dodatkowe szykowanie i pakowanie"
            valueDisplay={`${state.prepMinutesPerDay} min / dzień`}
            min={0}
            max={60}
            step={5}
            value={state.prepMinutesPerDay}
            hint="Prasowanie, pakowanie pudełek, ubranie wyjściowe — wszystko, czego nie robisz na Home Office."
            onChange={(v) => onChange({ prepMinutesPerDay: v })}
          />

          <CheckRow
            checked={state.valueLostTime}
            onToggle={(v) => onChange({ valueLostTime: v })}
            label="Wyceniaj stracony czas wg mojej stawki godzinowej netto"
            sublabel="Koszt alternatywny — pokazuje, ile warte są godziny oddane na dojazdy."
          />
        </div>
      </section>

      {/* 03 TRANSPORT */}
      <section className="p-5 sm:p-6">
        <SectionHeader index="03" title="Logistyka i dojazd" />

        <div className="space-y-5">
          <div className="grid grid-cols-3 border border-line bg-bg font-mono text-xs">
            {(
              [
                ['transit', 'Komunikacja'],
                ['car', 'Samochód'],
                ['walk', 'Pieszo / Rower'],
              ] as [TransportMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => onChange({ transportMode: mode })}
                className={`border-r border-line py-2.5 text-center transition-colors last:border-r-0 ${
                  state.transportMode === mode
                    ? 'bg-white font-semibold text-black'
                    : 'text-muted hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {state.transportMode === 'transit' && (
            <SliderRow
              label="Bilet miesięczny / karta miejska"
              valueDisplay={formatPLN(state.transitMonthlyCost)}
              min={0}
              max={450}
              step={10}
              value={state.transitMonthlyCost}
              hint="Warszawa 1 strefa: 110 zł/mies. (98 zł z Kartą Warszawiaka). Kolej podmiejska: zwykle 200–350 zł."
              onChange={(v) => onChange({ transitMonthlyCost: v })}
            />
          )}

          {state.transportMode === 'car' && (
            <div className="space-y-5">
              <SliderRow
                label="Dystans w jedną stronę"
                valueDisplay={`${state.carDistanceKmOneWay} km (×2 = ${
                  state.carDistanceKmOneWay * 2
                } km/dzień)`}
                min={1}
                max={80}
                value={state.carDistanceKmOneWay}
                onChange={(v) => onChange({ carDistanceKmOneWay: v })}
              />
              <SliderRow
                label="Realny koszt 1 km (paliwo + serwis + spadek wartości)"
                valueDisplay={`${state.carCostPerKm.toFixed(2)} zł / km`}
                min={0.4}
                max={2.5}
                step={0.05}
                value={state.carCostPerKm}
                hint="Samo paliwo to ok. 0,45–0,60 zł/km. Z oponami, olejem, klockami i amortyzacją realnie 0,90–1,30 zł/km."
                onChange={(v) => onChange({ carCostPerKm: v })}
              />
              <CheckRow
                checked={state.hasPaidParking}
                onToggle={(v) => onChange({ hasPaidParking: v })}
                label="Płatny parking pod biurem / abonament"
                numericValue={state.parkingMonthlyCost}
                unit="zł/m"
                onNumericChange={(v) => onChange({ parkingMonthlyCost: v })}
              />
            </div>
          )}

          {state.transportMode === 'walk' && (
            <p className="border-l-2 border-line pl-3 text-xs text-muted">
              Koszt finansowy: <span className="num text-white">0 zł</span>. Kalkulator doliczy
              jedynie czas spędzony w drodze.
            </p>
          )}
        </div>
      </section>

      {/* 04 POSIŁKI I DROBIAZGI */}
      <section className="p-5 sm:p-6">
        <SectionHeader index="04" title="Posiłki i koszty biurowe" subtitle="Uczciwy bilans" />

        <div className="space-y-5">
          <div className="grid grid-cols-2 border border-line bg-bg font-mono text-xs">
            {(
              [
                ['home', 'Pudełka z domu (0 zł ekstra)'],
                ['buy', 'Lunch na mieście / kantyna'],
              ] as [FoodMode, string][]
            ).map(([mode, label]) => (
              <button
                key={mode}
                type="button"
                onClick={() => onChange({ foodMode: mode })}
                className={`border-r border-line px-2 py-2.5 text-center transition-colors last:border-r-0 ${
                  state.foodMode === mode
                    ? 'bg-white font-semibold text-black'
                    : 'text-muted hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {state.foodMode === 'buy' && (
            <div className="space-y-4 border border-line bg-bg p-4">
              <SliderRow
                label="Cena lunchu w biurze / na mieście"
                valueDisplay={formatPLN(state.lunchPrice)}
                min={20}
                max={80}
                step={1}
                value={state.lunchPrice}
                onChange={(v) => onChange({ lunchPrice: v })}
              />
              <SliderRow
                label="Bazowy koszt takiego posiłku w domu (odejmujemy)"
                valueDisplay={formatPLN(state.homeMealBaseCost)}
                min={5}
                max={35}
                step={1}
                value={state.homeMealBaseCost}
                hint={`Realna nadwyżka do obliczeń: +${Math.max(
                  0,
                  state.lunchPrice - state.homeMealBaseCost
                )} zł za każdy dzień w biurze (w domu też musisz jeść).`}
                onChange={(v) => onChange({ homeMealBaseCost: v })}
              />
            </div>
          )}

          <div className="pt-1">
            <CheckRow
              checked={state.includeCoffee}
              onToggle={(v) => onChange({ includeCoffee: v })}
              label="Kawa na mieście, Żabka, przekąski, zrzutki"
              sublabel="Kwota liczona za każdy dzień obecności w biurze"
              numericValue={state.coffeePerOfficeDay}
              unit="zł/dz"
              onNumericChange={(v) => onChange({ coffeePerOfficeDay: v })}
            />
            <CheckRow
              checked={state.includeClothes}
              onToggle={(v) => onChange({ includeClothes: v })}
              label="Ubrania biurowe, buty, pralnia"
              sublabel="Średni koszt miesięczny (koszule, obuwie, czyszczenie)"
              numericValue={state.clothesPerMonth}
              unit="zł/m"
              onNumericChange={(v) => onChange({ clothesPerMonth: v })}
            />
            <CheckRow
              checked={state.includeHealth}
              onToggle={(v) => onChange({ includeHealth: v })}
              label="Infekcje z biura / leki / rozwalona regeneracja"
              sublabel="Roczny szacunek dodatkowych wydatków aptecznych"
              numericValue={state.healthPerYear}
              unit="zł/r"
              onNumericChange={(v) => onChange({ healthPerYear: v })}
            />
            <CheckRow
              checked={state.deductHoUtilities}
              onToggle={(v) => onChange({ deductHoUtilities: v })}
              label="Odejmij wyższe rachunki na Home Office (prąd / woda)"
              sublabel="Uczciwa korekta — obniża wyliczoną stratę biurową"
              numericValue={state.hoUtilitiesPerMonth}
              unit="zł/m"
              onNumericChange={(v) => onChange({ hoUtilitiesPerMonth: v })}
            />
          </div>
        </div>
      </section>

      {/* 05 INWESTOWANIE */}
      <section className="p-5 sm:p-6">
        <SectionHeader index="05" title="Makroekonomia (ETF)" subtitle="Procent składany" />

        <div className="space-y-4">
          <CheckRow
            checked={state.investSavings}
            onToggle={(v) => onChange({ investSavings: v })}
            label="Co gdybym zaoszczędzoną gotówkę co miesiąc inwestował?"
            sublabel="Symulacja regularnych wpłat np. na szeroki rynek (MSCI ACWI / S&P 500)"
          />

          {state.investSavings && (
            <div className="space-y-4 pt-2">
              <SliderRow
                label="Oczekiwana średnioroczna stopa zwrotu"
                valueDisplay={`${state.annualReturnPct}% / rok`}
                min={3}
                max={12}
                step={0.5}
                value={state.annualReturnPct}
                onChange={(v) => onChange({ annualReturnPct: v })}
              />
              <CheckRow
                checked={state.applyBelkaTax}
                onToggle={(v) => onChange({ applyBelkaTax: v })}
                label="Uwzględnij podatek Belki (19% od zysku)"
                sublabel="Odznacz, jeśli inwestujesz przez IKE / IKZE"
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
};