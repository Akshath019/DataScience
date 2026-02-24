import { useLocation } from 'react-router-dom'

const titles = {
  '/': { title: 'Overview Dashboard', sub: 'Uber Arrival Delay Prediction · 5,304 trips · 5 NZ cities' },
  '/drivers': { title: 'Driver Analysis', sub: 'Lethargy detection · Performance scoring · 120 drivers' },
  '/customers': { title: 'Customer Analysis', sub: 'Rating behavior · Harsh rater detection · 800 customers' },
  '/preprocessing': { title: 'Preprocessing Pipeline', sub: '7-stage automated pipeline · data quality 73% → 98%' },
  '/models': { title: 'Model Results', sub: 'Delay prediction · Root cause classification · Customer behavior' },
  '/data': { title: 'Data Explorer', sub: 'Browse, search and filter the uber_rides_dataset.csv' },
}

export default function Header() {
  const { pathname } = useLocation()
  const { title, sub } = titles[pathname] ?? { title: 'Dashboard', sub: '' }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shrink-0">
      <div>
        <h1 className="text-lg font-bold text-gray-900">{title}</h1>
        <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Pipeline Complete
        </span>
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
          DS
        </div>
      </div>
    </header>
  )
}
