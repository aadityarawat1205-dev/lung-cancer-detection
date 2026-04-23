import React, { useRef } from 'react'

export default function UploadZone({ file, preview, dragging, onFile, onDragOver, onDragLeave, onDrop }) {
  const inputRef = useRef()

  const zoneClass = [
    'upload-zone',
    dragging && 'upload-zone--dragging',
    file && 'upload-zone--has-file',
  ].filter(Boolean).join(' ')

  return (
    <div
      className={zoneClass}
      onClick={() => !file && inputRef.current.click()}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      role="button"
      tabIndex={0}
      aria-label="Upload CT scan image"
      onKeyDown={(e) => { if (e.key === 'Enter' && !file) inputRef.current.click() }}
    >
      <input
        ref={inputRef}
        id="file-upload-input"
        type="file"
        accept=".jpg,.jpeg,.png"
        style={{ display: 'none' }}
        onChange={e => onFile(e.target.files[0])}
      />

      {preview ? (
        <div className="preview-container">
          <img src={preview} alt="Uploaded CT Scan preview" className="preview-image" />
          <p className="preview-filename">{file.name}</p>
        </div>
      ) : (
        <>
          <div className="upload-icon">🩻</div>
          <p className="upload-text-primary">Drop CT scan image here</p>
          <p className="upload-text-secondary">
            or <span onClick={() => inputRef.current.click()}>click to browse</span>
          </p>
          <div className="upload-formats">
            <span className="upload-format-tag">JPG</span>
            <span className="upload-format-tag">JPEG</span>
            <span className="upload-format-tag">PNG</span>
          </div>
        </>
      )}
    </div>
  )
}
