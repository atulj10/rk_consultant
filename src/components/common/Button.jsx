import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const variants = {
  primary:
    'border border-transparent bg-[var(--color-primary)] text-[var(--color-text)] hover:bg-[var(--color-primary-dark)]',
  secondary:
    'border border-[var(--color-border)] bg-transparent text-[var(--color-text)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)]',
  text: 'border border-transparent bg-transparent text-[var(--color-text)] underline decoration-[var(--color-primary)] decoration-2 underline-offset-4 hover:text-[var(--color-primary-dark)]',
  dark: 'border border-transparent bg-[var(--color-text)] text-white hover:bg-[var(--color-primary-dark)]',
}

function Button({
  label,
  href = '#',
  variant = 'primary',
  showArrow = true,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
}) {
  const isExternal = /^https?:\/\//.test(href)
  const isSolid = variant === 'primary'
  const classes = `group inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-bold leading-none transition-all duration-200 ${variants[variant] || variants.primary} ${className}`
  const buttonStyle = {
    padding: variant === 'text' ? '0' : 'var(--button-padding)',
    fontSize: 'var(--button-font-size)',
  }

  const content = (
    <>
      <span>{label}</span>
      {showArrow &&
        (isSolid ? (
          <span className="ml-[10px] flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-2 border-current transition-transform duration-300 ease-in-out group-hover:translate-x-[5px]">
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          </span>
        ) : (
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        ))}
    </>
  )

  const motionProps = {
    whileTap: { scale: 0.95 },
    className: classes,
    style: buttonStyle,
  }

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        aria-label={ariaLabel || label}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button {...motionProps} type={type} onClick={onClick} aria-label={ariaLabel || label}>
      {content}
    </motion.button>
  )
}

export default Button
