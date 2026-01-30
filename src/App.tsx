import { useEffect, useState } from 'react'
import './App.css'

import SensorInputs from './components/SensorInputs'
import MonitoredParameters from './components/MonitoredParameters'
import DerivedFeatures from './components/DerivedFeatures'
import SessionInfo from './components/SessionInfo'
import WearTrendChart from './components/WearTrendChart'
import RiskStatus from './components/RiskStatus'

import { computeWearIndex } from './logic/wear'

type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH'

type HistoryItem = {
  cycle: number
  wear: number
  risk: RiskLevel
}

export default function App() {
  // ---------- SESSION ----------
  const [operator, setOperator] = useState(
    localStorage.getItem('operator') || ''
  )
  const [testId, setTestId] = useState(
    localStorage.getItem('testId') || ''
  )
  const [startTime] = useState(
    localStorage.getItem('startTime') ||
      new Date().toLocaleString()
  )

  // ---------- SENSOR STATE ----------
  const [temperature, setTemperature] = useState<number | ''>('')
  const [strain, setStrain] = useState<number | ''>('')
  const [vibration, setVibration] = useState<number | ''>('')

  // ---------- MODE ----------
  const [mode, setMode] = useState<'MANUAL' | 'SIMULATED'>(
    (localStorage.getItem('mode') as any) || 'MANUAL'
  )

  // ---------- DATA ----------
  const [cycle, setCycle] = useState(1)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [latestWear, setLatestWear] = useState<number | null>(null)
  const [latestRisk, setLatestRisk] = useState<RiskLevel | null>(null)

  // ---------- PERSIST SESSION ----------
  useEffect(() => {
    localStorage.setItem('operator', operator)
    localStorage.setItem('testId', testId)
    localStorage.setItem('startTime', startTime)
    localStorage.setItem('mode', mode)
  }, [operator, testId, startTime, mode])

  // ---------- SIMULATED STREAM ----------
  useEffect(() => {
    if (mode !== 'SIMULATED') return

    const id = setInterval(() => {
      setTemperature(200 + Math.random() * 200)
      setStrain(1000 + Math.random() * 4000)
      setVibration(1 + Math.random() * 4)
    }, 1000)

    return () => clearInterval(id)
  }, [mode])

  // ---------- RECORD ----------
  function recordCycle() {
    if (
      typeof temperature !== 'number' ||
      typeof strain !== 'number' ||
      typeof vibration !== 'number'
    )
      return

    const wear = computeWearIndex(
      temperature,
      strain,
      vibration
    )

    let risk: RiskLevel = 'LOW'
    if (wear > 1_000_000) risk = 'HIGH'
    else if (wear > 500_000) risk = 'MEDIUM'

    setLatestWear(wear)
    setLatestRisk(risk)

    setHistory([...history, { cycle, wear, risk }])
    setCycle(cycle + 1)
  }

  return (
    <div className="app-container">
      <h1>Gun Barrel Wear Monitoring</h1>
      <p>Sensor-driven wear prediction dashboard</p>

      {/* SESSION CONTEXT */}
      <SessionInfo
        operator={operator}
        testId={testId}
        startTime={startTime}
        mode={mode}
        cycleCount={history.length}
        onOperatorChange={setOperator}
        onTestIdChange={setTestId}
      />

      {/* MODE TOGGLE */}
      <div className="card">
        <button
          onClick={() =>
            setMode(mode === 'MANUAL' ? 'SIMULATED' : 'MANUAL')
          }
        >
          Mode: {mode}
        </button>
      </div>

      {/* INPUTS */}
      <SensorInputs
        mode={mode}
        temperature={temperature}
        strain={strain}
        vibration={vibration}
        onTemperatureChange={setTemperature}
        onStrainChange={setStrain}
        onVibrationChange={setVibration}
        onRecord={recordCycle}
      />

      {/* RAW DATA */}
      <MonitoredParameters
        temperature={temperature}
        strain={strain}
        vibration={vibration}
      />

      {/* 🔥 RISK STATUS (REQUESTED PLACEMENT) */}
      <RiskStatus
        wearIndex={latestWear}
        risk={latestRisk}
        onAcknowledge={() => setLatestRisk(null)}
      />

      {/* DERIVED FEATURES */}
      <DerivedFeatures
        temperature={temperature}
        strain={strain}
        vibration={vibration}
      />

      {/* GRAPH */}
      <WearTrendChart history={history} />

      {/* HISTORY */}
      <div className="card">
        <h3>Cycle History</h3>
        {history.length === 0 && <div>No data yet</div>}
        {history.map((h) => (
          <div key={h.cycle}>
            Cycle {h.cycle} → Wear {h.wear} → Risk {h.risk}
          </div>
        ))}
      </div>
    </div>
  )
}
