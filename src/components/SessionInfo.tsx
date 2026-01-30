type Props = {
  operator: string
  testId: string
  startTime: string
  mode: 'MANUAL' | 'SIMULATED'
  cycleCount: number
  onOperatorChange: (v: string) => void
  onTestIdChange: (v: string) => void
}

export default function SessionInfo({
  operator,
  testId,
  startTime,
  mode,
  cycleCount,
  onOperatorChange,
  onTestIdChange,
}: Props) {
  return (
    <div className="card">
      <h3>Test Session</h3>

      <label>
        Operator
        <input
          type="text"
          value={operator}
          onChange={(e) => onOperatorChange(e.target.value)}
        />
      </label>

      <label>
        Test ID
        <input
          type="text"
          value={testId}
          onChange={(e) => onTestIdChange(e.target.value)}
        />
      </label>

      <div><strong>Start Time:</strong> {startTime}</div>
      <div><strong>Mode:</strong> {mode}</div>
      <div><strong>Recorded Cycles:</strong> {cycleCount}</div>
    </div>
  )
}
