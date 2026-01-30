export type SensorStatus = 'OK' | 'WARNING' | 'FAULT'

export function evaluateTemperature(v: number): SensorStatus {
  if (v < 0 || v > 600) return 'FAULT'
  if (v > 400) return 'WARNING'
  return 'OK'
}

export function evaluateStrain(v: number): SensorStatus {
  if (v < 0 || v > 8000) return 'FAULT'
  if (v > 5000) return 'WARNING'
  return 'OK'
}

export function evaluateVibration(v: number): SensorStatus {
  if (v < 0 || v > 10) return 'FAULT'
  if (v > 5) return 'WARNING'
  return 'OK'
}
