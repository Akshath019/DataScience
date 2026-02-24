import { useState, useMemo } from 'react'
import { explorerRows, summary } from '../data/mockData'

const DELAY_COLORS = {
  none: 'bg-emerald-100 text-emerald-700',
  low: 'bg-blue-100 text-blue-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-orange-100 text-orange-700',
  severe: 'bg-red-100 text-red-700',
}
const CAUSE_COLORS = {
  driver_lethargy: 'bg-red-100 text-red-700',
  technical_issue: 'bg-purple-100 text-purple-700',
  traffic: 'bg-amber-100 text-amber-700',
  weather: 'bg-blue-100 text-blue-700',
  other: 'bg-gray-100 text-gray-600',
}

const PAGE_SIZE = 10

export default function DataExplorer() {
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState('all')
  const [catFilter, setCatFilter] = useState('all')
  const [reasonFilter, setReasonFilter] = useState('all')
  const [vehicleFilter, setVehicleFilter] = useState('all')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return explorerRows.filter(r => {
      const q = search.toLowerCase()
      const matchSearch = !q || r.trip_id.toLowerCase().includes(q) || r.driver_id.toLowerCase().includes(q) || r.city.toLowerCase().includes(q)
      const matchCity = cityFilter === 'all' || r.city === cityFilter
      const matchCat = catFilter === 'all' || r.delay_category === catFilter
      const matchReason = reasonFilter === 'all' || r.delay_reason === reasonFilter
      const matchVehicle = vehicleFilter === 'all' || r.vehicle_type === vehicleFilter
      return matchSearch && matchCity && matchCat && matchReason && matchVehicle
    })
  }, [search, cityFilter, catFilter, reasonFilter, vehicleFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleFilter = (setter) => (e) => { setter(e.target.value); setPage(1) }

  // Dataset stats
  const avgDelay = (explorerRows.reduce((s, r) => s + r.delay_minutes, 0) / explorerRows.length).toFixed(2)
  const delayedCount = explorerRows.filter(r => r.delay_minutes > 0).length
  const techCount = explorerRows.filter(r => r.gps_failure || r.app_crash).length

  return (
    <div className="space-y-5">
      {/* Info bar */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Records', val: `${summary.totalTrips.toLocaleString()}`, sub: '5,304 rows · 46 columns' },
          { label: 'Delayed Trips', val: `${((summary.pctDelayed)).toFixed(0)}%`, sub: `${Math.round(summary.totalTrips * summary.pctDelayed / 100).toLocaleString()} records` },
          { label: 'Tech Issues', val: summary.technicalIssues, sub: 'GPS / App crash / Network' },
          { label: 'Showing Sample', val: `${explorerRows.length} rows`, sub: 'Filtered from full dataset' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">{s.label}</p>
            <p className="text-xl font-bold text-gray-800 mt-1">{s.val}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-5">
        {/* Main table card */}
        <div className="flex-1 min-w-0 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Filters bar */}
          <div className="px-5 py-4 border-b border-gray-100 flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text" placeholder="Search trip / driver / city..."
                value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
                className="pl-8 pr-4 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-52"
              />
            </div>
            {/* Dropdowns */}
            {[
              { val: cityFilter, set: setCityFilter, opts: ['all', 'Auckland', 'Wellington', 'Christchurch', 'Hamilton', 'Tauranga'], label: 'City' },
              { val: catFilter, set: setCatFilter, opts: ['all', 'none', 'low', 'medium', 'high', 'severe'], label: 'Delay Cat' },
              { val: reasonFilter, set: setReasonFilter, opts: ['all', 'traffic', 'driver_lethargy', 'technical_issue', 'weather', 'other', ''], label: 'Root Cause' },
              { val: vehicleFilter, set: setVehicleFilter, opts: ['all', 'UberX', 'UberXL', 'UberBlack', 'UberPool'], label: 'Vehicle' },
            ].map(f => (
              <select key={f.label} value={f.val} onChange={handleFilter(f.set)}
                className="px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                <option value="all">All {f.label}</option>
                {f.opts.filter(o => o !== 'all').map(o => <option key={o} value={o}>{o || '(no reason)'}</option>)}
              </select>
            ))}

            <span className="ml-auto text-xs text-gray-400">{filtered.length} records found</span>
            <button className="flex items-center gap-1.5 px-3 py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              CSV
            </button>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  {['Trip ID', 'Driver', 'City', 'Vehicle', 'Delay (m)', 'Category', 'Root Cause', 'Traffic', 'Weather', 'Rating', 'Fare', 'GPS Err'].map(h => (
                    <th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map(row => (
                  <tr key={row.trip_id} className={`hover:bg-gray-50 transition-colors ${row.delay_minutes > 7 ? 'bg-red-50/30' : ''}`}>
                    <td className="px-3 py-3 font-mono text-xs text-gray-500 whitespace-nowrap">{row.trip_id}</td>
                    <td className="px-3 py-3 text-xs font-semibold text-gray-700">{row.driver_id}</td>
                    <td className="px-3 py-3 text-xs text-gray-600">{row.city}</td>
                    <td className="px-3 py-3 text-xs text-gray-500">{row.vehicle_type}</td>
                    <td className="px-3 py-3">
                      <span className={`font-bold text-sm ${row.delay_minutes > 7 ? 'text-red-600' : row.delay_minutes > 3 ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {row.delay_minutes}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`px-1.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${DELAY_COLORS[row.delay_category] ?? ''}`}>
                        {row.delay_category}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      {row.delay_reason
                        ? <span className={`px-1.5 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap ${CAUSE_COLORS[row.delay_reason] ?? 'bg-gray-100 text-gray-600'}`}>{row.delay_reason}</span>
                        : <span className="text-gray-300 text-xs">—</span>}
                    </td>
                    <td className="px-3 py-3 text-xs text-gray-500 capitalize">{row.traffic_level}</td>
                    <td className="px-3 py-3 text-xs text-gray-500 capitalize">{row.weather_condition}</td>
                    <td className="px-3 py-3">
                      {row.customer_rating_given != null
                        ? <span className={`text-xs font-semibold ${row.customer_rating_given <= 2 ? 'text-red-600' : row.customer_rating_given >= 4 ? 'text-emerald-600' : 'text-amber-600'}`}>
                            ★ {row.customer_rating_given}
                          </span>
                        : <span className="text-gray-300 text-xs">N/A</span>}
                    </td>
                    <td className="px-3 py-3 text-xs text-gray-600 whitespace-nowrap">NZD {row.fare_amount}</td>
                    <td className="px-3 py-3 text-center">
                      {(row.gps_failure || row.app_crash)
                        ? <span className="text-red-500 text-xs font-bold">⚠</span>
                        : <span className="text-gray-300 text-xs">—</span>}
                    </td>
                  </tr>
                ))}
                {paginated.length === 0 && (
                  <tr><td colSpan={12} className="text-center py-12 text-gray-400 text-sm">No records match your filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
            <p className="text-xs text-gray-500">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-3 py-1.5 text-xs rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                ‹ Prev
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                const pg = i + 1
                return (
                  <button key={pg} onClick={() => setPage(pg)}
                    className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${pg === page ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-200 hover:bg-gray-100'}`}>
                    {pg}
                  </button>
                )
              })}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="px-3 py-1.5 text-xs rounded-lg border border-gray-200 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                Next ›
              </button>
            </div>
          </div>
        </div>

        {/* Stats sidebar */}
        <div className="w-52 space-y-4 shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Dataset Schema</p>
            <div className="space-y-1.5 text-xs">
              {[
                { label: 'Total Columns', val: '46' },
                { label: 'Numerical', val: '22' },
                { label: 'Categorical', val: '14' },
                { label: 'Geospatial', val: '4' },
                { label: 'Temporal', val: '3' },
                { label: 'Boolean', val: '3' },
              ].map(s => (
                <div key={s.label} className="flex justify-between">
                  <span className="text-gray-500">{s.label}</span>
                  <span className="font-semibold text-gray-800">{s.val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Quick Stats</p>
            <div className="space-y-1.5 text-xs">
              {[
                { label: 'Avg Fare', val: 'NZD 18.2' },
                { label: 'Max Delay', val: '180 min*' },
                { label: 'Min Delay', val: '0 min' },
                { label: 'GPS Failures', val: '~4%' },
                { label: 'App Crashes', val: '~3%' },
                { label: 'Duplicates', val: '104 removed' },
              ].map(s => (
                <div key={s.label} className="flex justify-between">
                  <span className="text-gray-500">{s.label}</span>
                  <span className="font-semibold text-gray-800">{s.val}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2 italic">* outlier — capped at 15 min after preprocessing</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-800">
            <p className="font-semibold mb-1">File Info</p>
            <p className="font-mono">uber_rides_dataset.csv</p>
            <p className="text-blue-600 mt-1">1.68 MB · UTF-8</p>
            <p className="text-blue-500 mt-1">Generated: Feb 2026</p>
          </div>
        </div>
      </div>
    </div>
  )
}
