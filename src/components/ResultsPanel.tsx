import React from 'react';
import { Receipt, Share2 } from 'lucide-react';
import { CalcResult, CalcState } from '../types/calculator';
import { formatNum, formatPLN } from '../utils/calculations';

interface Props {
  state: CalcState;
  result: CalcResult;
  onOpenReceipt: () => void;
}

export const ResultsPanel: React.FC<Props> = ({ state, result, onOpenReceipt }) => {
  const isCashLoss = result.directCashLossPerMonth >= 0;

  return (
    <div className="border border-line bg-surface">
      {/* Górny pasek statusu */}
      <div className="flex items-center justify-between border-b border-line bg-bg px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Bilans RTO vs Home Office
        </span>
        <span className="font-mono text-[11px] text-loss">
          {result.hourlyRateDropPct.toFixed(1)}% STAWKA/H
        </span>
      </div>

      {/* Główny KPI: Realna stawka godzinowa */}
      <div className="border-b border-line p-5 sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Twoja realna stawka godzinowa netto
        </p>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="num text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {formatNum(Math.max(0, result.officeHourlyRate), 2)} zł/h
            </span>
            <span className="num text-sm text-muted line-through">
              {formatNum(result.hourlyNet, 2)} zł/h
            </span>
          </div>
          <span className="num border border-loss/40 bg-loss/10 px-2.5 py-1 text-xs font-semibold text-loss">
            {result.hourlyRateDropPct.toFixed(1)}%
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#A3A3A3]">
          Uwzględniając koszty bezpośrednie i nieopłacony czas dojazdów ({formatNum(result.lostHoursPerMonth, 1)} h/mies.),
          praca stacjonarna obniża Twoje realne wynagrodzenie za godzinę poświęconego życia o{' '}
          <strong className="num text-white">
            {formatNum(Math.abs(result.hourlyNet - result.officeHourlyRate), 2)} zł/h
          </strong>
          .
        </p>
      </div>

      {/* Siatka 2x2 KPI */}
      <div className="grid grid-cols-1 divide-y divide-line border-b border-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {/* Czysta gotówka */}
        <div className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Czysta gotówka (bez czasu)
          </p>
          <p className={`num mt-2 text-2xl font-bold ${isCashLoss ? 'text-loss' : 'text-gain'}`}>
            {isCashLoss ? '-' : '+'}
            {formatPLN(Math.abs(result.directCashLossPerMonth))}
            <span className="text-xs font-normal text-muted"> / mies.</span>
          </p>
          <div className="mt-3 space-y-1 font-mono text-xs text-muted">
            <div className="flex justify-between">
              <span>Rocznie (46 tyg.)</span>
              <span className="text-[#E5E5E5]">{formatPLN(result.directCashLossPerYear)}</span>
            </div>
            <div className="flex justify-between">
              <span>Za {state.horizonYears} lat</span>
              <span className="text-[#E5E5E5]">{formatPLN(result.directCashLossHorizon)}</span>
            </div>
          </div>
        </div>

        {/* Stracony czas */}
        <div className="p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Czas oddany logistyce
          </p>
          <p className="num mt-2 text-2xl font-bold text-white">
            {Math.round(result.lostHoursPerYear)} h
            <span className="text-xs font-normal text-muted"> / rok</span>
          </p>
          <div className="mt-3 space-y-1 font-mono text-xs text-muted">
            <div className="flex justify-between">
              <span>Pełnych dób (24h)</span>
              <span className="text-[#E5E5E5]">{formatNum(result.lostFullDaysPerYear, 1)} dób</span>
            </div>
            <div className="flex justify-between">
              <span>Darmowe tyg. pracy (40h)</span>
              <span className="text-loss">{formatNum(result.freeWorkWeeksPerYear, 1)} tyg.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Utracony kapitał z ETF */}
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Utracony majątek po {state.horizonYears}{' '}
            {state.horizonYears === 1 ? 'roku' : state.horizonYears < 5 ? 'latach' : 'latach'} (ETF{' '}
            {state.annualReturnPct}%{state.applyBelkaTax ? ', po Belce' : ', IKE'})
          </p>
        </div>

        <p className="num mt-2 text-3xl font-bold text-gain">
          {formatPLN(result.investedHorizonTotal)}
        </p>

        {state.investSavings && result.investedCompoundGain > 0 && (
          <p className="mt-2 font-mono text-xs text-muted">
            Z tego czysty zysk z procentu składanego:{' '}
            <span className="text-gain">+{formatPLN(result.investedCompoundGain)}</span>
          </p>
        )}

        {state.valueLostTime && (
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-xs">
            <span className="text-muted">Łączny koszt ekonomiczny (gotówka + czas):</span>
            <span className="font-semibold text-white">
              {formatPLN(result.totalEconomicLossPerMonth)} / mies.
            </span>
          </div>
        )}
      </div>

      {/* CTA: Paragon na Story */}
      <div className="p-4 sm:p-5">
        <button
          type="button"
          onClick={onOpenReceipt}
          className="flex w-full items-center justify-center gap-2.5 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-black transition-colors hover:bg-[#E5E5E5]"
        >
          <Receipt className="h-4 w-4" />
          Wygeneruj raport 9:16 na Story
          <Share2 className="h-3.5 w-3.5 opacity-60" />
        </button>
      </div>
    </div>
  );
};