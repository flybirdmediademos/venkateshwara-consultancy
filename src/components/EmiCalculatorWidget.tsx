import React, { useMemo, useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ArrowRight, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { buildWhatsAppUrl, formatINR, formatINRCompact } from '../config/business';
import { useLanguage } from '../context/LanguageContext';

interface YearRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  closingBalance: number;
}

const MIN_AMOUNT = 50000;
const MAX_AMOUNT = 10000000;
const MIN_RATE = 6;
const MAX_RATE = 24;
const MIN_TENURE = 1;
const MAX_TENURE = 30;

export const EmiCalculatorWidget: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { lang, t } = useLanguage();
  const [principal, setPrincipal] = useState(1500000);
  const [annualRate, setAnnualRate] = useState(9.5);
  const [years, setYears] = useState(15);
  const [showAllYears, setShowAllYears] = useState(!compact);

  const calculation = useMemo(() => {
    const P = Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, principal || MIN_AMOUNT));
    const r = Math.min(MAX_RATE, Math.max(MIN_RATE, annualRate || MIN_RATE)) / 12 / 100;
    const n = Math.min(MAX_TENURE, Math.max(MIN_TENURE, Math.round(years || MIN_TENURE))) * 12;

    const factor = Math.pow(1 + r, n);
    const emi = (P * r * factor) / (factor - 1);
    const totalRepayment = emi * n;
    const totalInterest = totalRepayment - P;

    const schedule: YearRow[] = [];
    let balance = P;
    for (let y = 1; y <= Math.round(n / 12); y++) {
      let yPrincipal = 0;
      let yInterest = 0;
      for (let m = 1; m <= 12; m++) {
        const interestForMonth = balance * r;
        let principalForMonth = emi - interestForMonth;
        if (principalForMonth > balance) principalForMonth = balance;
        balance = Math.max(0, balance - principalForMonth);
        yPrincipal += principalForMonth;
        yInterest += interestForMonth;
      }
      schedule.push({
        year: y,
        principalPaid: yPrincipal,
        interestPaid: yInterest,
        totalPaid: yPrincipal + yInterest,
        closingBalance: balance,
      });
    }

    return { P, emi, totalInterest, totalRepayment, schedule };
  }, [principal, annualRate, years]);

  const chartData = [
    { name: t.emi.principalAmount, value: Math.round(calculation.P), color: '#0B2341' },
    { name: t.emi.totalInterest, value: Math.round(calculation.totalInterest), color: '#D4A853' },
  ];

  const visibleRows = showAllYears ? calculation.schedule : calculation.schedule.slice(0, 5);

  const enquireUrl = buildWhatsAppUrl(
    [
      '*EMI Calculator Loan Enquiry – Venkateswara Consultancy*',
      `Estimated Loan Amount: ${formatINR(calculation.P)}`,
      `Illustrative Interest Rate: ${annualRate}% p.a.`,
      `Tenure: ${years} years`,
      `Calculated Monthly EMI: ${formatINR(calculation.emi)}`,
      '-----------------------------------------',
      'Note: I understand this EMI calculation is illustrative and actual lender terms may vary.',
    ].join('\n')
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Controls Column */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-line shadow-card p-6 sm:p-8 space-y-7">
          {/* Loan Amount */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label htmlFor="emi-amount-input" className="text-sm font-semibold text-navy">
                {t.emi.loanAmount}
              </label>
              <div className="inline-flex items-center rounded-lg border border-line bg-slate-50 px-3 py-1.5">
                <span className="text-sm font-semibold text-muted mr-1">₹</span>
                <input
                  id="emi-amount-input"
                  type="number"
                  min={MIN_AMOUNT}
                  max={MAX_AMOUNT}
                  step={25000}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  onBlur={() => setPrincipal((v) => Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, v || MIN_AMOUNT)))}
                  className="w-28 bg-transparent text-right text-sm font-bold text-navy focus:outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label={t.emi.loanAmount}
              min={MIN_AMOUNT}
              max={MAX_AMOUNT}
              step={25000}
              value={Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, principal || MIN_AMOUNT))}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="vc-slider"
            />
            <div className="flex justify-between text-[11px] font-medium text-muted mt-2">
              <span>{formatINRCompact(MIN_AMOUNT)}</span>
              <span>₹25 L</span>
              <span>₹50 L</span>
              <span>₹75 L</span>
              <span>{formatINRCompact(MAX_AMOUNT)}</span>
            </div>
          </div>

          {/* Interest Rate */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label htmlFor="emi-rate-input" className="text-sm font-semibold text-navy">
                {t.emi.interestRate}
              </label>
              <div className="inline-flex items-center rounded-lg border border-line bg-slate-50 px-3 py-1.5">
                <input
                  id="emi-rate-input"
                  type="number"
                  min={MIN_RATE}
                  max={MAX_RATE}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  onBlur={() => setAnnualRate((v) => Math.min(MAX_RATE, Math.max(MIN_RATE, v || MIN_RATE)))}
                  className="w-16 bg-transparent text-right text-sm font-bold text-navy focus:outline-none"
                />
                <span className="text-sm font-semibold text-muted ml-1">%</span>
              </div>
            </div>
            <input
              type="range"
              aria-label={t.emi.interestRate}
              min={MIN_RATE}
              max={MAX_RATE}
              step={0.1}
              value={Math.min(MAX_RATE, Math.max(MIN_RATE, annualRate || MIN_RATE))}
              onChange={(e) => setAnnualRate(Number(e.target.value))}
              className="vc-slider"
            />
            <div className="flex justify-between text-[11px] font-medium text-muted mt-2">
              <span>6%</span>
              <span>10%</span>
              <span>15%</span>
              <span>20%</span>
              <span>24%</span>
            </div>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label htmlFor="emi-tenure-input" className="text-sm font-semibold text-navy">
                {t.emi.tenure}
              </label>
              <div className="inline-flex items-center rounded-lg border border-line bg-slate-50 px-3 py-1.5">
                <input
                  id="emi-tenure-input"
                  type="number"
                  min={MIN_TENURE}
                  max={MAX_TENURE}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  onBlur={() => setYears((v) => Math.min(MAX_TENURE, Math.max(MIN_TENURE, Math.round(v || MIN_TENURE))))}
                  className="w-14 bg-transparent text-right text-sm font-bold text-navy focus:outline-none"
                />
                <span className="text-xs font-semibold text-muted ml-1.5">
                  {lang === 'te' ? 'సం.' : 'Yrs'}
                </span>
              </div>
            </div>
            <input
              type="range"
              aria-label={t.emi.tenure}
              min={MIN_TENURE}
              max={MAX_TENURE}
              step={1}
              value={Math.min(MAX_TENURE, Math.max(MIN_TENURE, Math.round(years || MIN_TENURE)))}
              onChange={(e) => setYears(Number(e.target.value))}
              className="vc-slider"
            />
            <div className="flex justify-between text-[11px] font-medium text-muted mt-2">
              <span>1 Yr</span>
              <span>10 Yrs</span>
              <span>20 Yrs</span>
              <span>30 Yrs</span>
            </div>
          </div>

          {/* Summary KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-line">
            <div className="rounded-xl bg-slate-50 border border-line p-4">
              <p className="text-xs font-medium text-muted">{t.emi.principalAmount}</p>
              <p className="mt-1 font-heading font-bold text-navy text-base sm:text-lg">
                {formatINR(calculation.P)}
              </p>
            </div>
            <div className="rounded-xl bg-gold-light/60 border border-gold/30 p-4">
              <p className="text-xs font-medium text-navy/80">{t.emi.totalInterest}</p>
              <p className="mt-1 font-heading font-bold text-navy text-base sm:text-lg">
                {formatINR(calculation.totalInterest)}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-light/70 border border-emerald/25 p-4">
              <p className="text-xs font-medium text-emerald-dark">{t.emi.totalRepayment}</p>
              <p className="mt-1 font-heading font-bold text-navy text-base sm:text-lg">
                {formatINR(calculation.totalRepayment)}
              </p>
            </div>
          </div>
        </div>

        {/* Visual Output Column */}
        <div className="lg:col-span-5 bg-navy text-white rounded-2xl shadow-elevated p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-gold">
              {t.emi.monthlyEmi}
            </p>
            <p className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {formatINR(calculation.emi)}
              <span className="text-sm font-normal text-white/70 ml-1.5">/ {lang === 'te' ? 'నెల' : 'mo'}</span>
            </p>

            <div className="mt-6">
              <p className="text-xs font-medium text-white/70 mb-2">{t.emi.chartTitle}</p>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={56}
                      outerRadius={82}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {chartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color === '#0B2341' ? '#087F5B' : '#D4A853'} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => formatINR(value)}
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderRadius: '8px',
                        border: '1px solid #E2E8F0',
                        color: '#172B4D',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 text-xs mt-1">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-emerald inline-block" aria-hidden="true" />
                  <span className="text-white/85">{t.emi.principalAmount}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-gold inline-block" aria-hidden="true" />
                  <span className="text-white/85">{t.emi.totalInterest}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            <a
              href={enquireUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald hover:bg-emerald-dark text-white font-semibold py-3.5 px-5 text-sm transition-colors"
            >
              <span>{t.emi.enquireBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-white/70">
              <Info className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.emi.disclaimer}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Year-wise Repayment Schedule */}
      <div className="bg-white rounded-2xl border border-line shadow-subtle overflow-hidden">
        <div className="px-6 py-4 border-b border-line flex items-center justify-between gap-4">
          <h3 className="font-heading text-base sm:text-lg font-bold text-navy">
            {t.emi.scheduleTitle}
          </h3>
          {calculation.schedule.length > 5 && (
            <button
              type="button"
              onClick={() => setShowAllYears((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald hover:text-emerald-dark"
            >
              <span>{showAllYears ? t.emi.showFewerYears : t.emi.showAllYears}</span>
              {showAllYears ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[600px]">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-muted border-b border-line">
              <tr>
                <th className="px-6 py-3">{t.emi.colYear}</th>
                <th className="px-6 py-3 text-right">{t.emi.colPrincipal}</th>
                <th className="px-6 py-3 text-right">{t.emi.colInterest}</th>
                <th className="px-6 py-3 text-right">{t.emi.colTotal}</th>
                <th className="px-6 py-3 text-right">{t.emi.colBalance}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {visibleRows.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-3 font-semibold text-navy">
                    {lang === 'te' ? `సంవత్సరం ${row.year}` : `Year ${row.year}`}
                  </td>
                  <td className="px-6 py-3 text-right text-emerald-dark font-medium tabular-nums">
                    {formatINR(row.principalPaid)}
                  </td>
                  <td className="px-6 py-3 text-right text-gold-dark font-medium tabular-nums">
                    {formatINR(row.interestPaid)}
                  </td>
                  <td className="px-6 py-3 text-right text-ink font-medium tabular-nums">
                    {formatINR(row.totalPaid)}
                  </td>
                  <td className="px-6 py-3 text-right text-muted tabular-nums">
                    {formatINR(row.closingBalance)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
