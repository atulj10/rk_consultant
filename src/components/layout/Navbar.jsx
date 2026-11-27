import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import Button from '../common/Button'

function Navbar() {
  const { navbar, ui } = siteContent
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  const closeMobile = () => {
    setMobileOpen(false)
    setMobileServicesOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/90 backdrop-blur-xl">
      <div className="container-shell flex h-[var(--navbar-height)] items-center justify-between gap-4">
        <a href="#home" className="flex shrink-0 items-center gap-3" aria-label={navbar.brand.name}>
          <img
            src={navbar.brand.logo}
            alt={navbar.brand.alt}
            className="h-11 w-11 rounded-xl object-contain"
            onError={(event) => {
              event.currentTarget.style.visibility = 'hidden'
            }}
          />
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight sm:text-xl">{navbar.brand.name}</span>
            <span className="hidden text-[10px] font-medium tracking-wide text-[var(--color-muted)] xl:block">
              {navbar.brand.fullName}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={ui.primaryNavigation}>
          {navbar.links.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDesktopServicesOpen(true)}
                onMouseLeave={() => setDesktopServicesOpen(false)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1.5 py-2 text-sm font-medium transition-colors hover:text-[var(--color-primary-dark)]"
                  aria-expanded={desktopServicesOpen}
                  aria-haspopup="true"
                  onClick={() => setDesktopServicesOpen((open) => !open)}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${desktopServicesOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence>
                  {desktopServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full w-[290px] rounded-[var(--radius-small)] border border-[var(--color-border)] bg-[var(--color-background)] p-2 shadow-[0_24px_50px_-24px_rgba(17,17,17,0.28)]"
                    >
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          onClick={() => setDesktopServicesOpen(false)}
                          className="block rounded-xl px-4 py-3 text-sm text-[var(--color-muted)] transition-colors hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-text)]"
                        >
                          {child.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="py-2 text-sm font-medium transition-colors hover:text-[var(--color-primary-dark)]"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="hidden lg:block">
          <Button label={navbar.cta.label} href={navbar.cta.href} />
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] lg:hidden"
          aria-label={mobileOpen ? ui.closeMenu : ui.openMenu}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-background)] lg:hidden"
            aria-label={ui.mobileNavigation}
          >
            <div className="container-shell flex flex-col gap-1 py-5">
              {navbar.links.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-xl px-2 py-3 text-left text-base font-medium"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((open) => !open)}
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-4"
                        >
                          {link.children.map((child) => (
                            <a
                              key={child.label}
                              href={child.href}
                              onClick={closeMobile}
                              className="block rounded-lg px-3 py-2.5 text-sm text-[var(--color-muted)]"
                            >
                              {child.label}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    className="rounded-xl px-2 py-3 text-base font-medium"
                  >
                    {link.label}
                  </a>
                ),
              )}
              <div className="pt-3">
                <Button
                  label={navbar.cta.label}
                  href={navbar.cta.href}
                  onClick={closeMobile}
                  className="w-full"
                />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
