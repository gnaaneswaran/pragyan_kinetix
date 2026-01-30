import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'

type Props = {
  history: {
    cycle: number
    wear: number
    risk: string
  }[]
}

export default function WearTrendChart({ history }: Props) {
  if (history.length === 0) {
    return (
      <div className="card">
        <h3>Wear Trend</h3>
        <div>No data yet</div>
      </div>
    )
  }

  return (
    <div className="card">
      <h3>Wear Trend (Wear Index vs Cycle)</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={history}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="cycle" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="wear"
            stroke="#58a6ff"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
