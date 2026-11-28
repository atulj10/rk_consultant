import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import SectionHeading from '../common/SectionHeading'
import { staggerContainer, staggerItem, defaultViewport } from '../../utils/animations'

function ProductCard({ item, ctaLabel }) {
  return (
    <motion.article
      variants={staggerItem}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-card)]"
    >
      <div
        className="overflow-hidden bg-[var(--color-light-background)]"
        style={{ aspectRatio: 'var(--ratio-product)' }}
      >
        <img
          src={item.image.src}
          alt={item.image.alt}
          loading="lazy"
          className="image-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-base font-semibold leading-snug">{item.name}</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item.specifications}</p>

        <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-xl font-bold text-[var(--color-text)]">{item.price}</span>
          {item.mrp && (
            <span className="text-sm text-[var(--color-muted)] line-through">{item.mrp}</span>
          )}
        </div>

        <a
          href="#contact"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary-dark)] transition-colors hover:text-[var(--color-text)]"
        >
          {ctaLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        {item.image.credit && (
          <p className="mt-4 border-t border-[var(--color-border)] pt-3 text-[11px] leading-4 text-[var(--color-muted)]">
            Image:{' '}
            <a
              href={item.image.source}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--color-border)] transition-colors hover:text-[var(--color-text)]"
            >
              {item.image.credit}
            </a>
            {item.image.license ? ` · ${item.image.license}` : ''}
          </p>
        )}
      </div>
    </motion.article>
  )
}

function ShopWithUs() {
  const { shopWithUs } = siteContent

  return (
    <section id="shop" className="section-shell bg-[var(--color-background)]">
      <div className="container-shell">
        <div className="max-w-[760px]">
          <SectionHeading
            label={shopWithUs.label}
            segments={shopWithUs.headingSegments}
            description={shopWithUs.description}
          />
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {shopWithUs.items.map((item) => (
            <ProductCard key={item.name} item={item} ctaLabel={shopWithUs.ctaLabel} />
          ))}
        </motion.div>

        <p className="mt-8 text-xs leading-6 text-[var(--color-muted)]">{shopWithUs.note}</p>
      </div>
    </section>
  )
}

export default ShopWithUs
