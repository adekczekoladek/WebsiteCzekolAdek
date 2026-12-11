import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <a href="#" className="font-mono text-sm font-bold tracking-tight text-white">
            czekoladek.pl
          </a>
          <span className="hidden border border-line bg-surface px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:inline-block">
            Departament Analiz
          </span>
        </div>

        <nav className="flex items-center gap-5 text-xs font-medium text-muted">
          <a href="#kalkulator" className="transition-colors hover:text-white">
            Kalkulator RTO
          </a>
          <a href="#raporty" className="hidden transition-colors hover:text-white sm:inline">
            Raporty
          </a>
          <a href="#kontakt" className="transition-colors hover:text-white">
            Kontakt
          </a>

          <div className="hidden h-4 w-px bg-line sm:block" />

          <div className="flex items-center gap-3 font-mono text-[11px]">
            <a
              href="https://instagram.com/czekol.adek"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-0.5 text-[#D4D4D4] transition-colors hover:text-white"
            >
              IG
              <ArrowUpRight className="h-3 w-3 text-muted" />
            </a>
            <a
              href="https://tiktok.com/@czekol.adek"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-0.5 text-[#D4D4D4] transition-colors hover:text-white"
            >
              TT
              <ArrowUpRight className="h-3 w-3 text-muted" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};