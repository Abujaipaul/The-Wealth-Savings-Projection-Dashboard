import { ResponsiveContainer, Area, CartesianGrid, AreaChart, YAxis, XAxis, Tooltip} from "recharts"
// import type { YearlyProjection } from "../utils/calculateProjections"
import { calculateProjection } from "../utils/calculateProjections";
import { useProjectionStore } from "../store/useProjectionStore";
import { formatMoney } from "../utils/formatMoney";

export default function ProjectionChart(){

    const initialAmount = useProjectionStore((state) => state.initialAmount)
    const monthlyContribution = useProjectionStore((state) => state.monthlyContribution)
    const annualRate = useProjectionStore((state) => state.annualRate)
    const years = useProjectionStore((state) => state.years)
    const inflationRate = useProjectionStore((state) => state.inflationRate)
    const adjustForInflation = useProjectionStore((state) => state.adjustForInflation)  
    const currency = useProjectionStore((state) => state.currency)
    const exchangeRate = useProjectionStore((state) => state.exchangeRate)


    const dataProjection = calculateProjection({
        initialAmount,
        monthlyContribution,
        annualRate,
        years,
        inflationRate,
        adjustForInflation
    })
    // const dummyData = [
    //     {year : 1,
    //     totalInvested : 10000,
    //     projectedValue : 50000,
    //     },
    //     {year : 2,
    //     totalInvested : 1000,
    //     projectedValue : 5000,
    //     },
    //     {year : 3,
    //     totalInvested : 100000,
    //     projectedValue : 500000,
    //     }
    // ]

    return (
        <div className="bg-white rounded-xl border-amber-800 p-6 shadow-sm">
            <h1 className="m-5 font-bold">Wealth Growth Over Time</h1>
            <div className="w-full h-86">
              <ResponsiveContainer width ="100%" height="100%"> 
                <AreaChart data={dataProjection}  >
                 <XAxis dataKey='year'/>
                 <CartesianGrid strokeDasharray="3 3"/>
                 <YAxis domain={["dataMin", "dataMax"]}  />
                 <Tooltip  itemStyle={{color : '#50C878', fontWeight : 'bold'}} 
                  formatter={(value , name ) => {
                  const formattedValue = new Intl.NumberFormat('en-NG', {
                  style: 'currency',
                  currency: 'NGN',
                  maximumFractionDigits: 0,
                   }).format(Number(value ?? 0));

                  const labelMap : Record<string, string> = {
                  totalInvested: 'Total Invested',
                  projectedValue: 'Projected Value',
                   };
                   ///crazy antics here...
                   const key = String(name ?? "")
                  return [formattedValue, labelMap[key] || key];
                  }}
                  labelFormatter={(year) => `Year : ${year}`} 
                  labelStyle={{color : 'green', fontWeight : 'bold'}}/>
                 <Area 
                  dataKey='totalInvested'
                  type='monotone'
                  stroke="#50C878"
                  fill='#50C878'
                  fillOpacity={0.3}
                 />
                 <Area 
                  dataKey='projectedValue'
                  type='monotone'
                  stroke="blue"
                  fill='blue'
                  fillOpacity={0.3}
                 />
                </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}