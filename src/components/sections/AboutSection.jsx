import React from 'react'
import { motion } from 'framer-motion'
import siteContent from '../../data/siteContent.json'
import { SegmentedText } from '../../utils/content'
import { fadeUp, imageReveal, defaultViewport } from '../../utils/animations'

function AboutSection() {
  const { about } = siteContent

  return (
    <section id="about" className="section-shell bg-[var(--color-light-background)]">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <span className="eyebrow mb-5">{about.label}</span>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="max-w-[660px] text-[32px] font-bold leading-[1.14] sm:text-[42px] lg:text-[50px]"
          >
            <SegmentedText segments={about.headingSegments} />
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={defaultViewport}
            className="mt-7 max-w-[640px] text-[17px] leading-8 text-[var(--color-muted)] sm:text-[19px]"
          >
            {about.description}
          </motion.p>
        </div>

        <motion.div
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="relative overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-background)]"
          style={{ aspectRatio: 'var(--ratio-service)' }}
        >
          <img
            src={about.image.src}
            alt={about.image.alt}
            width="960"
            height="720"
            loading="lazy"
            decoding="async"
            className="image-cover"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
