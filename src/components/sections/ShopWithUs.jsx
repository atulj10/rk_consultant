import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import siteContent from '../../data/siteContent.json'
import SectionHeading from '../common/SectionHeading'

const MAX_VISIBILITY = 3

const getImages = (item) => (item.images?.length ? item.images : [item.image])

function ProductPreview({ item, ctaLabel, onClose }) {
  const images = getImages(item)
  const galleryRef = useRef(null)
  const frameRef = useRef(null)
  const [imageIndex, setImageIndex] = useState(0)

  const scrollToImage = (index) => {
    const next = Math.max(0, Math.min(index, images.length - 1))
    const gallery = galleryRef.current
    const image = gallery?.children[next]

    if (gallery && image) {
      gallery.scrollTo({ left: image.offsetLeft, behavior: 'smooth' })
    }

    setImageIndex(next)
  }

  const handleGalleryScroll = () => {
    if (frameRef.current !== null) return

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null
      const gallery = galleryRef.current
      if (!gallery) return

      const center = gallery.scrollLeft + gallery.clientWidth / 2
      let closest = 0
      let shortest = Infinity

      Array.from(gallery.children).forEach((child, index) => {
        const distance = Math.abs(child.offsetLeft + child.clientWidth / 2 - center)
        if (distance < shortest) {
          shortest = distance
          closest = index
        }
      })

      setImageIndex(closest)
    })
  }

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current)
    }
  }, [])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return createPortal(
    <div className="shop-preview-backdrop" onClick={onClose}>
      <div
        className="shop-preview"
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="shop-preview-close"
          onClick={onClose}
          aria-label="Close preview"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="shop-preview-gallery">
          <div
            className="shop-preview-images"
            ref={galleryRef}
            onScroll={handleGalleryScroll}
          >
            {images.map((image, index) => (
              <img
                key={`${image.src}-${index}`}
                src={image.src}
                alt={image.alt || item.name}
                width="750"
                height="750"
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                className="shop-preview-gallery-arrow prev"
                onClick={() => scrollToImage(imageIndex - 1)}
                disabled={imageIndex === 0}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="shop-preview-gallery-arrow next"
                onClick={() => scrollToImage(imageIndex + 1)}
                disabled={imageIndex === images.length - 1}
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="shop-preview-gallery-count" aria-hidden="true">
                {imageIndex + 1} / {images.length}
              </span>
            </>
          )}
        </div>

        <div className="shop-preview-body">
          <h2>{item.name}</h2>
          <p>{item.specifications}</p>
          <div className="shop-price-line mb-3">
            <span className="shop-price">{item.price}</span>
            {item.mrp && <span className="shop-mrp">{item.mrp}</span>}
          </div>
          <a className="shop-cta" href="#contact" onClick={onClose}>
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function ShopWithUs() {
  const { shopWithUs } = siteContent
  const items = shopWithUs.items
  const [active, setActive] = useState(0)
  const [previewItem, setPreviewItem] = useState(null)
  const count = items.length

  return (
    <section id="shop" className="section-shell bg-[var(--color-background)]">
      <div className="container-shell">
        <div className="max-w-[760px]">
          <SectionHeading
            label={shopWithUs.label}
            segments={shopWithUs.headingSegments}
            description={shopWithUs.description}
          />
        </div>

        <div className="shop-carousel mt-12">
          {active > 0 && (
            <button
              type="button"
              className="shop-nav left"
              onClick={() => setActive((index) => index - 1)}
              aria-label="Previous product"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {items.map((item, index) => {
            const distance = Math.abs(active - index)

            return (
              <div
                key={item.name}
                className={`shop-card-container ${index === active ? 'is-active' : ''}`}
                onClick={() =>
                  index === active ? setPreviewItem(item) : setActive(index)
                }
                style={{
                  '--active': index === active ? 1 : 0,
                  '--offset': (active - index) / 3,
                  '--direction': Math.sign(active - index),
                  '--abs-offset': distance / 3,
                  pointerEvents: distance > MAX_VISIBILITY ? 'none' : 'auto',
                  opacity: distance >= MAX_VISIBILITY ? 0 : 1,
                  display: distance > MAX_VISIBILITY ? 'none' : 'block',
                }}
              >
                <article className="shop-card">
                  <img
                    className="shop-card-image"
                    src={item.image.src}
                    alt={item.image.alt}
                    width="600"
                    height="600"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="shop-card-overlay">
                    <h2 className="shop-card-title">{item.name}</h2>
                    <div className="shop-price-line">
                      <span className="shop-price">{item.price}</span>
                      {item.mrp && <span className="shop-mrp">{item.mrp}</span>}
                    </div>
                  </div>
                </article>
              </div>
            )
          })}

          {active < count - 1 && (
            <button
              type="button"
              className="shop-nav right"
              onClick={() => setActive((index) => index + 1)}
              aria-label="Next product"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="shop-indicators" aria-label="Choose product">
          {items.map((item, index) => (
            <input
              key={`indicator-${item.name}`}
              className="shop-indicator"
              type="radio"
              name="shop-indicator"
              checked={active === index}
              onChange={() => setActive(index)}
              aria-label={`Show item ${index + 1}: ${item.name}`}
            />
          ))}
        </div>

        <p className="mt-4 text-center text-xs leading-6 text-[var(--color-muted)]">
          {shopWithUs.note}
        </p>
      </div>

      {previewItem && (
        <ProductPreview
          item={previewItem}
          ctaLabel={shopWithUs.ctaLabel}
          onClose={() => setPreviewItem(null)}
        />
      )}
    </section>
  )
}

export default ShopWithUs
