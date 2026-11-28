import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import siteContent from "../../data/siteContent.json";
import Button from "../common/Button";

const getSectionId = (href) => (href?.startsWith("#") ? href.slice(1) : null);

function Navbar() {
  const { navbar, ui } = siteContent;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    let frame = null;

    const updateActiveTab = () => {
      frame = null;
      const navHeight =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--navbar-height",
          ),
        ) || 82;
      const probe = navHeight + Math.min(window.innerHeight * 0.25, 220);

      const sections = navbar.links
        .map((link) => {
          const id = getSectionId(link.href);
          return { id, element: id ? document.getElementById(id) : null };
        })
        .filter(({ element }) => element)
        .sort(
          (a, b) =>
            a.element.getBoundingClientRect().top -
            b.element.getBoundingClientRect().top,
        );

      let current = sections[0]?.id || null;
      sections.forEach(({ id, element }) => {
        if (element.getBoundingClientRect().top <= probe) {
          current = id;
        }
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = sections[sections.length - 1]?.id || current;
      }

      setActiveTab(current);
    };

    const handleScroll = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(updateActiveTab);
      }
    };

    updateActiveTab();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [navbar.links]);

  const closeMobile = () => {
    setMobileOpen(false);
  };

  const isActive = (href) => getSectionId(href) === activeTab;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/90 backdrop-blur-xl">
      <div className="container-shell flex h-[var(--navbar-height)] items-center justify-between gap-4">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3"
          aria-label={navbar.brand.name}
        >
          <img
            src={navbar.brand.logo}
            alt={navbar.brand.alt}
            width="44"
            height="44"
            className="h-11 w-11 rounded-xl object-contain"
            onError={(event) => {
              event.currentTarget.style.visibility = "hidden";
            }}
          />
          <span className="text-lg font-extrabold leading-tight tracking-tight sm:text-xl">
            {navbar.brand.name}
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={ui.primaryNavigation}
        >
          {navbar.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`py-2 text-sm font-medium transition-colors hover:text-(--color-primary-dark) ${isActive(link.href) && 'text-(--color-primary-dark)'}`}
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
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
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
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`rounded-xl px-2 py-3 text-base font-medium ${
                    isActive(link.href) ? "text-[var(--color-primary)]" : ""
                  }`}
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
  );
}

export default Navbar;
