import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import Button from '../common/Button'
import FeedbackStats from '../common/FeedbackStats'
import { SegmentedText } from '../../utils/content'
import { fadeUp, imageReveal, staggerContainer, defaultViewport } from '../../utils/animations'

function HeroSection() {
  const { hero } = siteContent

  return (
    <section id="home" className="section-shell pt-14 lg:pt-20">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-[640px]"
        >
          <motion.div variants={fadeUp} className="mb-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary-soft)]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            {hero.badge}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-[40px] font-black leading-[1.04] sm:text-[54px] lg:text-[62px] xl:text-[70px]"
          >
            <SegmentedText segments={hero.headingSegments} />
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-7 max-w-[590px] text-[15px] leading-8 text-[var(--color-muted)] sm:text-base">
            {hero.description}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <Button label={hero.primaryButton.label} href={hero.primaryButton.href} />
          </motion.div>

          <FeedbackStats feedback={hero.feedback} />
        </motion.div>

        <motion.div
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-light-background)]"
          style={{ aspectRatio: 'var(--ratio-hero)' }}
        >
          <img
            src={hero.image.src}
            alt={hero.image.alt}
            width="960"
            height="960"
            decoding="async"
            className="image-cover"
            fetchPriority="high"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
