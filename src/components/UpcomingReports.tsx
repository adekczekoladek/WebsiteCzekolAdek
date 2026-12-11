import React from 'react';
import { ArrowDownRight } from 'lucide-react';

interface Props {
  onSuggestTopic: (topic: string) => void;
}

const ITEMS = [
  {
    code: 'RPT-02',
    title: 'Zakup mieszkania na kredyt vs Wynajem + ETF',
    desc: 'Prawdziwy koszt odsetek, wkładu własnego, remontów i kosztu alternatywnego w horyzoncie 15–30 lat.',
  },
  {
    code: 'RPT-03',
    title: 'B2B vs UoP — realna stawka na rękę',
    desc: 'Po uwzględnieniu urlopu, chorobowego, ZUS-u, księgowości i podatków. Bez lukrowania faktury netto.',
  },
  {
    code: 'RPT-04',
    title: 'Makroskładniki: Koszt 100g białka',
    desc: 'Twarde porównanie PLN / 100g białka: gotowanie samemu, katering pudełkowy, WPC i jedzenie na mieście.',
  },
];

export const UpcomingReports: React.FC<Props> = ({ onSuggestTopic }) => {
  return (
    <section id="raporty" className="border-t border-line py-14 sm:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Roadmap // Departament Analiz
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Kolejne kalkulatory w kolejce
          </h2>
        </div>
        <a
          href="#kontakt"
          onClick={() => onSuggestTopic('Zgłoszenie tematu')}
          className="font-mono text-xs text-muted underline underline-offset-4 transition-colors hover:text-white"
        >
          Zaproponuj własny temat →
        </a>
      </div>

      <div className="grid grid-cols-1 divide-y divide-line border border-line bg-surface md:grid-cols-3 md:divide-x md:divide-y-0">
        {ITEMS.map((item) => (
          <div key={item.code} className="flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-muted">{item.code}</span>
                <span className="border border-line px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-muted">
                  W przygotowaniu
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">{item.desc}</p>
            </div>

            <a
              href="#kontakt"
              onClick={() => onSuggestTopic(`Priorytet dla: ${item.title}`)}
              className="mt-6 inline-flex items-center gap-1 font-mono text-[11px] text-[#D4D4D4] transition-colors hover:text-white"
            >
              Zagłosuj / dopisz założenia
              <ArrowDownRight className="h-3.5 w-3.5 text-muted" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};