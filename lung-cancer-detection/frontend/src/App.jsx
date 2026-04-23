import React, { useState, useCallback } from 'react'
import Header from './components/Header'
import UploadZone from './components/UploadZone'
import ResultPanel from './components/ResultPanel'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'

const API = import.meta.env.VITE_API_URL || ''

export default function App() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [dragging, setDragging] = useState(false)

  const handleFile = useCallback((f) => {
    if (!f) return
    setFile(f)
    setResult(null)
    setError(null)
    const reader = new FileReader()
    reader.onload = e => setPreview(e.target.result)
    reader.readAsDataURL(f)
  }, [])

  const onDrop = useCallback(e => {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }, [handleFile])

  const onDragOver = useCallback(e => {
    e.preventDefault()
    setDragging(true)
  }, [])

  const onDragLeave = useCallback(() => {
    setDragging(false)
  }, [])

  const analyze = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const fd = new FormData()
      fd.append('image', file)
      const res = await fetch(`${API}/predict`, { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Prediction failed')
      setResult(data)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError(null)
  }

  return (
    <>
      {/* Background decorations */}
      <div className="bg-grid" />
      <div className="bg-radial" />

      <div className="app-container">
        <Header />

        <div className={`main-grid ${result ? 'main-grid--split' : 'main-grid--single'}`}>
          {/* Upload Panel */}
          <div>
            <div className="card">
              <div className="card-header">
                <div className="card-header-icon">🩻</div>
                <span className="card-header-title">CT Scan Upload</span>
                {file && (
                  <span className="card-header-subtitle">
                    {(file.size / 1024).toFixed(0)} KB
                  </span>
                )}
              </div>
              <div className="card-body">
                <UploadZone
                  file={file}
                  preview={preview}
                  dragging={dragging}
                  onFile={handleFile}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                />

                <div className="btn-row">
                  <button
                    id="analyze-btn"
                    className="btn btn-primary"
                    onClick={analyze}
                    disabled={!file || loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner" />
                        Analyzing...
                      </>
                    ) : (
                      <>🔍 Analyze Scan</>
                    )}
                  </button>
                  {file && (
                    <button
                      id="reset-btn"
                      className="btn btn-secondary"
                      onClick={reset}
                    >
                      Reset
                    </button>
                  )}
                </div>

                {error && (
                  <div className="error-alert" role="alert">
                    <span>✕</span>
                    <span>{error}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          {result && <ResultPanel result={result} />}
        </div>

        {/* How it works — only when no results are shown */}
        {!result && <HowItWorks />}

        <Footer />
      </div>
    </>
  )
}
