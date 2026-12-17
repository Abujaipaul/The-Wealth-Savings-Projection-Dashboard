
import './App.css'
import ProjectionControls from './components/projectionControls'
import SummaryCards from './components/summaryCards'
import { useProjectionStore } from './store/useProjectionStore'
import ProjectionChart from './components/projectionCharts'
import ProjectionTable from './components/projectionTable'

function App() {
    const currency = useProjectionStore((state) => state.currency)
    const toggleCurrency = useProjectionStore((state) => state.toggleCurrency)

  return (
    
     <div className="min-h-screen bg-slate-50 p-4 md:p-8">
     <div className=" mx-auto max-w-6xl space-y-6">
      <div className='bg-white flex items-center justify-between p-4 rounded'>
        <h1 className='text-xl font-bold text-slate-900'>Wealth & Savings Projection</h1>
        <button className='rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-700' onClick={() => toggleCurrency()}>Currency : {currency}</button>
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
        <div className='lg:col-span-4'>
          <ProjectionControls />
        </div>
        <div className='lg:col-span-8 space-y-6'>
           <SummaryCards />
           <ProjectionChart />
           <ProjectionTable />
        </div>
      </div>    
      
     </div>

     </div>
      
    
  )
}

export default App
