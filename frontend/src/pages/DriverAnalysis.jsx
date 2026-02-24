import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar,
} from 'recharts'
import { driverProfiles, lethargicShiftTrend, delayByExperience, summary } from '../data/mockData'

const STATUS = {
  excellent: 'bg-emerald-100 text-emerald-700',
  good: 'bg-blue-100 text-blue-700',
  warning: 'bg-amber-100 text-amber-700',
  flagged: 'bg-red-100 text-red-700',
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg px-3 py-2 text-xs">
      <p className="font-semibold text-gray-700 mb-1">Trip #{label}</p>
      {payload.map(p => <p key={p.name} style={{ color: p.color }}>{p.name}: <strong>{p.value} min</strong></p>)}
    </div>
  )
}

export default function DriverAnalysis() {
  const flagged = driverProfiles.filter(d => d.status === 'flagged')

  return (
    <div className="space-y-6">
      {/* Summary strip */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Drivers', value: summary.totalDrivers, sub: 'Active on platform', color: 'text-blue-600' },
          { label: 'Lethargic', value: summary.lethargicDriverCount, sub: `${((summary.lethargicDriverCount / summary.totalDrivers) * 100).toFixed(0)}% of fleet`, color: 'text-red-600' },
          { label: 'Flagged', value: flagged.length, sub: 'Needs intervention', color: 'text-orange-600' },
          { label: 'Avg Driver Rating', value: summary.avgDriverRating, sub: 'Fleet average', color: 'text-emerald-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Flagged driver alert cards */}
      <div>
        <p className="text-sm font-semibold text-gray-900 mb-3">Flagged Drivers — Intervention Required</p>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {flagged.map(d => (
            <div key={d.id} className="bg-white border border-red-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-mono font-bold text-sm text-gray-800">{d.id}</p>
                  <p className="text-xs text-gray-500">{d.city}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">Flagged</span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Avg Delay</span>
                  <span className="font-bold text-red-600">{d.avgDelay} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Consistency</span>
                  <span className="font-medium text-red-500">{(d.consistencyScore * 100).toFixed(0)}% (low)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Acceptance</span>
                  <span className="font-medium">{(d.acceptanceRate * 100).toFixed(0)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Rating</span>
                  <span className="font-medium text-amber-600">★ {d.rating}</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-100">
                <p className="text-xs text-red-600 font-medium">↑ Delay increases across shift — lethargy pattern detected</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Lethargy Trend */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Delay Escalation Within Shift</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">Lethargic drivers show monotonically increasing delay per trip</p>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={lethargicShiftTrend} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="trip" tick={{ fontSize: 10 }} label={{ value: 'Trip # in Shift', position: 'insideBottom', offset: -2, fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} unit="m" />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
              <Line type="monotone" dataKey="flaggedA" name="DRV_0001 (lethargic)" stroke="#EF4444" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="flaggedB" name="DRV_0045 (lethargic)" stroke="#F97316" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="normal" name="DRV_0088 (normal)" stroke="#10B981" strokeWidth={2} dot={false} strokeDasharray="5 3" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Delay by Experience */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Avg Delay by Driver Experience</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">New drivers ({'<'}6 months) average 7.8 min delay</p>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={delayByExperience} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis type="number" tick={{ fontSize: 10 }} unit="m" />
              <YAxis dataKey="bucket" type="category" tick={{ fontSize: 10 }} width={90} />
              <Tooltip formatter={(v) => [`${v} min`, 'Avg Delay']} />
              <Bar dataKey="avgDelay" name="Avg Delay" fill="#3B82F6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Driver performance table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">Driver Performance Scorecards</p>
            <p className="text-xs text-gray-400 mt-0.5">Sorted by avg delay — flagged drivers highlighted</p>
          </div>
          <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">{driverProfiles.length} drivers shown</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Driver ID', 'City', 'Total Trips', 'Rating', 'Avg Delay', 'Consistency', 'Acceptance', 'Experience', 'Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[...driverProfiles].sort((a, b) => b.avgDelay - a.avgDelay).map(d => (
                <tr key={d.id} className={`hover:bg-gray-50 transition-colors ${d.lethargic ? 'bg-red-50/40' : ''}`}>
                  <td className="px-4 py-3 font-mono text-xs font-bold text-gray-700">{d.id}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{d.city}</td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{d.trips}</td>
                  <td className="px-4 py-3">
                    <span className="text-amber-600 font-semibold">★ {d.rating}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`font-bold ${d.avgDelay > 7 ? 'text-red-600' : d.avgDelay > 4 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {d.avgDelay} min
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${d.consistencyScore * 100}%`, background: d.consistencyScore > 0.6 ? '#10B981' : d.consistencyScore > 0.35 ? '#F59E0B' : '#EF4444' }} />
                      </div>
                      <span className="text-xs text-gray-500">{(d.consistencyScore * 100).toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{(d.acceptanceRate * 100).toFixed(0)}%</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{d.experienceMonths} mo</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${STATUS[d.status]}`}>
                      {d.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
