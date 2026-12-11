import { useProjectionStore } from "../store/useProjectionStore";
import { formatMoney } from "../utils/formatMoney";
import { calculateProjection } from "../utils/calculateProjections";

export default function SummaryCards() {
  const initialAmount = useProjectionStore(function (state) {
    return state.initialAmount;
  });
  const monthlyContribution = useProjectionStore(function (state) {
    return state.monthlyContribution;
  });
  const annualRate = useProjectionStore(function (state) {
    return state.annualRate;
  });
  const years = useProjectionStore(function (state) {
    return state.years;
  });
  const inflationRate = useProjectionStore(function (state) {
    return state.inflationRate;
  });
  const adjustForInflation = useProjectionStore(function (state) {
    return state.adjustForInflation;
  });
  const currency = useProjectionStore(function (state) {
    return state.currency;
  });
  const exchangeRate = useProjectionStore(function (state) {
    return state.exchangeRate;
  });

  const projections = calculateProjection({
    initialAmount,
    monthlyContribution,
    annualRate,
    years,
    inflationRate,
    adjustForInflation,
  });

  const finalYear = projections[projections.length - 1];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Projected Wealth</p>
        <p className="mt-1 text-2xl font-bold text-emerald-600">
          {formatMoney(finalYear.projectedValue, currency, exchangeRate)}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          After {years} {years === 1 ? "year" : "years"}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">Total Invested</p>
        <p className="mt-1 text-2xl font-bold text-slate-900">
          {formatMoney(finalYear.totalInvested, currency, exchangeRate)}
        </p>
        <p className="mt-1 text-xs text-slate-500">Your out-of-pocket cash</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Total Compound Profit
        </p>
        <p className="mt-1 text-2xl font-bold text-emerald-600">
          {formatMoney(finalYear.totalInterest, currency, exchangeRate)}
        </p>
        <p className="mt-1 text-xs text-slate-500">Pure interest earned</p>
      </div>
    </div>
  );
}