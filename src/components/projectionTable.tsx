import { useProjectionStore } from "../store/useProjectionStore";
import { calculateProjection } from "../utils/calculateProjections";
import { formatMoney } from "../utils/formatMoney";

export default function ProjectionTable() {
  const initialAmount = useProjectionStore((state) => state.initialAmount);
  const monthlyContribution = useProjectionStore((state) => state.monthlyContribution);
  const annualRate = useProjectionStore((state) => state.annualRate);
  const years = useProjectionStore((state) => state.years);
  const inflationRate = useProjectionStore((state) => state.inflationRate);
  const adjustForInflation = useProjectionStore((state) => state.adjustForInflation);
  const currency = useProjectionStore((state) => state.currency);
  const exchangeRate = useProjectionStore((state) => state.exchangeRate);

  const projections = calculateProjection({
    initialAmount,
    monthlyContribution,
    annualRate,
    years,
    inflationRate,
    adjustForInflation,
  });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Year-by-Year Breakdown
        </h2>
        <p className="text-xs text-slate-500">
          Exact cumulative contributions, compound profit, and balance per year
        </p>
      </div>

      {/* Horizontal scroll wrapper so columns stay readable on mobile */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-130 border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="py-3 pr-4">Year</th>
              <th className="px-4 py-3 text-right">Total Invested</th>
              <th className="px-4 py-3 text-right">Compound Profit</th>
              <th className="py-3 pl-4 text-right">Ending Balance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projections.map((row) => (
              <tr
                key={row.year}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="py-3 pr-4 font-medium text-slate-900">
                  Year {row.year}
                </td>
                <td className="px-4 py-3 text-right text-slate-700 tabular-nums">
                  {formatMoney(row.totalInvested, currency, exchangeRate)}
                </td>
                <td className="px-4 py-3 text-right font-medium text-emerald-600 tabular-nums">
                  {formatMoney(row.totalInterest, currency, exchangeRate)}
                </td>
                <td className="py-3 pl-4 text-right font-semibold text-slate-900 tabular-nums">
                  {formatMoney(row.projectedValue, currency, exchangeRate)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}