export interface ProjectionParams{
    initialAmount: number,
    monthlyContribution: number,
    annualRate: number,
    years: number,
    inflationRate: number,
    adjustForInflation: boolean
}

export interface YearlyProjection{
    year: number, 
    totalInvested: number,
     projectedValue: number, 
      totalInterest: number
}

export function calculateProjection({ initialAmount, monthlyContribution, annualRate, years, inflationRate, adjustForInflation }: ProjectionParams) : YearlyProjection[]{
   const nominal : number = annualRate / 100
   const inflation : number = inflationRate / 100
   let effectiveAnnualRate : number;
   if(adjustForInflation){
     effectiveAnnualRate = (1 + nominal) / (1 + inflation) - 1
   }else{
     effectiveAnnualRate = nominal
   }
   const monthlyRate : number = effectiveAnnualRate / 12
   const results : YearlyProjection[] = []
    let currentValue = initialAmount 
    let totalInvested = initialAmount

    results.push({
    year : 0,
    totalInvested : totalInvested,
    projectedValue : currentValue,
    totalInterest : 0
   })

   for(let year = 1 ; year <= years; year++ ){
   
    for (let month = 1; month <= 12; month++) { 
    currentValue += monthlyContribution
    totalInvested += monthlyContribution
    currentValue = currentValue * (1 + monthlyRate)
    }
    results.push({ 
    year,
    totalInvested: Math.round(totalInvested),
    projectedValue: Math.round(currentValue),
    totalInterest: Math.round(currentValue - totalInvested)
   })
}  

return results;
}
g