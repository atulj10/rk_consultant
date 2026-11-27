import React from 'react'
import { motion } from 'framer-motion'
import { SegmentedText } from '../../utils/content'
import { fadeUp, defaultViewport } from '../../utils/animations'

function SectionHeading({
  label,
  segments = [],
  description,
  align = 'left',
  children,
  className = '',
}) {
  const isCentered = align === 'center'

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
      className={`${isCentered ? 'mx-auto text-center' : ''} ${className}`}
    >
      {label && <span className="eyebrow mb-5">{label}</span>}
      <h2 className="text-[32px] font-bold leading-[1.12] sm:text-[40px] lg:text-[48px]">
        <SegmentedText segments={segments} />
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-[620px] text-[15px] leading-7 text-[var(--color-muted)] sm:text-base ${isCentered ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
      {children}
    </motion.div>
  )
}

export default SectionHeading
