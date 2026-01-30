import {
  evaluateTemperature,
  evaluateStrain,
  evaluateVibration,
} from '../logic/sensorHealth'

type Props = {
  mode: 'MANUAL' | 'SIMULATED'
  temperature: number | ''
  strain: number | ''
  vibration: number | ''
  onTemperatureChange: (v: number) => void
  onStrainChange: (v: number) => void
  onVibrationChange: (v: number) => void
  onRecord: () => void
}

function color(s: string) {
  if (s === 'OK') return '#22c55e'
  if (s === 'WARNING') return '#f59e0b'
  return '#dc2626'
}

export default function SensorInputs(props: Props) {
  const { temperature, strain, vibration, mode } = props

  const t = typeof temperature === 'number' ? evaluateTemperature(temperature) : null
  const s = typeof strain === 'number' ? evaluateStrain(strain) : null
  const v = typeof vibration === 'number' ? evaluateVibration(vibration) : null

  const fault = t === 'FAULT' || s === 'FAULT' || v === 'FAULT'

  return (
    <div className="card">
      <h3>Sensor Inputs</h3>

      {['Temperature', 'Strain', 'Vibration'].map((label, i) => {
        const value = [temperature, strain, vibration][i]
        const setter = [
          props.onTemperatureChange,
          props.onStrainChange,
          props.onVibrationChange,
        ][i]
        const status = [t, s, v][i]

        return (
          <label key={label}>
            {label}
            <input
              type="number"
              value={value}
              disabled={mode === 'SIMULATED'}
              onChange={(e) => setter(Number(e.target.value))}
            />
            {status && <span style={{ color: color(status) }}>{status}</span>}
          </label>
        )
      })}

      <button onClick={props.onRecord} disabled={fault}>
        {fault ? 'Sensor Fault' : 'Record Cycle'}
      </button>
    </div>
  )
}
