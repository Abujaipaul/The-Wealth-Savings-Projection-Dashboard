
import './App.css'
import ProjectionControls from './components/projectionControls'
import SummaryCards from './components/summaryCards'

function App() {
 

  return (
    
     <div className="min-h-screen bg-slate-50 p-4 md:p-8">
     <div className=" mx-auto max-w-6xl space-y-6">
      <div>
        <h1>Wealth & Savings Projection</h1>
        <button>NGN / USD</button>
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
        <div className='lg:col-span-4'>
          <ProjectionControls />
        </div>
        <div className='lg:col-span-8 space-y-6'>
           <SummaryCards />
        </div>
      </div>    
      
     </div>

     </div>
      
    
  )
}

export default App
