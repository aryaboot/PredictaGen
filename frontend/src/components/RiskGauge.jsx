import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

const RiskGauge = ({ value }) => {
  const data = [
    { name: 'Risk', value: value, fill: getRiskColor(value) },
    { name: 'Remaining', value: 100 - value, fill: '#e5e7eb' }
  ]

  return (
    <div className="w-full" style={{ height: '200px' }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="90%"
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="text-center -mt-16">
        <div className="text-lg font-semibold text-gray-700">
          {value.toFixed(1)}%
        </div>
        <div className="text-sm text-gray-500">Predicted</div>
      </div>
    </div>
  )
}

const getRiskColor = (value) => {
  if (value <= 20) return '#10b981' // green
  if (value <= 50) return '#eab308' // yellow
  if (value <= 80) return '#f97316' // orange
  return '#ef4444' // red
}

export default RiskGauge

