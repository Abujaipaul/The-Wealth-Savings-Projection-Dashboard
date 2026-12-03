import { useProjectionStore } from "../store/useProjectionStore";

export default function ProjectionControls() {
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

  const updateParams = useProjectionStore(function (state) {
    return state.updateParams;
  });
  const applyPreset = useProjectionStore(function (state) {
    return state.applyPreset;
  });
  const resetDefaults = useProjectionStore(function (state) {
    return state.resetDefaults;
  });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Projection Settings
        </h2>
        <button
          type="button"
          onClick={resetDefaults}
          className="rounded-md border border-slate-300 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
        >
          Reset Defaults
        </button>
      </div>

      {/* Strategy Presets */}
      <div>
        <p className="mb-2 text-sm font-medium text-slate-700">
          Strategy Presets
        </p>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={function () {
              applyPreset("conservative");
            }}
            className={
              annualRate === 14
                ? "rounded-lg border border-emerald-600 bg-emerald-50 py-2 text-xs font-semibold text-emerald-700"
                : "rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            }
          >
            Conservative (14%)
          </button>

          <button
            type="button"
            onClick={function () {
              applyPreset("moderate");
            }}
            className={
              annualRate === 20
                ? "rounded-lg border border-emerald-600 bg-emerald-50 py-2 text-xs font-semibold text-emerald-700"
                : "rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            }
          >
            Moderate (20%)
          </button>

          <button
            type="button"
            onClick={function () {
              applyPreset("aggressive");
            }}
            className={
              annualRate === 28
                ? "rounded-lg border border-emerald-600 bg-emerald-50 py-2 text-xs font-semibold text-emerald-700"
                : "rounded-lg border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            }
          >
            Aggressive (28%)
          </button>
        </div>
      </div>

      {/* Starting Capital */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Starting Capital
        </label>
        <input
          type="number"
          min={0}
          step={50000}
          value={initialAmount}
          onChange={function (e) {
            updateParams({ initialAmount: Number(e.target.value) });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
        />
      </div>

      {/* Monthly Contribution */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Monthly Contribution
        </label>
        <input
          type="number"
          min={0}
          step={10000}
          value={monthlyContribution}
          onChange={function (e) {
            updateParams({ monthlyContribution: Number(e.target.value) });
          }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
        />
      </div>

      {/* Expected Annual Return Slider */}
      <div>
        <div className="mb-1 flex justify-between text-sm">
          <label className="font-medium text-slate-700">
            Expected Annual Return
          </label>
          <span className="font-semibold text-emerald-700">{annualRate}%</span>
        </div>
        <input
          type="range"
          min={1}
          max={40}
          value={annualRate}
          onChange={function (e) {
            updateParams({ annualRate: Number(e.target.value) });
          }}
          className="w-full accent-emerald-600"
        />
      </div>

      {/* Time Horizon Slider */}
      <div>
        <div className="mb-1 flex justify-between text-sm">
          <label className="font-medium text-slate-700">Time Horizon</label>
          <span className="font-semibold text-emerald-700">
            {years} {years === 1 ? "Year" : "Years"}
          </span>
        </div>
        <input
          type="range"
          min={1}
          max={30}
          value={years}
          onChange={function (e) {
            updateParams({ years: Number(e.target.value) });
          }}
          className="w-full accent-emerald-600"
        />
      </div>

      {/* Inflation Adjustment */}
      <div className="border-t border-slate-200 pt-4 space-y-4">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={adjustForInflation}
            onChange={function (e) {
              updateParams({ adjustForInflation: e.target.checked });
            }}
            className="h-4 w-4 rounded accent-emerald-600"
          />
          Adjust for Inflation (Real Purchasing Power)
        </label>

        {adjustForInflation && (
          <div>
            <div className="mb-1 flex justify-between text-sm">
              <label className="font-medium text-slate-700">
                Expected Inflation Rate
              </label>
              <span className="font-semibold text-amber-600">
                {inflationRate}%
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={35}
              value={inflationRate}
              onChange={function (e) {
                updateParams({ inflationRate: Number(e.target.value) });
              }}
              className="w-full accent-amber-600"
            />
          </div>
        )}
      </div>
    </div>
  );
}