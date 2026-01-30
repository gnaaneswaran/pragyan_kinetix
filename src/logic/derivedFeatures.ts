export function computeSSR(strain: number) {
  return strain / 1000
}

export function computeVEI(vibration: number) {
  return vibration * vibration
}

export function computeTSI(temperature: number) {
  return temperature / 100
}
