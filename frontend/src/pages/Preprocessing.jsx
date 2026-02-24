import { pipelineStages, missingValueFeatures, summary } from '../data/mockData'

const PATTERN_STYLE = {
  MCAR: 'bg-blue-100 text-blue-700',
  MAR: 'bg-amber-100 text-amber-700',
  MNAR: 'bg-red-100 text-red-700',
}
const QUALITY_STYLE = {
  Excellent: 'text-emerald-600 font-semibold',
  Good: 'text-blue-600 font-semibold',
  Fair: 'text-amber-600',
  'Model B': 'text-purple-600 italic',
}
const TYPE_STYLE = {
  Geospatial: 'bg-purple-100 text-purple-700',
  Numerical: 'bg-blue-100 text-blue-700',
  Categorical: 'bg-emerald-100 text-emerald-700',
}

function StageCard({ stage, index }) {
  const icons = {
    copy: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
    ),
    search: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    'map-pin': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
      </svg>
    ),
    hash: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <line x1="4" y1="9" x2="20" y2="9" /><line x1="4" y1="15" x2="20" y2="15" />
        <line x1="10" y1="3" x2="8" y2="21" /><line x1="16" y1="3" x2="14" y2="21" />
      </svg>
    ),
    tag: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
    'alert-triangle': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    'check-circle': (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          {icons[stage.icon]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-gray-400">STAGE {index + 1}</span>
            <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-semibold">
              ✓ {stage.status}
            </span>
            <span className="text-xs text-gray-400 ml-auto">{stage.duration}</span>
          </div>
          <p className="font-semibold text-gray-900 text-sm mt-1">{stage.name}</p>
          <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{stage.description}</p>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {stage.stats.map(s => (
              <div key={s.label} className="bg-gray-50 rounded-lg px-3 py-2">
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className="font-bold text-gray-800 text-sm">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Preprocessing() {
  const before = summary.dataQualityBefore
  const after = summary.dataQualityAfter

  return (
    <div className="space-y-6">
      {/* Quality score banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-blue-100 text-sm font-medium">Data Quality Score</p>
            <p className="text-4xl font-bold mt-1">{before}% <span className="text-2xl text-blue-300">→</span> {after}%</p>
            <p className="text-blue-200 text-xs mt-1">Before preprocessing → After 7-stage pipeline</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Rows In', value: '5,304' },
              { label: 'Rows Out', value: '5,200' },
              { label: 'Values Imputed', value: '15,796' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold">{s.value}</p>
                <p className="text-blue-200 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-blue-200 mb-1">
            <span>Before: {before}%</span><span>After: {after}%</span>
          </div>
          <div className="relative w-full bg-blue-800 rounded-full h-3">
            <div className="absolute inset-y-0 left-0 bg-blue-300 rounded-full" style={{ width: `${before}%` }} />
            <div className="absolute inset-y-0 left-0 bg-white rounded-full transition-all" style={{ width: `${after}%`, opacity: 0.9 }} />
          </div>
        </div>
      </div>

      {/* Pipeline stages */}
      <div>
        <p className="text-sm font-semibold text-gray-900 mb-3">Pipeline Stages</p>
        <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
          {pipelineStages.map((stage, i) => <StageCard key={stage.id} stage={stage} index={i} />)}
        </div>
      </div>

      {/* Missing value table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <p className="text-sm font-semibold text-gray-900">Missing Value Analysis — Feature-level Detail</p>
          <p className="text-xs text-gray-400 mt-0.5">
            Pattern: MCAR = Missing Completely At Random · MAR = Missing At Random · MNAR = Missing Not At Random
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['Feature', 'Type', '% Missing', 'Pattern', 'Action Taken', 'Method', 'Quality'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[...missingValueFeatures].sort((a, b) => b.pct - a.pct).map(f => (
                <tr key={f.feature} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-700 font-medium">{f.feature}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${TYPE_STYLE[f.type] ?? ''}`}>{f.type}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-1.5">
                        <div className="h-1.5 rounded-full" style={{ width: `${Math.min(f.pct, 100)}%`, background: f.pct > 20 ? '#EF4444' : f.pct > 10 ? '#F59E0B' : '#3B82F6' }} />
                      </div>
                      <span className="text-xs font-semibold text-gray-700">{f.pct}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${PATTERN_STYLE[f.pattern] ?? ''}`}>{f.pattern}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-600">{f.action}</td>
                  <td className="px-4 py-3 text-xs text-gray-600 font-medium">{f.method}</td>
                  <td className="px-4 py-3 text-xs"><span className={QUALITY_STYLE[f.quality] ?? 'text-gray-500'}>{f.quality}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Encoding summary */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <p className="text-sm font-semibold text-gray-900 mb-4">Encoding Strategy Applied</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { method: 'Label Encoding', features: 'delay_category, traffic_level, weather_condition', reason: 'Ordinal categories with natural order', color: 'border-blue-200 bg-blue-50' },
            { method: 'One-Hot Encoding', features: 'vehicle_type, device_os, payment_type', reason: 'Nominal categories — no ordinal relationship', color: 'border-purple-200 bg-purple-50' },
            { method: 'Target Encoding', features: 'city, zone_id', reason: 'High-cardinality features — reduces dimensionality', color: 'border-amber-200 bg-amber-50' },
            { method: 'Binary (as-is)', features: 'gps_failure, app_crash, network_issue, is_peak_hour', reason: 'Already boolean — no encoding needed', color: 'border-emerald-200 bg-emerald-50' },
          ].map(e => (
            <div key={e.method} className={`rounded-xl border p-4 ${e.color}`}>
              <p className="font-semibold text-gray-800 text-xs mb-2">{e.method}</p>
              <p className="text-xs text-gray-600 font-mono mb-2">{e.features}</p>
              <p className="text-xs text-gray-500 italic">{e.reason}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
