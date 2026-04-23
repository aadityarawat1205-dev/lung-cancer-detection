import React from 'react'

const STEPS = [
  {
    icon: '📤',
    title: 'Upload',
    desc: 'Upload a lung CT scan image in JPG or PNG format',
  },
  {
    icon: '⚙️',
    title: 'Preprocess',
    desc: 'Image is resized and normalized for the model',
  },
  {
    icon: '🧠',
    title: 'AI Analysis',
    desc: 'EfficientNet CNN classifies the scan type',
  },
  {
    icon: '📊',
    title: 'Results',
    desc: 'View prediction with confidence scores',
  },
]

export default function HowItWorks() {
  return (
    <div className="steps-grid">
      {STEPS.map((step, i) => (
        <div key={step.title} className="step-card">
          <div className="step-number">Step {i + 1}</div>
          <div className="step-icon">{step.icon}</div>
          <div className="step-title">{step.title}</div>
          <div className="step-desc">{step.desc}</div>
        </div>
      ))}
    </div>
  )
}
