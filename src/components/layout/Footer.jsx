import React from 'react'
import { MapPin } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import ContactCards from '../common/ContactCards'
import { withPlaceholder } from '../../utils/links'
import { socialIconMap } from '../../utils/icons'

function Footer() {
  const { navbar, footer, ui } = siteContent
  const { brand, address, social } = footer

  return (
    <footer
      id="contact"
      style={{ scrollMarginTop: 'var(--navbar-height)' }}
      className="w-full border-t border-[var(--color-border)] bg-[var(--color-light-background)]"
    >
      <div className="container-shell py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:items-start lg:gap-16">
          <div>
            <a href="#home" className="inline-flex items-center gap-3" aria-label={brand.name}>
              <img
                src={brand.logo}
                alt={brand.alt}
                width="44"
                height="44"
                loading="lazy"
                decoding="async"
                className="h-11 w-11 rounded-xl bg-white object-contain"
              />
              <span className="text-xl font-extrabold">{brand.name}</span>
            </a>

            <p className="mt-5 flex max-w-sm gap-3 text-sm leading-7 text-[var(--color-muted)]">
              <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              {address.text}
            </p>

            <nav
              aria-label={ui.primaryNavigation}
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2"
            >
              {navbar.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary-dark)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={navbar.cta.href}
                className="text-sm font-semibold text-[var(--color-text)] transition-colors hover:text-[var(--color-primary-dark)]"
              >
                {navbar.cta.label}
              </a>
            </nav>

            <div className="mt-8">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-muted)]">
                {social.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {social.links.map((item) => {
                  const Icon = socialIconMap[item.name] || socialIconMap['WhatsApp Business']
                  return (
                    <a
                      key={item.name}
                      href={withPlaceholder(item)}
                      aria-label={item.name}
                      title={item.placeholder ? ui.placeholderLinkNote : item.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-background)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <ContactCards />
        </div>

        <p className="mt-10 border-t border-[var(--color-border)] pt-6 text-xs leading-6 text-[var(--color-muted)]">
          {footer.copyright}
        </p>
      </div>
    </footer>
  )
}

export default Footer
