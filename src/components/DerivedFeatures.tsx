import { computeSSR, computeVEI, computeTSI } from '../logic/derivedFeatures'

type Props = {
  temperature: number | ''
  strain: number | ''
  vibration: number | ''
}

export default function DerivedFeatures(p: Props) {
  if (
    typeof p.temperature !== 'number' ||
    typeof p.strain !== 'number' ||
    typeof p.vibration !== 'number'
  ) {
    return <div className="card">Derived Features: --</div>
  }

  return (
    <div className="card">
      <h3>Derived Physical Features</h3>
      <div>Stress–Strain Ratio: {computeSSR(p.strain).toFixed(2)}</div>
      <div>Vibration Energy Index: {computeVEI(p.vibration).toFixed(2)}</div>
      <div>Thermal Severity Index: {computeTSI(p.temperature).toFixed(2)}</div>
    </div>
  )
}
