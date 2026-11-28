interface ProjectionParams{
    initialAmount: number,
    monthlyContribution: number,
    annualRate: number,
    years: number,
    inflationRate: number,
    adjustForInflation: boolean
}

interface YearlyProjection{
    year: number, 
    totalInvested: number,
     projectedValue: number, 
      totalInterest: number
}