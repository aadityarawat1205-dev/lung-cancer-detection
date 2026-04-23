/**
 * Class metadata for prediction labels.
 * Colors & descriptions per cancer type / normal.
 */
const CLASS_INFO = {
  adenocarcinoma: {
    color: '#f87171',
    desc: 'Most common type of lung cancer. Typically forms in the mucus-secreting gland cells of the outer lung.',
  },
  'large.cell.carcinoma': {
    color: '#fb923c',
    desc: 'A fast-growing non-small cell lung cancer that can appear anywhere in the lung.',
  },
  large_cell_carcinoma: {
    color: '#fb923c',
    desc: 'A fast-growing non-small cell lung cancer that can appear anywhere in the lung.',
  },
  squamous_cell_carcinoma: {
    color: '#fbbf24',
    desc: 'Develops in the flat squamous cells that line the inside of the airways.',
  },
  normal: {
    color: '#34d399',
    desc: 'No signs of cancer detected in this scan.',
  },
  normal_cases: {
    color: '#34d399',
    desc: 'No signs of cancer detected in this scan.',
  },
  bengin_cases: {
    color: '#34d399',
    desc: 'Benign — no malignant cells detected. The tissue appears non-cancerous.',
  },
  malignant_cases: {
    color: '#f87171',
    desc: 'Malignant — cancerous cells detected. Further clinical evaluation is recommended.',
  },
}

const DEFAULT_INFO = { color: '#818cf8', desc: '' }

/**
 * Normalize a class label and return its display metadata.
 */
export function getClassInfo(label) {
  if (!label) return DEFAULT_INFO
  const key = label.toLowerCase().replace(/[\s.-]+/g, '_')
  return CLASS_INFO[key] || CLASS_INFO[label] || DEFAULT_INFO
}
