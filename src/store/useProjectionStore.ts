import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProjectionParams } from "../utils/calculateProjections";

const DEFAULT_PARAMS: ProjectionParams = {
  initialAmount: 500000,
  monthlyContribution: 100000,
  annualRate: 18,
  years: 10,
  inflationRate: 15,
  adjustForInflation: false,
};

interface ProjectionState extends ProjectionParams {
  currency: "NGN" | "USD";
  exchangeRate: number;
  updateParams: (updates: Partial<ProjectionParams>) => void;
  toggleCurrency: () => void;
  applyPreset: (preset: "conservative" | "moderate" | "aggressive") => void;
  resetDefaults: () => void;
}

export const useProjectionStore = create<ProjectionState>()(
  persist(
    function (set) {
      return {
        ...DEFAULT_PARAMS,   // Spread the default parameters into the state 
        currency: "NGN",
        exchangeRate: 1600,

        updateParams: function (updates) {
          set(function (state) {
            return {
              ...state,
              ...updates,
            };
          });
        },

        toggleCurrency: function () {
          set(function (state) {
            return {
              currency: state.currency === "NGN" ? "USD" : "NGN",
            };
          });
        },

        applyPreset: function (preset) {
          const presetRates = {
            conservative: 14,
            moderate: 20,
            aggressive: 28,
          };
          set(function () {
            return {
              annualRate: presetRates[preset],
            };
          });
        },

        resetDefaults: function () {
          set(function () {
            return {
              ...DEFAULT_PARAMS,
            };
          });
        },
      };
    },
    {
      name: "wealth-projection-storage",
    }
  )
);