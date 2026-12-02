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
    (set) => ({
      ...DEFAULT_PARAMS,
      currency: "NGN",
      exchangeRate: 1600,

      updateParams: (updates) =>
        set((state) => ({
          ...state,
          ...updates,
        })),

      toggleCurrency: () =>
        set((state) => ({
          currency: state.currency === "NGN" ? "USD" : "NGN",
        })),

      applyPreset: (preset) => {
        const presetRates = {
          conservative: 14,
          moderate: 20,
          aggressive: 28,
        };
        set({ annualRate: presetRates[preset] });
      },

      resetDefaults: () => set({ ...DEFAULT_PARAMS }),
    }),
    {
      name: "wealth-projection-storage",
    }
  )
);