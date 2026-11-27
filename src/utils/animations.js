import designConfig from '../data/designConfig.json'

const duration = parseFloat(designConfig.animation.duration) || 0.45
const reveal = parseFloat(designConfig.animation.revealDuration) || 0.7
const ease = designConfig.animation.ease

const viewport = { once: true, amount: 0.2 }

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: reveal, ease },
  },
}

export const imageReveal = {
  hidden: { opacity: 0, clipPath: 'inset(12% 12% 12% 12% round 24px)' },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0% round 24px)',
    transition: { duration: reveal, ease },
  },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration, ease },
  },
}

export const defaultViewport = viewport
