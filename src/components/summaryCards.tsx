import { useProjectionStore } from "../store/useProjectionStore"
import { formatMoney } from "../utils/formatMoney"
import { calculateProjection } from "../utils/calculateProjections"


export default function SummaryCards() {
    const initialAmount = useProjectionStore((state) => state.initialAmount)
    const monthlyContribution = useProjectionStore((state) => state.monthlyContribution)
    const annualRate = useProjectionStore((state) => state.annualRate)
    const years = useProjectionStore((state) => state.years)
    const inflationRate = useProjectionStore((state) => state.inflationRate)
    const adjustForInflation = useProjectionStore((state) => state.adjustForInflation)
    const currency = useProjectionStore((state) => state.currency)
    const exchangeRate = useProjectionStore((state) => state.exchangeRate)

  return (
  
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p>Projected Wealth  </p>
              <p className="text-2xl font-bold text-emerald-600">₦18,450,000 </p>
              <p className="text-sm text-slate-500">After 10 years</p>
           </div>
           <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p>Total Invested </p>
            <p className="text-2xl font-bold text-slate-900">₦12,500,000</p>
            <p className="text-sm text-slate-500">Your out-of-pocket cash</p>
           </div>
           <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p>Total Compound Profit</p>
            <p className="text-2xl font-bold text-emerald-600">₦5,950,000</p>
            <p className="text-sm text-slate-500">Pure interest earned</p>
           </div>
        </div>
  

  )
}