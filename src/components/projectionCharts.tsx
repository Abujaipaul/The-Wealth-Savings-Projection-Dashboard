import {
  ResponsiveContainer,
  Area,
  CartesianGrid,
  AreaChart,
  YAxis,
  XAxis,
  Tooltip,
  Legend,
} from "recharts";
import { calculateProjection } from "../utils/calculateProjections";
import { useProjectionStore } from "../store/useProjectionStore";
import { formatMoney } from "../utils/formatMoney";

export default function ProjectionChart() {
  const initialAmount = useProjectionStore((state) => state.initialAmount);
  const monthlyContribution = useProjectionStore((state) => state.monthlyContribution);
  const annualRate = useProjectionStore((state) => state.annualRate);
  const years = useProjectionStore((state) => state.years);
  const inflationRate = useProjectionStore((state) => state.inflationRate);
  const adjustForInflation = useProjectionStore((state) => state.adjustForInflation);
  const currency = useProjectionStore((state) => state.currency);
  const exchangeRate = useProjectionStore((state) => state.exchangeRate);

  const dataProjection = calculateProjection({
    initialAmount,
    monthlyContribution,
    annualRate,
    years,
    inflationRate,
    adjustForInflation,
  });

  // Shortens large Y-axis numbers (e.g. ₦19M or $12K) so they fit cleanly on the left
  function formatYAxisTick(tickValue: number): string {
    const converted = currency === "USD" ? tickValue / exchangeRate : tickValue;
    const locale = currency === "NGN" ? "en-NG" : "en-US";

    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(converted);
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Wealth Growth Over Time
        </h2>
        <p className="text-xs text-slate-500">
          Comparing your out-of-pocket contributions against compound growth
        </p>
      </div>

   
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={dataProjection}
            margin={{ top: 10, right: 16, left: 8, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 12, fill: "#64748b" }}
              tickFormatter={(year) => `Yr ${year}`}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "#64748b" }}
              tickFormatter={formatYAxisTick}
              width={70}
            />
            <Tooltip
              formatter={(value, name) => {
                // Uses your formatMoney helper so switching to USD updates the chart too
                const formattedValue = formatMoney(
                  Number(value ?? 0),
                  currency,
                  exchangeRate
                );

                const labelMap: Record<string, string> = {
                  projectedValue: "Projected Wealth",
                  totalInvested: "Total Invested",
                };

                const key = String(name ?? "");
                return [formattedValue, labelMap[key] || key];
              }}
              labelFormatter={(year) => `Year ${year}`}
              contentStyle={{
                borderRadius: "8px",
                borderColor: "#e2e8f0",
                fontSize: "13px",
              }}
            />
            <Legend verticalAlign="top" height={32} />

            {/* Drawn first so the larger compound curve sits behind Total Invested */}
            <Area
              type="monotone"
              dataKey="projectedValue"
              name="Projected Wealth"
              stroke="#059669"
              strokeWidth={2}
              fill="#10b981"
              fillOpacity={0.2}
            />
            <Area
              type="monotone"
              dataKey="totalInvested"
              name="Total Invested"
              stroke="#475569"
              strokeWidth={2}
              fill="#94a3b8"
              fillOpacity={0.35}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}