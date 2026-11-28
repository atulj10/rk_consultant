import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import siteContent from '../../data/siteContent.json'

function ContactCards() {
  const { footer, ui } = siteContent
  const { contact } = footer

  return (
    <div className="w-full max-w-[400px] rounded-[32px] bg-[var(--color-light-background)] p-5 sm:p-8">
      <div className="relative w-full">
        <div className="email-card relative bg-[var(--color-primary)] px-5 py-8 sm:px-7">
          <p className="text-[12px] leading-[17px] text-[var(--color-text)]">
            {contact.emailMessageLines[0]}
            <br />
            {contact.emailMessageLines[1]}
          </p>

          <a
            href={contact.email.href}
            className="mt-4 block break-all text-[18px] font-medium tracking-tight text-[var(--color-text)] sm:whitespace-nowrap sm:text-[21px]"
          >
            {contact.email.value}
          </a>
        </div>

        <a
          href={contact.email.href}
          aria-label={ui.contactByEmail}
          className="absolute right-0 top-0 z-10 flex h-16 w-16 items-center justify-center rounded-[16px] rounded-tr-[64px] bg-[var(--color-text)] text-white transition-transform hover:scale-105"
        >
          <ArrowUpRight size={20} className="text-white" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-3 w-full rounded-[var(--radius-image)] bg-[var(--color-background)] px-5 py-8 sm:px-7">
        <p className="text-sm leading-5 text-[var(--color-text)]">{contact.phoneMessage}</p>
        <div className="mt-4 space-y-3">
          {contact.phones.map((group, groupIndex) => (
            <div key={`${groupIndex}-${group.numbers.join('-')}`}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                {group.label}
              </p>
              {group.numbers.map((number) => (
                <a
                  key={number}
                  href={`tel:${number.replace(/\s+/g, '')}`}
                  aria-label={`${ui.callUs} ${number}`}
                  className="mt-1 block break-words text-[21px] font-medium tracking-tight text-[var(--color-text)] transition-colors hover:text-[var(--color-primary-dark)]"
                >
                  {number}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ContactCards
