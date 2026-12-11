import React, { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { CalcResult, CalcState } from '../types/calculator';
import { formatNum, formatPLN } from '../utils/calculations';

interface Props {
  open: boolean;
  onClose: () => void;
  state: CalcState;
  result: CalcResult;
}

export const ShareReceiptModal: React.FC<Props> = ({ open, onClose, state, result }) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const summaryText = [
    `RAPORT RTO // czekoladek.pl`,
    `Tryb: ${state.officeDaysPerWeek} dni/tyg. w biurze, dojazd ${state.commuteMinutesOneWay} min w jedną stronę`,
    `Realna stawka: ${formatNum(result.hourlyNet, 2)} zł/h -> ${formatNum(
      Math.max(0, result.officeHourlyRate),
      2
    )} zł/h (${result.hourlyRateDropPct.toFixed(1)}%)`,
    `Czysta gotówka: -${formatPLN(result.directCashLossPerYear)} / rok`,
    `Stracony czas: ${Math.round(result.lostHoursPerYear)} h/rok (${formatNum(
      result.freeWorkWeeksPerYear,
      1
    )} darmowych tyg. pracy)`,
    `Utracony kapitał po ${state.horizonYears} latach (ETF ${state.annualReturnPct}%): ${formatPLN(
      result.investedHorizonTotal
    )}`,
    `Policz swoje na: https://czekoladek.pl`,
  ].join('\n');

  const handleCopy = async () => {
    await navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[380px] border border-[#333] bg-[#0B0B0B]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pasek modala */}
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Zrób screena na Story (9:16)
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-muted transition-colors hover:text-white"
            aria-label="Zamknij"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Właściwa karta „Paragon z Biura” */}
        <div className="p-6 font-mono">
          <div className="border-b border-dashed border-[#333] pb-4">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-muted">
              <span>DEPARTAMENT ANALIZ</span>
              <span>AUDIT #RTO</span>
            </div>
            <h3 className="mt-2 font-sans text-xl font-bold tracking-tight text-white">
              Ile kosztuje mnie biuro?
            </h3>
            <p className="mt-1 text-[11px] text-muted">
              {state.officeDaysPerWeek} dni/tyg. • dojazd {state.commuteMinutesOneWay * 2} min/dz •{' '}
              horyzont {state.horizonYears} lat
            </p>
          </div>

          <div className="space-y-4 border-b border-dashed border-[#333] py-5">
            <div>
              <span className="block text-[10px] uppercase tracking-[0.14em] text-muted">
                Spadek realnej stawki / h
              </span>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-3xl font-bold text-loss">
                  {result.hourlyRateDropPct.toFixed(1)}%
                </span>
                <span className="text-xs text-[#D4D4D4]">
                  {formatNum(result.hourlyNet, 0)} → {formatNum(Math.max(0, result.officeHourlyRate), 0)}{' '}
                  zł/h
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="border border-line bg-surface p-3">
                <span className="block text-[10px] uppercase text-muted">Gotówka / rok</span>
                <span className="mt-1 block text-base font-bold text-white">
                  -{formatPLN(result.directCashLossPerYear)}
                </span>
              </div>
              <div className="border border-line bg-surface p-3">
                <span className="block text-[10px] uppercase text-muted">Czas / rok</span>
                <span className="mt-1 block text-base font-bold text-white">
                  {Math.round(result.lostHoursPerYear)} h
                </span>
                <span className="block text-[10px] text-muted">
                  ({formatNum(result.freeWorkWeeksPerYear, 1)} tyg. pracy)
                </span>
              </div>
            </div>

            <div className="border border-gain/30 bg-gain/5 p-3.5">
              <span className="block text-[10px] uppercase tracking-[0.12em] text-muted">
                Utracony kapitał po {state.horizonYears} latach (ETF {state.annualReturnPct}%)
              </span>
              <span className="mt-1 block text-2xl font-bold text-gain">
                {formatPLN(result.investedHorizonTotal)}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[11px]">
            <span className="font-bold text-white">czekoladek.pl</span>
            <span className="text-muted">@czekol.adek</span>
          </div>
        </div>

        {/* Przycisk kopiowania */}
        <div className="border-t border-line bg-surface p-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-2 border border-line bg-bg py-2.5 font-mono text-xs text-white transition-colors hover:border-[#555]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-gain" />
                Skopiowano podsumowanie
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Kopiuj wynik jako tekst
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};