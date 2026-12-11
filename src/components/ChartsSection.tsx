import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CalcResult, CalcState } from '../types/calculator';
import { formatPLN } from '../utils/calculations';

interface Props {
  state: CalcState;
  result: CalcResult;
}

export const ChartsSection: React.FC<Props> = ({ state, result }) => {
  return (
    <div className="space-y-6">
      {/* Wykres 1: Narastająca strata w czasie */}
      <div className="border border-line bg-surface p-5">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              Projekcja {state.horizonYears}-letnia
            </p>
            <h3 className="mt-1 text-sm font-semibold text-white">
              Utracona gotówka vs kapitał w ETF ({state.annualReturnPct}%)
            </h3>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="flex items-center gap-1.5 text-muted">
              <span className="h-2 w-2 bg-loss" /> Gotówka
            </span>
            {state.investSavings && (
              <span className="flex items-center gap-1.5 text-muted">
                <span className="h-2 w-2 bg-gain" /> Z inwestowaniem
              </span>
            )}
          </div>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={result.yearlySeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#1E1E1E" strokeDasharray="2 2" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fill: '#737373', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={{ stroke: '#242424' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                tick={{ fill: '#737373', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
                width={42}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#090909',
                  border: '1px solid #333333',
                  borderRadius: 0,
                  fontFamily: 'JetBrains Mono',
                  fontSize: '12px',
                }}
                formatter={(val: number, name: string) => [
                  formatPLN(val),
                  name === 'invested' ? 'Kapitał w ETF' : 'Sama gotówka',
                ]}
                labelStyle={{ color: '#A3A3A3', marginBottom: 4 }}
              />
              {state.investSavings && (
                <Area
                  type="monotone"
                  dataKey="invested"
                  stroke="#00C853"
                  strokeWidth={2}
                  fill="#00C853"
                  fillOpacity={0.08}
                />
              )}
              <Area
                type="monotone"
                dataKey="cashOnly"
                stroke="#FF3B30"
                strokeWidth={2}
                fill="#FF3B30"
                fillOpacity={0.1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Wykres 2: Struktura miesięczna */}
      {result.monthlyBreakdown.length > 0 && (
        <div className="border border-line bg-surface p-5">
          <div className="mb-4 flex items-baseline justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Struktura miesięczna
              </p>
              <h3 className="mt-1 text-sm font-semibold text-white">
                Gdzie uciekają pieniądze i czas (PLN / mies.)
              </h3>
            </div>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={result.monthlyBreakdown}
                layout="vertical"
                margin={{ top: 0, right: 16, left: 4, bottom: 0 }}
              >
                <CartesianGrid stroke="#1E1E1E" horizontal={false} />
                <XAxis
                  type="number"
                  tickFormatter={(v) => `${v} zł`}
                  tick={{ fill: '#737373', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#242424' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={108}
                  tick={{ fill: '#D4D4D4', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#1A1A1A' }}
                  contentStyle={{
                    backgroundColor: '#090909',
                    border: '1px solid #333333',
                    borderRadius: 0,
                    fontFamily: 'JetBrains Mono',
                    fontSize: '12px',
                  }}
                  formatter={(val: number) => [formatPLN(val), 'Miesięcznie']}
                />
                <Bar dataKey="amount" barSize={18}>
                  {result.monthlyBreakdown.map((entry, idx) => (
                    <Cell key={idx} fill={entry.type === 'time' ? '#F2F2F2' : '#FF3B30'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};