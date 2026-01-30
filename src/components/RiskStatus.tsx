type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH'

type Props = {
  wearIndex: number | null
  risk: RiskLevel | null
  onAcknowledge: () => void
}

export default function RiskStatus({ wearIndex, risk, onAcknowledge }: Props) {
  if (!risk || wearIndex === null) return null

  const color =
    risk === 'LOW' ? '#22c55e' : risk === 'MEDIUM' ? '#f59e0b' : '#dc2626'

  return (
    <div className="card">
      <h3>Risk Assessment</h3>

      <div>
        <strong>Wear Index:</strong> {Math.round(wearIndex)}
      </div>

      <div>
        <strong>Risk Level:</strong>{' '}
        <span style={{ color, fontWeight: 700 }}>{risk}</span>
      </div>

      {risk === 'HIGH' && (
        <div
          style={{
            marginTop: '16px',
            padding: '14px',
            borderRadius: '10px',
            background: '#7f1d1d',
            border: '1px solid #dc2626',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <strong>CRITICAL ALERT: Unsafe barrel wear detected</strong>
          <button onClick={onAcknowledge}>Acknowledge</button>
        </div>
      )}
    </div>
  )
}
