import React, { useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { CalculatorInputs } from './components/CalculatorInputs';
import { ResultsPanel } from './components/ResultsPanel';
import { ChartsSection } from './components/ChartsSection';
import { ShareReceiptModal } from './components/ShareReceiptModal';
import { UpcomingReports } from './components/UpcomingReports';
import { ContactSection } from './components/ContactSection';
import { CalcState } from './types/calculator';
import { DEFAULT_STATE, PRESETS, calculateRTO, formatPLN } from './utils/calculations';

export default function App() {
  const [state, setState] = useState<CalcState>(DEFAULT_STATE);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('');

  const result = useMemo(() => calculateRTO(state), [state]);

  const handlePatch = (patch: Partial<CalcState>) => {
    setActivePreset(null);
    setState((prev) => ({ ...prev, ...patch }));
  };

  const applyPreset = (presetId: string) => {
    const found = PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePreset(presetId);
    setState((prev) => ({ ...prev, ...found.values }));
  };

  return (
    <div className="min-h-screen bg-bg text-[#F2F2F2]">
      {/* Najlepsza inwestycja z najwyższym ROI */}
      <div className="w-full border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-2.5 px-4 py-2.5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
              ROI: +∞%
            </span>
            <span className="text-xs font-semibold tracking-tight text-white sm:text-sm">
              Najlepsza inwestycja z najwyższym ROI
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <a
              href="https://www.siepomaga.pl/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line bg-bg px-3 py-1 text-[#E5E5E5] transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
            >
              Siepomaga ↗
            </a>
            <a
              href="https://www.dkms.pl/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line bg-bg px-3 py-1 text-[#E5E5E5] transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
            >
              DKMS ↗
            </a>
          </div>
        </div>
      </div>

      <Navbar />

      <main className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Kompaktowy Hero — zero lania wody, od razu narzędzie */}
        <section className="border-b border-line py-8 sm:py-10">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              @czekol.adek // Makroekonomia i Makroskładniki
            </p>
            <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Ile realnie kosztuje Cię powrót do biura?
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3] sm:text-base">
              Twarde liczby zamiast opowieści o „kulturze organizacyjnej”. Wpisz swoją stawkę netto,
              czas dojazdu i nawyki — zobacz spadek realnej stawki godzinowej oraz kapitał utracony
              w horyzoncie lat.
            </p>
          </div>

          {/* Szybkie presety */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              Scenariusze:
            </span>
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`border px-3 py-1.5 text-left transition-colors ${
                  activePreset === preset.id
                    ? 'border-white bg-white text-black'
                    : 'border-line bg-surface text-[#E5E5E5] hover:border-[#555]'
                }`}
              >
                <span className="block text-xs font-semibold">{preset.label}</span>
                <span
                  className={`block font-mono text-[10px] ${
                    activePreset === preset.id ? 'text-black/70' : 'text-muted'
                  }`}
                >
                  {preset.meta}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Kalkulator: 2 kolumny na desktopie */}
        <section id="kalkulator" className="py-8 sm:py-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <CalculatorInputs state={state} onChange={handlePatch} />
              <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
                Metodologia: 46 tygodni roboczych w roku (po odjęciu urlopu i świąt) oraz 168 h
                pracy miesięcznie. Wyliczenia nie stanowią porady inwestycyjnej ani podatkowej.
              </p>
            </div>

            <div className="space-y-6 lg:sticky lg:top-20 lg:col-span-6">
              <ResultsPanel
                state={state}
                result={result}
                onOpenReceipt={() => setReceiptOpen(true)}
              />
              <ChartsSection state={state} result={result} />
            </div>
          </div>
        </section>

        <UpcomingReports onSuggestTopic={(topic) => setContactTopic(topic)} />
        <ContactSection preselectedTopic={contactTopic} />
      </main>

      {/* Kompaktowy pasek na mobile (przyklejony na dole ekranu) */}
      <div className="sticky bottom-0 z-30 flex items-center justify-between border-t border-line bg-bg/95 px-4 py-2.5 backdrop-blur-sm lg:hidden">
        <div>
          <span className="block font-mono text-[10px] uppercase text-muted">
            Strata gotówki / mies.
          </span>
          <span className="num text-sm font-bold text-loss">
            {formatPLN(result.directCashLossPerMonth)} ({result.hourlyRateDropPct.toFixed(1)}%/h)
          </span>
        </div>
        <button
          type="button"
          onClick={() => setReceiptOpen(true)}
          className="bg-white px-3.5 py-2 font-mono text-[11px] font-bold uppercase text-black"
        >
          Karta 9:16
        </button>
      </div>

      {/* Stopka */}
      <footer className="border-t border-line py-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-3 px-4 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:px-6">
          <span>© {new Date().getFullYear()} czekoladek.pl • Makroekonomia i Makroskładniki</span>
          <div className="flex items-center gap-4">
            <a href="mailto:kontakt@czekoladek.pl" className="hover:text-white">
              kontakt@czekoladek.pl
            </a>
            <a
              href="https://instagram.com/czekol.adek"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
            <a
              href="https://tiktok.com/@czekol.adek"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              TikTok
            </a>
          </div>
        </div>
      </footer>

      <ShareReceiptModal
        open={receiptOpen}
        onClose={() => setReceiptOpen(false)}
        state={state}
        result={result}
      />
    </div>
  );
}