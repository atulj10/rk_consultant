import React from 'react'
import { MapPin } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import ContactCards from '../common/ContactCards'
import { withPlaceholder } from '../../utils/links'
import { socialIconMap } from '../../utils/icons'

function LinkList({ data }) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.12em]">{data.label}</h3>
      <ul className="space-y-3">
        {data.links.map((link) => (
          <li key={link.label}>
            <a
              href={withPlaceholder(link)}
              title={link.placeholder ? siteContent.ui.placeholderLinkNote : undefined}
              target={link.href?.startsWith('http') ? '_blank' : undefined}
              rel={link.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-sm leading-6 text-[var(--color-muted)] transition-colors hover:text-[var(--color-primary-dark)]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Footer() {
  const { footer, ui } = siteContent

  return (
    <footer
      id="contact"
      style={{ scrollMarginTop: 'var(--navbar-height)' }}
      className="w-full border-t border-[var(--color-border)] bg-[var(--color-light-background)]"
    >
      <div className="container-shell py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={footer.brand.logo}
                alt={footer.brand.alt}
                className="h-12 w-12 rounded-xl bg-white object-contain"
              />
              <span className="text-xl font-extrabold">{footer.brand.name}</span>
            </div>
            <p className="mt-6 max-w-[440px] text-sm leading-7 text-[var(--color-muted)]">
              {footer.brand.description}
            </p>

            <div className="mt-7">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.12em]">{footer.address.label}</h3>
              <p className="flex gap-3 text-sm leading-7 text-[var(--color-muted)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                {footer.address.text}
              </p>
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em]">{footer.social.label}</h3>
              <div className="flex flex-wrap gap-2">
                {footer.social.links.map((social) => {
                  const Icon = socialIconMap[social.name] || socialIconMap['WhatsApp Business']
                  return (
                    <a
                      key={social.name}
                      href={withPlaceholder(social)}
                      aria-label={social.name}
                      title={social.placeholder ? ui.placeholderLinkNote : social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-background)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <LinkList data={footer.companyLinks} />
          </div>
          <div className="lg:col-span-3">
            <LinkList data={footer.serviceLinks} />
          </div>

          <div className="lg:col-span-3">
            {/* <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.12em]">{footer.contact.label}</h3> */}
            <ContactCards />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--color-border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-[var(--color-muted)]">{footer.copyright}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.legalLinks.map((link) => (
              <a
                key={link.label}
                href={withPlaceholder(link)}
                title={link.placeholder ? ui.placeholderLinkNote : undefined}
                target={link.href?.startsWith('http') ? '_blank' : undefined}
                rel={link.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-xs font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
