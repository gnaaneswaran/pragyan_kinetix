type Props = {
  temperature: number | ''
  strain: number | ''
  vibration: number | ''
}

export default function MonitoredParameters(p: Props) {
  return (
    <div className="card">
      <h3>Monitored Parameters</h3>
      <div>Temperature: {p.temperature || '--'} °C</div>
      <div>Strain: {p.strain || '--'} µε</div>
      <div>Vibration: {p.vibration || '--'} g</div>
    </div>
  )
}
