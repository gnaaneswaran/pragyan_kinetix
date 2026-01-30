type Risk = 'LOW' | 'MEDIUM' | 'HIGH'

type Props = {
  alert: Risk | null
  onAcknowledge: () => void
}

function Alerts({ alert, onAcknowledge }: Props) {
  if (!alert) return null

  return (
    <div className={`alert ${alert.toLowerCase()}`}>
      {alert === 'HIGH' &&
        'CRITICAL ALERT: Predicted barrel wear exceeds safe limits'}
      {alert === 'MEDIUM' &&
        'WARNING: Barrel wear approaching safe limits'}
      {alert === 'LOW' &&
        'System operating within safe limits'}

      <button onClick={onAcknowledge}>Acknowledge</button>
    </div>
  )
}

export default Alerts
