export function computeWearIndex(
  temperature: number,
  strain: number,
  vibration: number
) {
  return Math.round(temperature * strain * vibration)
}

export function classifyRisk(wear: number) {
  if (wear > 1_000_000) return 'HIGH'
  if (wear > 300_000) return 'MODERATE'
  return 'LOW'
}
