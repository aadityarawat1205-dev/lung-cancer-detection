import React from 'react'

export default function ConfidenceBar({ label, value, highlight, color }) {
  const displayLabel = label.replace(/\./g, ' ').replace(/_/g, ' ')

  return (
    <div className="confidence-bar">
      <div className="confidence-bar-header">
        <span
          className={`confidence-bar-label ${highlight ? 'confidence-bar-label--highlight' : ''}`}
          style={{ color: highlight ? color : 'var(--text-secondary)' }}
        >
          {displayLabel}
        </span>
        <span
          className="confidence-bar-value"
          style={{ color: highlight ? color : 'var(--text-muted)' }}
        >
          {value.toFixed(1)}%
        </span>
      </div>
      <div className="confidence-bar-track">
        <div
          className={`confidence-bar-fill ${!highlight ? 'confidence-bar-fill--muted' : ''}`}
          style={{
            width: `${value}%`,
            background: highlight ? color : undefined,
          }}
        />
      </div>
    </div>
  )
}
