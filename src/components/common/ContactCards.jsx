import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import siteContent from '../../data/siteContent.json'

function ContactCards() {
  const { footer, ui } = siteContent
  const { contact } = footer

  return (
    <div className="w-full max-w-[380px] rounded-[32px] bg-[var(--color-light-background)] p-5 sm:p-8">
      <div className="relative w-full max-w-[310px] rounded-[var(--radius-image)] bg-[var(--color-primary)] px-7 py-8">
        <a
          href={contact.email.href}
          aria-label={ui.contactByEmail}
          className="absolute -right-[14px] -top-0.5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-text)] text-[var(--color-primary)] transition-transform hover:scale-110"
        >
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>

        <p className="text-[12px] leading-[17px] text-[var(--color-text)]">
          {contact.emailMessageLines[0]}
          <br />
          {contact.emailMessageLines[1]}
        </p>

        <a
          href={contact.email.href}
          className="mt-4 block whitespace-nowrap text-[21px] font-medium tracking-tight text-[var(--color-text)]"
        >
          {contact.email.value}
        </a>
      </div>

      <div className="mt-3 w-full max-w-[310px] rounded-[var(--radius-image)] bg-[var(--color-background)] px-7 py-8">
        <p className="text-sm leading-5 text-[var(--color-text)]">{contact.phoneMessage}</p>
        <div className="mt-4 space-y-3">
          {contact.phones.map((group) => (
            <div key={group.label}>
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
