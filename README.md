Wealth & Savings Projection Dashboard

An interactive fintech calculator built with React, TypeScript, and Zustand that helps investors visualize how starting capital and ongoing monthly contributions compound over time—with real-time NGN / USD conversion and optional inflation adjustment for true purchasing power.

🔗 Live Demo: https://the-wealth-savings-projection-dashb.vercel.app/

Key Features

Real-Time Compounding Engine: Instantly calculates year-by-year growth across a 1 to 30-year time horizon as you drag sliders or edit inputs.

Strategy Presets: One-click risk profiles for Conservative (14%), Moderate (20%), and Aggressive (28%) annual return rates.

Inflation Adjustment (Real Purchasing Power): Optional toggle that discounts projected returns against expected inflation so users see what their future wealth is worth in today's money.

Multi-Currency Support (NGN / USD): Seamless currency toggle with locale-aware formatting synced across KPI cards, charts, and the breakdown table.

Interactive Growth Chart: Responsive Recharts AreaChart comparing out-of-pocket contributions against compound profit with compact Y-axis ticks and formatted hover tooltips.

Year-by-Year Breakdown Table: Mobile-friendly scrollable table displaying exact cumulative contributions, compound profit, and ending balances for every year.

Persisted State: User inputs, inflation toggles, and currency preferences are saved automatically to localStorage across page refreshes.

Tech Stack

Frontend: React, TypeScript, Vite

Styling: Tailwind CSS

State Management: Zustand (with persist middleware)

Data Visualization: Recharts

Formatting: Native Intl.NumberFormat API

Engineering Notes

Exact Fisher Equation for Inflation: Rather than approximating real returns with simple subtraction (nominal - inflation), the math engine (src/utils/calculateProjections.ts) computes the exact real annual rate using the Fisher equation before dividing into monthly compounding periods:


$$r_{\text{real}} = \frac{1 + r_{\text{nominal}}}{1 + i} - 1$$

Pure Separation of Concerns: Financial calculations (calculateProjections.ts) and currency formatting (formatMoney.ts) live in isolated, strictly typed TypeScript utility functions—completely decoupled from React UI components.

Predictable Global State: Zustand manages projection parameters and currency settings in src/store/useProjectionStore.ts, persisting user configurations under the wealth-projection-storage key.

Responsive Number Alignment: Financial columns in the breakdown table use tabular-nums inside an overflow-x-auto wrapper so digits stay vertically aligned on desktop and readable on mobile screens.

Getting Started Locally

Clone the repository

git clone https://github.com/Abujaipaul/The-Wealth-Savings-Projection-Dashboard.git
cd The-Wealth-Savings-Projection-Dashboard


Install dependencies

npm install


Start the development server

npm run dev


Build for production

npm run build


Project Structure

src/
├── components/
│   ├── projectionCharts.tsx     # Recharts AreaChart with NGN/USD tooltips
│   ├── projectionControls.tsx   # Sliders, inputs, presets, and inflation toggle
│   ├── projectionTable.tsx      # Year-by-year scrollable breakdown table
│   └── summaryCards.tsx         # Live KPI summary cards
├── store/
│   └── useProjectionStore.ts    # Persisted Zustand store
├── utils/
│   ├── calculateProjections.ts  # Compound interest & Fisher equation engine
│   └── formatMoney.ts           # Locale-aware NGN/USD formatter
└── App.tsx                      # Dashboard layout & currency toggle header


Disclaimer

This WEB-app is for illustrative and educational purposes only and does not constitute financial advice. Currency conversions use a fixed assumed rate (₦1,600 / $1).