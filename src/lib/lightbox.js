// Tiny bridge between any Photo and the one Lightbox on the page.
let listener = null

export function onLightbox(fn) {
  listener = fn
  return () => {
    if (listener === fn) listener = null
  }
}

export const openLightbox = (item) => listener?.(item)
