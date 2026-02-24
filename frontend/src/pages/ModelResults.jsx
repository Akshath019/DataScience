import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, ReferenceLine, Cell,
} from 'recharts'
import { regressionModels, classifierModels, featureImportance, confusionMatrix, actualVsPredicted, customerClusters } from '../data/mockData'

const TYPE_COLOR = { baseline: '#9CA3AF', tree: '#F59E0B', ensemble: '#3B82F6', boosting: '#8B5CF6', stacking: '#10B981' }

function MetricBadge({ value, max = 1, isRmse }) {
  const n = parseFloat(value)
  const good = isRmse ? n < 3 : n > 0.85
  const ok = isRmse ? n < 5 : n > 0.75
  const cls = good ? 'text-emerald-600 font-bold' : ok ? 'text-amber-600 font-semibold' : 'text-gray-600'
  return <span className={cls}>{value}</span>
}

export default function ModelResults() {
  const [tab, setTab] = useState('regression')

  const bestReg = regressionModels.reduce((b, m) => m.r2 > b.r2 ? m : b)
  const bestCls = classifierModels.reduce((b, m) => m.accuracy > b.accuracy ? m : b)

  const tabs = [
    { id: 'regression', label: 'Delay Prediction' },
    { id: 'classifier', label: 'Root Cause Classifier' },
    { id: 'customer', label: 'Customer Behavior' },
  ]

  return (
    <div className="space-y-6">
      {/* Tab header */}
      <div className="flex items-center gap-1 bg-white rounded-xl border border-gray-200 p-1 shadow-sm w-fit">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-5 py-2 text-sm font-medium rounded-lg transition-all ${tab === t.id ? 'bg-blue-600 text-white shadow' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ── REGRESSION TAB ── */}
      {tab === 'regression' && (
        <div className="space-y-6">
          {/* Best model highlight */}
          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl p-5 text-white shadow-lg flex items-center gap-6 flex-wrap">
            <div>
              <p className="text-emerald-100 text-xs font-medium">Best Performing Model</p>
              <p className="text-2xl font-bold mt-0.5">{bestReg.model}</p>
              <p className="text-emerald-200 text-xs mt-0.5">Stacking: RF + XGBoost + LightGBM → Ridge meta-learner</p>
            </div>
            <div className="flex gap-6 ml-auto">
              {[
                { label: 'RMSE', val: `${bestReg.rmse} min` },
                { label: 'MAE', val: `${bestReg.mae} min` },
                { label: 'R²', val: bestReg.r2 },
              ].map(m => (
                <div key={m.label} className="text-center">
                  <p className="text-2xl font-bold">{m.val}</p>
                  <p className="text-emerald-200 text-xs">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Model comparison table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-900">Model Comparison — Regression</p>
                <p className="text-xs text-gray-400 mt-0.5">5-fold CV · 70/15/15 train/val/test split</p>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {['Model', 'Type', 'RMSE↓', 'MAE↓', 'R²↑'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {regressionModels.map(m => (
                    <tr key={m.model} className={`hover:bg-gray-50 ${m.type === 'stacking' ? 'bg-emerald-50/60' : ''}`}>
                      <td className="px-4 py-3 text-xs font-semibold text-gray-800">{m.model}</td>
                      <td className="px-4 py-3">
                        <span className="w-2 h-2 rounded-full inline-block mr-1" style={{ background: TYPE_COLOR[m.type] }} />
                        <span className="text-xs capitalize text-gray-500">{m.type}</span>
                      </td>
                      <td className="px-4 py-3"><MetricBadge value={m.rmse} isRmse /></td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{m.mae}</td>
                      <td className="px-4 py-3"><MetricBadge value={m.r2} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Actual vs Predicted */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <p className="text-sm font-semibold text-gray-900">Actual vs Predicted Delay</p>
              <p className="text-xs text-gray-400 mt-0.5 mb-4">Points near the diagonal = accurate predictions</p>
              <ResponsiveContainer width="100%" height={250}>
                <ScatterChart margin={{ left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis dataKey="actual" name="Actual" unit="m" tick={{ fontSize: 10 }} label={{ value: 'Actual (min)', position: 'insideBottom', offset: -2, fontSize: 10 }} />
                  <YAxis dataKey="predicted" name="Predicted" unit="m" tick={{ fontSize: 10 }} label={{ value: 'Predicted', angle: -90, position: 'insideLeft', fontSize: 10 }} />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(v, n) => [`${v} min`, n === 'actual' ? 'Actual' : 'Predicted']} />
                  <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 15, y: 15 }]} stroke="#10B981" strokeDasharray="5 3" label={{ value: 'Perfect', fontSize: 9, fill: '#10B981' }} />
                  <Scatter data={actualVsPredicted} fill="#3B82F6" fillOpacity={0.55} />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ── CLASSIFIER TAB ── */}
      {tab === 'classifier' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-5 text-white shadow-lg flex items-center gap-6 flex-wrap">
            <div>
              <p className="text-purple-100 text-xs font-medium">Best Root Cause Classifier</p>
              <p className="text-2xl font-bold mt-0.5">{bestCls.model}</p>
              <p className="text-purple-200 text-xs mt-0.5">5-class: traffic · lethargy · technical · weather · other</p>
            </div>
            <div className="flex gap-6 ml-auto">
              {[
                { label: 'Accuracy', val: `${(bestCls.accuracy * 100).toFixed(1)}%` },
                { label: 'F1 Score', val: bestCls.f1 },
                { label: 'AUC-ROC', val: bestCls.auc },
              ].map(m => (
                <div key={m.label} className="text-center">
                  <p className="text-2xl font-bold">{m.val}</p>
                  <p className="text-purple-200 text-xs">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Classifier comparison */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-900">Classifier Comparison</p>
              </div>
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {['Model', 'Accuracy', 'F1', 'Precision', 'Recall', 'AUC'].map(h => (
                      <th key={h} className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {classifierModels.map(m => (
                    <tr key={m.model} className={`hover:bg-gray-50 ${m.model === bestCls.model ? 'bg-purple-50/60' : ''}`}>
                      <td className="px-3 py-3 text-xs font-semibold text-gray-800">{m.model}</td>
                      <td className="px-3 py-3"><MetricBadge value={(m.accuracy * 100).toFixed(1) + '%'} /></td>
                      <td className="px-3 py-3 text-xs text-gray-600">{m.f1}</td>
                      <td className="px-3 py-3 text-xs text-gray-600">{m.precision}</td>
                      <td className="px-3 py-3 text-xs text-gray-600">{m.recall}</td>
                      <td className="px-3 py-3 text-xs text-gray-600">{m.auc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Feature Importance */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
              <p className="text-sm font-semibold text-gray-900 mb-3">Feature Importance (SHAP — LightGBM)</p>
              <ResponsiveContainer width="100%" height={270}>
                <BarChart data={featureImportance} layout="vertical" margin={{ left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  <XAxis type="number" tick={{ fontSize: 9 }} unit="%" />
                  <YAxis dataKey="feature" type="category" tick={{ fontSize: 9 }} width={150} />
                  <Tooltip formatter={(v) => [`${v}%`, 'Importance']} />
                  <Bar dataKey="importance" name="SHAP Importance" radius={[0, 4, 4, 0]}>
                    {featureImportance.map((_, i) => (
                      <Cell key={i} fill={`hsl(${220 - i * 12}, 80%, ${55 + i * 2}%)`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Confusion Matrix */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <p className="text-sm font-semibold text-gray-900 mb-1">Confusion Matrix — LightGBM Classifier</p>
            <p className="text-xs text-gray-400 mb-5">Diagonal = correct predictions. Off-diagonal = misclassifications.</p>
            <div className="overflow-x-auto">
              <table className="text-xs border-collapse mx-auto">
                <thead>
                  <tr>
                    <th className="p-2 text-gray-500 font-normal" />
                    {confusionMatrix.classes.map(c => (
                      <th key={c} className="p-2 text-center font-semibold text-gray-700 text-xs w-24">Pred: {c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {confusionMatrix.matrix.map((row, ri) => {
                    const rowTotal = row.reduce((s, v) => s + v, 0)
                    return (
                      <tr key={ri}>
                        <td className="p-2 text-right font-semibold text-gray-700 pr-4 text-xs w-28">True: {confusionMatrix.classes[ri]}</td>
                        {row.map((val, ci) => {
                          const pct = (val / rowTotal)
                          const isCorrect = ri === ci
                          return (
                            <td key={ci} className="p-1 text-center" style={{ width: 96 }}>
                              <div className="rounded-lg py-3 font-bold" style={{
                                background: isCorrect ? `rgba(16,185,129,${0.2 + pct * 0.7})` : pct > 0.05 ? `rgba(239,68,68,${pct * 0.8})` : '#F9FAFB',
                                color: isCorrect ? '#065F46' : pct > 0.05 ? '#7F1D1D' : '#6B7280',
                              }}>
                                {val}
                                <div className="text-xs font-normal opacity-70">{(pct * 100).toFixed(0)}%</div>
                              </div>
                            </td>
                          )
                        })}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── CUSTOMER BEHAVIOR TAB ── */}
      {tab === 'customer' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Cluster cards */}
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-3">K-Means Customer Clusters</p>
              <div className="space-y-3">
                {customerClusters.map(cl => (
                  <div key={cl.cluster} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ background: cl.color }} />
                      <p className="font-semibold text-gray-800 text-sm">{cl.cluster}</p>
                      <span className="ml-auto text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{cl.size} customers</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div className="bg-gray-50 rounded-lg p-2 text-center">
                        <p className="text-gray-500">Avg Rating</p>
                        <p className="font-bold text-gray-800 mt-0.5">★ {cl.avgRating}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2 text-center">
                        <p className="text-gray-500">Std Dev</p>
                        <p className="font-bold text-gray-800 mt-0.5">σ {cl.std}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2 text-center">
                        <p className="text-gray-500">Anomaly Score</p>
                        <p className={`font-bold mt-0.5 ${cl.anomalyScore > 0.7 ? 'text-red-600' : cl.anomalyScore > 0.3 ? 'text-amber-600' : 'text-emerald-600'}`}>
                          {cl.anomalyScore}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Anomaly detection info */}
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                <p className="text-sm font-semibold text-gray-900 mb-4">Isolation Forest Results</p>
                <div className="space-y-3">
                  {[
                    { label: 'Estimators', val: '100' },
                    { label: 'Contamination', val: '0.10 (10%)' },
                    { label: 'Max Samples', val: 'auto' },
                    { label: 'Anomalies Detected', val: '80 customers' },
                    { label: 'Precision', val: '83.1%' },
                    { label: 'Recall', val: '78.4%' },
                  ].map(m => (
                    <div key={m.label} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
                      <span className="text-xs text-gray-500">{m.label}</span>
                      <span className="text-xs font-semibold text-gray-800">{m.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                <p className="text-sm font-semibold text-gray-900 mb-3">LOF (Local Outlier Factor)</p>
                <div className="space-y-3">
                  {[
                    { label: 'Neighbors (k)', val: '20' },
                    { label: 'Metric', val: 'Euclidean' },
                    { label: 'Novelty', val: 'True' },
                    { label: 'Agreement with IF', val: '88.2%' },
                  ].map(m => (
                    <div key={m.label} className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
                      <span className="text-xs text-gray-500">{m.label}</span>
                      <span className="text-xs font-semibold text-gray-800">{m.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800">
                <p className="font-semibold mb-1">Recommendation</p>
                <p>Harsh raters (anomaly score {'>'} 0.7) should have their ratings down-weighted by 40% in driver performance calculations. This prevents unfair penalisation of drivers due to biased customers.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
