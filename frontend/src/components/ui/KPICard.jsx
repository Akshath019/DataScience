const colorMap = {
  blue: { bg: 'bg-blue-50', icon: 'text-blue-600', ring: 'bg-blue-100', val: 'text-blue-600' },
  amber: { bg: 'bg-amber-50', icon: 'text-amber-600', ring: 'bg-amber-100', val: 'text-amber-600' },
  red: { bg: 'bg-red-50', icon: 'text-red-600', ring: 'bg-red-100', val: 'text-red-600' },
  purple: { bg: 'bg-purple-50', icon: 'text-purple-600', ring: 'bg-purple-100', val: 'text-purple-600' },
  green: { bg: 'bg-emerald-50', icon: 'text-emerald-600', ring: 'bg-emerald-100', val: 'text-emerald-600' },
}

export default function KPICard({ title, value, subtitle, icon: Icon, color = 'blue', trend, trendUp }) {
  const c = colorMap[color] ?? colorMap.blue
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${c.val}`}>{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-xl ${c.ring} ${c.icon} flex items-center justify-center shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-500">{subtitle}</span>
        {trend && (
          <span className={`font-medium ${trendUp === true ? 'text-red-500' : trendUp === false ? 'text-emerald-500' : 'text-gray-500'}`}>
            {trend}
          </span>
        )}
      </div>
    </div>
  )
}
