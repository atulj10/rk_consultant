import React from 'react'
import { ArrowUpRight, MapPin, Plus } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import SectionHeading from '../common/SectionHeading'

function SeoContentSection() {
  const { seoContent } = siteContent

  return (
    <section id="faq" className="section-shell bg-[var(--color-light-background)]">
      <div className="container-shell">
        <div className="max-w-[760px]">
          <SectionHeading
            label={seoContent.label}
            segments={seoContent.headingSegments}
            description={seoContent.description}
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          <div>
            <h3 className="text-xl font-bold">{seoContent.faqLabel}</h3>

            <div className="mt-5 space-y-3">
              {seoContent.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="faq-item group rounded-[var(--radius-small)] border border-[var(--color-border)] bg-[var(--color-card)]"
                >
                  <summary className="faq-summary flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                    <h4 className="text-sm font-semibold leading-6 sm:text-base">{faq.question}</h4>
                    <Plus
                      className="h-5 w-5 shrink-0 text-[var(--color-primary-dark)] transition-transform duration-300 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="border-t border-[var(--color-border)] px-5 py-4 text-sm leading-7 text-[var(--color-muted)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
            <span className="eyebrow mb-5">{seoContent.areasLabel}</span>
            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{seoContent.areasHeading}</h2>
            <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
              {seoContent.areasDescription}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {seoContent.areas.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] px-3 py-1.5 text-xs font-semibold"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary-dark)] transition-colors hover:text-[var(--color-text)]"
            >
              Request service in your city
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default SeoContentSection
