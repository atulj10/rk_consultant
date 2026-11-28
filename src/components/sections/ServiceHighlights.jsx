import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import SectionHeading from '../common/SectionHeading'
import { imageReveal, defaultViewport } from '../../utils/animations'

function ServiceHighlights() {
  const { serviceHighlights } = siteContent
  const [activeIndex, setActiveIndex] = useState(serviceHighlights.defaultActiveIndex)

  return (
    <section id="services" className="section-shell bg-[var(--color-background)]">
      <div className="container-shell grid items-start gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading label={serviceHighlights.label} segments={serviceHighlights.headingSegments} />

          <div className="relative mt-12 pb-16 pr-0 sm:pr-16">
            <motion.div
              variants={imageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="overflow-hidden rounded-[var(--radius-card)] bg-[var(--color-light-background)]"
              style={{ aspectRatio: 'var(--ratio-service)' }}
            >
              <img
                src={serviceHighlights.images[0].src}
                alt={serviceHighlights.images[0].alt}
                width="960"
                height="720"
                loading="lazy"
                decoding="async"
                className="image-cover"
              />
            </motion.div>
            <motion.div
              variants={imageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={defaultViewport}
              className="absolute -bottom-2 right-0 w-[56%] overflow-hidden rounded-[var(--radius-image)] border-[6px] border-[var(--color-background)] bg-[var(--color-light-background)] sm:w-[45%]"
              style={{ aspectRatio: '1 / 1' }}
            >
              <img
                src={serviceHighlights.images[1].src}
                alt={serviceHighlights.images[1].alt}
                width="600"
                height="600"
                loading="lazy"
                decoding="async"
                className="image-cover"
              />
            </motion.div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4 pt-2 sm:gap-5 lg:pt-16">
          {serviceHighlights.cards.map((service, index) => {
            const isOpen = activeIndex === index

            return (
              <div
                key={service.title}
                className={`overflow-hidden rounded-[var(--radius-card)] border transition-colors duration-300 ${
                  isOpen
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
                    : 'border-[var(--color-border)] bg-[var(--color-card)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left sm:px-8"
                >
                  <span className="text-base font-semibold text-[var(--color-text)] sm:text-lg">
                    {service.title}
                  </span>
                  <span
                    className={`flex shrink-0 items-center justify-center ${
                      isOpen ? 'h-9 w-9 rounded-full bg-[var(--color-background)]' : 'h-6 w-6'
                    }`}
                  >
                    {isOpen ? (
                      <ChevronUp
                        size={18}
                        className="text-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        size={16}
                        className="text-[var(--color-muted)]"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-7 sm:px-8">
                      <p className="max-w-xl text-base leading-7 text-[var(--color-text)]/80 sm:text-lg">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ServiceHighlights
