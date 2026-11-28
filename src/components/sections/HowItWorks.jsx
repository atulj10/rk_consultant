import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, X } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import SectionHeading from '../common/SectionHeading'
import { imageReveal, defaultViewport } from '../../utils/animations'

function HowItWorks() {
  const { howItWorks, ui } = siteContent
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <section className="section-shell">
      <div className="container-shell">
        <div className="max-w-[780px]">
          <SectionHeading
            label={howItWorks.label}
            segments={howItWorks.headingSegments}
            description={howItWorks.description}
          />
        </div>

        <motion.div
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative mt-12 overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-light-background)]"
          style={{ aspectRatio: 'var(--ratio-video)' }}
        >
          <img
            src={howItWorks.image}
            alt={howItWorks.imageAlt}
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
            className="image-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          <motion.button
            type="button"
            onClick={() => setVideoOpen(true)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            aria-label={howItWorks.playLabel}
            className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-primary)] text-[var(--color-text)] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] sm:h-24 sm:w-24"
          >
            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
          </motion.button>

          <div className="absolute bottom-5 left-5 rounded-full bg-black/60 px-4 py-2 text-xs font-semibold tracking-wide text-white backdrop-blur sm:bottom-7 sm:left-7 sm:text-sm">
            {howItWorks.duration}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={howItWorks.modal.title}
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg rounded-[var(--radius-card)] bg-[var(--color-background)] p-8 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-soft)]">
                <Play className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-2xl font-bold">{howItWorks.modal.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{howItWorks.modal.message}</p>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-button)] bg-[var(--color-text)] px-6 py-3 text-sm font-semibold text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                {howItWorks.modal.closeLabel || ui.close}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default HowItWorks
