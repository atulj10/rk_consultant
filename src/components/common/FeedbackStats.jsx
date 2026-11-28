import React from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../../utils/animations'

function FeedbackStats({ feedback }) {
  return (
    <motion.div
      variants={fadeUp}
      className="mt-12 border-t border-[var(--color-border)] pt-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex items-center pl-2">
          {feedback.people.map((person, index) => (
            <div
              key={person.id}
              className={`relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-[var(--color-light-background)] outline outline-1 outline-[var(--color-primary)] sm:h-[64px] sm:w-[64px] ${
                index !== 0 ? '-ml-3' : ''
              }`}
              style={{ zIndex: feedback.people.length - index }}
            >
              <img
                src={person.image}
                alt={person.alt}
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="leading-tight">
          <div className="flex flex-wrap items-baseline gap-x-1 gap-y-1">
            <span className="text-[30px] font-medium leading-8 tracking-tight sm:text-[32px] text-[var(--color-primary)] sm:text-base">
              {feedback.value}
            </span>
            <span className="text-[30px] font-medium leading-8 tracking-tight sm:text-[32px] text-[var(--color-text)] sm:text-base">
              {feedback.plus}
            </span>
            <span className="ml-2 text-[15px] font-normal leading-5 text-[var(--color-muted)] sm:text-base">
              {feedback.textPrimary}
            </span>
          </div>
          <p className="mt-1 text-[15px] font-normal leading-5 text-[var(--color-muted)] sm:text-base">
            {feedback.textSecondary}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default FeedbackStats
