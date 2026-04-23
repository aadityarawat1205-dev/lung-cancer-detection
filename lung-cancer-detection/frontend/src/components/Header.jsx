import React from 'react'

export default function Header() {
  return (
    <header className="header">
      <div className="header-top">
        <div className="header-logo" aria-hidden="true">🫁</div>
        <div>
          <h1 className="header-title">Lung Cancer Detection</h1>
          <p className="header-subtitle">AI-powered CT scan analysis · EfficientNet CNN</p>
        </div>
        <div className="header-badge">
          <span className="header-badge-dot" />
          System Online
        </div>
      </div>

      <div className="disclaimer-banner">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 1L1 14h14L8 1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
          <path d="M8 6v3M8 11.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <span>
          This tool is for <strong>educational and research purposes only</strong> and does not constitute a medical diagnosis.
          Always consult a qualified healthcare professional.
        </span>
      </div>
    </header>
  )
}
