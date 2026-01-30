import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
} from 'recharts'

type WearPoint = {
  cycle: number
  wearIndex: number
}

type Props = {
  data: WearPoint[]
}

export default function WearChart({ data }: Props) {
  if (data.length === 0) return null

  return (
    <div className="card">
      <h3>Wear Index Trend</h3>

      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          {/* Risk Zones */}
          <ReferenceArea y1={0} y2={5000} fill="#16a34a" fillOpacity={0.15} />
          <ReferenceArea y1={5000} y2={15000} fill="#f59e0b" fillOpacity={0.15} />
          <ReferenceArea y1={15000} y2={200000} fill="#dc2626" fillOpacity={0.15} />

          <XAxis dataKey="cycle" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="wearIndex"
            stroke="#22c55e"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <div style={{ fontSize: '12px', marginTop: '8px', opacity: 0.8 }}>
        Green = Safe | Amber = Warning | Red = Critical
      </div>
    </div>
  )
}
