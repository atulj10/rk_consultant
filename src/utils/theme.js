import designConfig from '../data/designConfig.json'

const variableMap = {
  '--color-primary': designConfig.colors.primary,
  '--color-secondary': designConfig.colors.secondary,
  '--color-background': designConfig.colors.background,
  '--color-text': designConfig.colors.text,
  '--color-muted': designConfig.colors.mutedText,
  '--color-light-background': designConfig.colors.lightBackground,
  '--color-border': designConfig.colors.border,
  '--color-card': designConfig.colors.cardBackground,
  '--color-primary-soft': designConfig.colors.primarySoft,
  '--color-primary-dark': designConfig.colors.primaryDark,
  '--font-family': designConfig.typography.fontFamily,
  '--heading-font-family': designConfig.typography.headingFontFamily,
  '--container-width': designConfig.layout.containerMaxWidth,
  '--section-spacing': designConfig.layout.sectionSpacing,
  '--navbar-height': designConfig.layout.navbarHeight,
  '--gutter': designConfig.layout.contentGutter,
  '--grid-gap': designConfig.layout.gridGap,
  '--radius-card': designConfig.radius.card,
  '--radius-button': designConfig.radius.button,
  '--radius-image': designConfig.radius.image,
  '--radius-small': designConfig.radius.small,
  '--ratio-hero': designConfig.imageAspectRatios.hero,
  '--ratio-service': designConfig.imageAspectRatios.service,
  '--ratio-product': designConfig.imageAspectRatios.product,
  '--ratio-category': designConfig.imageAspectRatios.category,
  '--ratio-video': designConfig.imageAspectRatios.video,
  '--button-padding': designConfig.buttons.padding,
  '--button-font-size': designConfig.buttons.fontSize,
  '--duration-base': designConfig.animation.duration,
  '--duration-reveal': designConfig.animation.revealDuration,
  '--ease-base': designConfig.animation.ease,
  '--marquee-duration': designConfig.animation.marqueeDuration,
  '--breakpoint-sm': designConfig.breakpoints.sm,
  '--breakpoint-md': designConfig.breakpoints.md,
  '--breakpoint-lg': designConfig.breakpoints.lg,
  '--breakpoint-xl': designConfig.breakpoints.xl,
}

export function applyDesignConfig() {
  const root = document.documentElement
  Object.entries(variableMap).forEach(([variable, value]) => {
    root.style.setProperty(variable, value)
  })

  const fontUrl = designConfig.typography.googleFontsUrl
  if (fontUrl && !document.querySelector(`link[href="${fontUrl}"]`)) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = fontUrl
    document.head.appendChild(link)
  }
}

export const motionDuration = parseFloat(designConfig.animation.duration) || 0.45
export const revealDuration = parseFloat(designConfig.animation.revealDuration) || 0.7
export const motionEase = designConfig.animation.ease

export default designConfig
