import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area, LineChart, Line,
} from 'recharts'
import KPICard from '../components/ui/KPICard'
import { summary, hourlyDelay, rootCauses, monthlyTrend, cityStats, flaggedTrips } from '../data/mockData'

function CarIcon(p) {
  return (
    <svg {...p} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M5 17H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14l4 4v4a2 2 0 0 1-2 2h-2" />
      <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
    </svg>
  )
}
function ClockIcon(p) {
  return (
    <svg {...p} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
function AlertIcon(p) {
  return (
    <svg {...p} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}
function ThumbsDownIcon(p) {
  return (
    <svg {...p} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3z" />
      <path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" />
    </svg>
  )
}

const DELAY_COLORS = { none: 'bg-emerald-100 text-emerald-700', low: 'bg-blue-100 text-blue-700', medium: 'bg-amber-100 text-amber-700', high: 'bg-orange-100 text-orange-700', severe: 'bg-red-100 text-red-700' }
const CAUSE_COLORS = { driver_lethargy: 'bg-red-100 text-red-700', technical_issue: 'bg-purple-100 text-purple-700', traffic: 'bg-amber-100 text-amber-700', weather: 'bg-blue-100 text-blue-700', other: 'bg-gray-100 text-gray-600' }

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2 text-xs">
      <p className="font-semibold text-gray-700 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Trips" value="5,304" subtitle="Across 5 NZ cities" icon={CarIcon} color="blue" trend="+12.3% vs prev" trendUp={false} />
        <KPICard title="Avg Arrival Delay" value="4.2 min" subtitle="45% trips delayed" icon={ClockIcon} color="amber" trend="+0.3 min vs prev" trendUp={true} />
        <KPICard title="Lethargic Drivers" value="18" subtitle="15% of 120 drivers" icon={AlertIcon} color="red" trend="2 newly flagged" trendUp={true} />
        <KPICard title="Harsh Raters" value="80" subtitle="10% of 800 customers" icon={ThumbsDownIcon} color="purple" trend="Consistent pattern" trendUp={null} />
      </div>

      {/* Row 1 charts */}
      <div className="grid grid-cols-3 gap-6">
        {/* Hourly Delay Bar */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Average Delay by Hour of Day</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">Peak hours 7–9am and 5–7pm show highest delays</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={hourlyDelay} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="hour" tick={{ fontSize: 9 }} />
              <YAxis tick={{ fontSize: 10 }} unit="m" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avgDelay" name="Avg Delay (min)" fill="#3B82F6" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Root Cause Pie */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Root Cause Distribution</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-3">Classified delay causes (45% trips)</p>
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie data={rootCauses} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={78}>
                {rootCauses.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v} trips`, n]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {rootCauses.map(c => (
              <div key={c.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: c.color }} />
                  <span className="text-gray-600">{c.name}</span>
                </div>
                <span className="font-semibold text-gray-800">{c.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 charts */}
      <div className="grid grid-cols-3 gap-6">
        {/* Monthly Trend Area */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Monthly Delay Trend — 2022</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">
            <span className="inline-block w-3 border-t-2 border-blue-500 mr-1 align-middle"></span>Avg Delay &nbsp;
            <span className="inline-block w-3 border-t-2 border-dashed border-red-400 mr-1 align-middle"></span>Lethargy Cases
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyTrend} margin={{ left: -10 }}>
              <defs>
                <linearGradient id="dg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 10 }} unit="m" />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area yAxisId="left" type="monotone" dataKey="avgDelay" name="Avg Delay (min)" stroke="#3B82F6" fill="url(#dg)" strokeWidth={2} dot={false} />
              <Line yAxisId="right" type="monotone" dataKey="lethargyCases" name="Lethargy Cases" stroke="#EF4444" strokeDasharray="4 3" dot={false} strokeWidth={1.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* City stats */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Avg Delay by City</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-5">Auckland leads with highest delay</p>
          <div className="space-y-4">
            {cityStats.map(c => (
              <div key={c.city}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-700 font-medium">{c.city}</span>
                  <span className="font-semibold" style={{ color: c.color }}>{c.avgDelay} min</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="h-2 rounded-full transition-all" style={{ width: `${(c.avgDelay / 6) * 100}%`, backgroundColor: c.color }} />
                </div>
                <p className="text-xs text-gray-400 mt-0.5">{c.trips.toLocaleString()} trips</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Flagged Trips */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <p className="text-sm font-semibold text-gray-900">Recent Flagged Trips</p>
          <p className="text-xs text-gray-400 mt-0.5">Trips with delay {'>'} 3 min or critical root causes</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left">
                {['Trip ID', 'Driver', 'City', 'Vehicle', 'Delay', 'Category', 'Root Cause', 'Rating', 'Fare'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {flaggedTrips.map(row => (
                <tr key={row.trip_id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-500">{row.trip_id}</td>
                  <td className="px-4 py-3 text-gray-700 font-medium">{row.driver_id}</td>
                  <td className="px-4 py-3 text-gray-600">{row.city}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{row.vehicle_type}</td>
                  <td className="px-4 py-3 font-bold text-orange-600">{row.delay_minutes} m</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${DELAY_COLORS[row.delay_category] ?? ''}`}>
                      {row.delay_category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${CAUSE_COLORS[row.delay_reason] ?? 'bg-gray-100 text-gray-500'}`}>
                      {row.delay_reason || '—'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {row.customer_rating_given != null
                      ? <span className={`font-semibold text-sm ${row.customer_rating_given <= 2 ? 'text-red-600' : row.customer_rating_given >= 4 ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {'★'.repeat(Math.round(row.customer_rating_given))}{'☆'.repeat(5 - Math.round(row.customer_rating_given))} {row.customer_rating_given}
                        </span>
                      : <span className="text-gray-400 text-xs italic">Unrated</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-700 font-medium">NZD {row.fare_amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
