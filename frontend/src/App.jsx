import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import DriverAnalysis from './pages/DriverAnalysis'
import CustomerAnalysis from './pages/CustomerAnalysis'
import Preprocessing from './pages/Preprocessing'
import ModelResults from './pages/ModelResults'
import DataExplorer from './pages/DataExplorer'

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-50 font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/drivers" element={<DriverAnalysis />} />
              <Route path="/customers" element={<CustomerAnalysis />} />
              <Route path="/preprocessing" element={<Preprocessing />} />
              <Route path="/models" element={<ModelResults />} />
              <Route path="/data" element={<DataExplorer />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
