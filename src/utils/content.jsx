import React from 'react'

export function SegmentedText({ segments = [] }) {
  return segments.map((segment, index) => (
    <span
      key={`${segment.text}-${index}`}
      className={segment.highlight ? 'highlight-text' : undefined}
    >
      {segment.text}
    </span>
  ))
}

export default SegmentedText
