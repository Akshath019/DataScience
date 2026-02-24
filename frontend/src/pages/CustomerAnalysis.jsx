import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, ScatterChart, Scatter, ReferenceLine,
} from 'recharts'
import { customerProfiles, ratingDistribution, raterTypes, ratingVsDelay, summary } from '../data/mockData'

const TYPE_STYLE = {
  normal: 'bg-emerald-100 text-emerald-700',
  harsh: 'bg-red-100 text-red-700',
  lenient: 'bg-blue-100 text-blue-700',
}

export default function CustomerAnalysis() {
  return (
    <div className="space-y-6">
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Customers', value: summary.totalCustomers, color: 'text-blue-600', sub: 'Unique riders' },
          { label: 'Harsh Raters', value: summary.harshRaterCount, color: 'text-red-600', sub: '10% of base — flagged' },
          { label: 'Lenient Raters', value: 64, color: 'text-blue-500', sub: '8% of base' },
          { label: 'Avg Rating Given', value: '3.92 ★', color: 'text-amber-600', sub: 'Fleet average' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-3 gap-6">
        {/* Rating histogram */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Customer Rating Distribution</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">Most customers give 4–5 star ratings; harsh raters cluster at 1–2 stars</p>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={ratingDistribution} margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="range" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip formatter={(v) => [`${v.toLocaleString()} ratings`, 'Count']} />
              <Bar dataKey="count" name="Ratings" radius={[4, 4, 0, 0]}>
                {ratingDistribution.map((_, i) => (
                  <Cell key={i} fill={i <= 1 ? '#EF4444' : i <= 3 ? '#F59E0B' : '#3B82F6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Rater type pie */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Rater Type Breakdown</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-3">Isolation Forest anomaly detection</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={raterTypes} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={78}>
                {raterTypes.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v} customers`, n]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-2">
            {raterTypes.map(r => (
              <div key={r.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: r.color }} />
                  <span className="text-gray-600">{r.name}</span>
                </div>
                <span className="font-semibold">{r.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-2 gap-6">
        {/* Rating vs Delay Scatter */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <p className="text-sm font-semibold text-gray-900">Rating Given vs Driver Delay</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">Negative correlation: higher delay → lower rating (r ≈ −0.62)</p>
          <ResponsiveContainer width="100%" height={220}>
            <ScatterChart margin={{ left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="delay" name="Delay" unit=" min" tick={{ fontSize: 10 }} label={{ value: 'Delay (min)', position: 'insideBottom', offset: -2, fontSize: 10 }} />
              <YAxis dataKey="rating" name="Rating" domain={[1, 5]} tick={{ fontSize: 10 }} label={{ value: 'Rating', angle: -90, position: 'insideLeft', fontSize: 10 }} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(v, n) => [v, n === 'delay' ? 'Delay (min)' : 'Rating']} />
              <ReferenceLine x={5} stroke="#F59E0B" strokeDasharray="4 3" label={{ value: '5min threshold', fontSize: 9, fill: '#F59E0B' }} />
              <Scatter data={ratingVsDelay} fill="#3B82F6" fillOpacity={0.5} />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Harsh rater insight box */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex flex-col">
          <p className="text-sm font-semibold text-gray-900">Anomaly Detection Insights</p>
          <p className="text-xs text-gray-400 mt-0.5 mb-4">Isolation Forest + Z-score (|z| {'>'} 2.5) flags harsh raters</p>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { label: 'Detection Method', val: 'Isolation Forest' },
              { label: 'Contamination', val: '10%' },
              { label: 'Z-score Threshold', val: '|z| > 2.5' },
              { label: 'Precision', val: '83.1%' },
              { label: 'Recall', val: '78.4%' },
              { label: 'F1 Score', val: '0.806' },
            ].map(m => (
              <div key={m.label} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500">{m.label}</p>
                <p className="font-bold text-gray-800 text-sm mt-0.5">{m.val}</p>
              </div>
            ))}
          </div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 mt-auto">
            <p className="font-semibold mb-1">Key Finding</p>
            <p>80 customers consistently rate drivers {'<'} 2.5 stars even when delay is 0. These customers are flagged as unfair raters and their ratings are down-weighted in the driver score algorithm.</p>
          </div>
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-900">Customer Rating Profiles</p>
            <p className="text-xs text-gray-400 mt-0.5">Sorted by avg rating given — harsh raters at top</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Customer ID', 'Total Trips', 'Avg Rating Given', 'Rating Std Dev', 'Type', 'Anomaly Flag'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[...customerProfiles].sort((a, b) => a.avgRatingGiven - b.avgRatingGiven).map(c => (
                <tr key={c.id} className={`hover:bg-gray-50 transition-colors ${c.flagged ? 'bg-red-50/40' : ''}`}>
                  <td className="px-5 py-3 font-mono text-xs font-bold text-gray-700">{c.id}</td>
                  <td className="px-5 py-3 text-gray-800">{c.trips}</td>
                  <td className="px-5 py-3">
                    <span className={`font-bold ${c.avgRatingGiven <= 2 ? 'text-red-600' : c.avgRatingGiven >= 4.5 ? 'text-emerald-600' : 'text-gray-700'}`}>
                      {'★'.repeat(Math.round(c.avgRatingGiven))}{'☆'.repeat(5 - Math.round(c.avgRatingGiven))} {c.avgRatingGiven}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-600">σ = {c.ratingStd}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${TYPE_STYLE[c.type] ?? ''}`}>{c.type}</span>
                  </td>
                  <td className="px-5 py-3">
                    {c.flagged
                      ? <span className="inline-flex items-center gap-1 text-xs text-red-700 bg-red-100 px-2 py-0.5 rounded-full font-semibold">⚠ Flagged</span>
                      : <span className="text-xs text-gray-400">—</span>}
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
