import React from 'react'
import { motion } from 'framer-motion'
import siteContent from '../../data/siteContent.json'
import SectionHeading from '../common/SectionHeading'
import { iconMap } from '../../utils/icons'
import { defaultViewport } from '../../utils/animations'

function EquipmentGroup({ items, ariaHidden = false }) {
  const NameTag = ariaHidden ? 'span' : 'h2'

  return (
    <div className="flex shrink-0 items-center gap-4 pr-4" aria-hidden={ariaHidden}>
      {items.map((item) => {
        const Icon = iconMap[item.icon] || iconMap.CheckCircle2
        return (
          <div
            key={item.name}
            className="flex w-[260px] shrink-0 items-center gap-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-5"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)]">
              {React.createElement(Icon, { className: 'h-6 w-6', strokeWidth: 1.7, 'aria-hidden': true })}
            </span>
            <NameTag className="text-sm font-semibold leading-snug">{item.name}</NameTag>
          </div>
        )
      })}
    </div>
  )
}

function EquipmentMarquee() {
  const { equipmentMarquee } = siteContent

  return (
    <section className="section-shell overflow-hidden bg-[var(--color-light-background)]">
      <div className="container-shell">
        <SectionHeading
          label={equipmentMarquee.label}
          segments={equipmentMarquee.headingSegments}
          align="center"
          className="max-w-[760px]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={defaultViewport}
        transition={{ duration: 0.6 }}
        className={`marquee-viewport mt-12 ${equipmentMarquee.pauseOnHover ? 'marquee-paused' : ''}`}
      >
        <div className="marquee-track">
          <EquipmentGroup items={equipmentMarquee.items} />
          <EquipmentGroup items={equipmentMarquee.items} ariaHidden />
        </div>
      </motion.div>
    </section>
  )
}

export default EquipmentMarquee
