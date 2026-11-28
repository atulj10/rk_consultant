import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import Button from '../common/Button'

function Navbar() {
  const { navbar, ui } = siteContent
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobile = () => {
    setMobileOpen(false)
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
          <span className="text-lg font-extrabold leading-tight tracking-tight sm:text-xl">
            {navbar.brand.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={ui.primaryNavigation}>
          {navbar.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="py-2 text-sm font-medium transition-colors hover:text-[var(--color-primary-dark)]"
            >
              {link.label}
            </a>
          ))}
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
              {navbar.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMobile}
                  className="rounded-xl px-2 py-3 text-base font-medium"
                >
                  {link.label}
                </a>
              ))}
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
