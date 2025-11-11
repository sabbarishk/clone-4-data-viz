'use client'
import { useState } from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock orbital data
const orbitalData = [
  { time: '0h', altitude: 408, velocity: 7.66, period: 92.8 },
  { time: '2h', altitude: 410, velocity: 7.65, period: 92.9 },
  { time: '4h', altitude: 407, velocity: 7.67, period: 92.7 },
  { time: '6h', altitude: 409, velocity: 7.66, period: 92.8 },
  { time: '8h', altitude: 408, velocity: 7.66, period: 92.8 },
  { time: '10h', altitude: 411, velocity: 7.64, period: 93.0 },
]

const satelliteData = [
  { name: 'ISS', altitude: 408, velocity: 7.66, inclination: 51.6 },
  { name: 'Hubble', altitude: 547, velocity: 7.59, inclination: 28.5 },
  { name: 'GPS', altitude: 20200, velocity: 3.87, inclination: 55.0 },
  { name: 'Starlink', altitude: 550, velocity: 7.58, inclination: 53.0 },
]

export default function Home() {
  const [activeChart, setActiveChart] = useState<'line' | 'bar'>('line')
  const [showTable, setShowTable] = useState(true)

  const exportData = (format: string) => {
    if (format === 'json') {
      const dataStr = JSON.stringify(orbitalData, null, 2)
      const blob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'orbital-data.json'
      link.click()
    } else if (format === 'csv') {
      const csv = [
        ['Time', 'Altitude (km)', 'Velocity (km/s)', 'Period (min)'].join(','),
        ...orbitalData.map(row => 
          [row.time, row.altitude, row.velocity, row.period].join(',')
        )
      ].join('\n')
      const blob = new Blob([csv], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'orbital-data.csv'
      link.click()
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #0f172a, #1e293b)',
      padding: '2rem',
      color: 'white',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            ⚡ Clone 4
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#cbd5e1', marginBottom: '0.25rem' }}>
            Data Visualization Dashboard
          </p>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
            Day 4: Charts, Tables & Exports (Like Photon Results!)
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <MetricCard title="Avg Altitude" value="408.5 km" icon="📏" color="#3b82f6" />
          <MetricCard title="Avg Velocity" value="7.66 km/s" icon="⚡" color="#8b5cf6" />
          <MetricCard title="Orbital Period" value="92.8 min" icon="⏱️" color="#06b6d4" />
          <MetricCard title="Inclination" value="51.6°" icon="🌍" color="#10b981" />
        </div>

        {/* Chart Section */}
        <div style={{
          backgroundColor: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              Orbital Data Over Time
            </h2>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => setActiveChart('line')}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: activeChart === 'line' ? '#3b82f6' : '#334155',
                  border: 'none',
                  borderRadius: '0.375rem',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Line Chart
              </button>
              <button
                onClick={() => setActiveChart('bar')}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: activeChart === 'bar' ? '#3b82f6' : '#334155',
                  border: 'none',
                  borderRadius: '0.375rem',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Bar Chart
              </button>
            </div>
          </div>

          <div style={{ width: '100%', height: '300px' }}>
            {activeChart === 'line' ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={orbitalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '0.375rem'
                    }} 
                  />
                  <Legend />
                  <Line type="monotone" dataKey="altitude" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="velocity" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={orbitalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1e293b', 
                      border: '1px solid #334155',
                      borderRadius: '0.375rem'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="altitude" fill="#3b82f6" />
                  <Bar dataKey="velocity" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Data Table */}
        {showTable && (
          <div style={{
            backgroundColor: '#1e293b',
            border: '1px solid #334155',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            marginBottom: '2rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                Satellite Comparison Table
              </h2>
              <button
                onClick={() => setShowTable(false)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#334155',
                  border: 'none',
                  borderRadius: '0.375rem',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                Hide Table
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #334155' }}>
                    <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94a3b8', fontWeight: 'bold' }}>Satellite</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94a3b8', fontWeight: 'bold' }}>Altitude (km)</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94a3b8', fontWeight: 'bold' }}>Velocity (km/s)</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left', color: '#94a3b8', fontWeight: 'bold' }}>Inclination (°)</th>
                  </tr>
                </thead>
                <tbody>
                  {satelliteData.map((sat, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid #334155' }}>
                      <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{sat.name}</td>
                      <td style={{ padding: '0.75rem', color: '#cbd5e1' }}>{sat.altitude}</td>
                      <td style={{ padding: '0.75rem', color: '#cbd5e1' }}>{sat.velocity}</td>
                      <td style={{ padding: '0.75rem', color: '#cbd5e1' }}>{sat.inclination}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!showTable && (
          <button
            onClick={() => setShowTable(true)}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#3b82f6',
              border: 'none',
              borderRadius: '0.375rem',
              color: 'white',
              cursor: 'pointer',
              marginBottom: '2rem',
              fontWeight: 'bold'
            }}
          >
            Show Table
          </button>
        )}

        {/* Export Options */}
        <div style={{
          backgroundColor: '#1e293b',
          border: '1px solid #334155',
          borderRadius: '0.75rem',
          padding: '1.5rem'
        }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Export Data
          </h2>
          <p style={{ color: '#94a3b8', marginBottom: '1rem', fontSize: '0.875rem' }}>
            Download the orbital data in your preferred format
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => exportData('json')}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#334155',
                border: 'none',
                borderRadius: '0.375rem',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              📄 Export JSON
            </button>
            <button
              onClick={() => exportData('csv')}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#334155',
                border: 'none',
                borderRadius: '0.375rem',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              📊 Export CSV
            </button>
            <button
              onClick={() => alert('Image export would use html2canvas library in real Photon!')}
              style={{
                padding: '0.75rem 1.5rem',
                backgroundColor: '#334155',
                border: 'none',
                borderRadius: '0.375rem',
                color: 'white',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              🖼️ Export Image
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div style={{ marginTop: '2rem', textAlign: 'center', color: '#64748b', fontSize: '0.875rem' }}>
          <p>🎯 This is exactly how Photon will display orbital mechanics results!</p>
          <p style={{ marginTop: '0.5rem' }}>Charts update in real-time as calculations complete.</p>
        </div>

      </div>
    </div>
  )
}

// Metric Card Component
function MetricCard({ title, value, icon, color }: { title: string, value: string, icon: string, color: string }) {
  return (
    <div style={{
      backgroundColor: '#1e293b',
      border: '1px solid #334155',
      borderRadius: '0.75rem',
      padding: '1.5rem'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <div style={{ fontSize: '0.875rem', color: '#94a3b8', fontWeight: '500' }}>
          {title}
        </div>
        <div style={{ fontSize: '1.5rem' }}>
          {icon}
        </div>
      </div>
      <div style={{ fontSize: '1.875rem', fontWeight: 'bold', color }}>
        {value}
      </div>
    </div>
  )
}