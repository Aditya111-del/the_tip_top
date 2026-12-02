import type { SyntheticEvent } from 'react';

export const PRODUCT_PLACEHOLDER_IMAGE = '/images/product/placeholder.jpg';

export const INLINE_FALLBACK_SVG_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-family='sans-serif' font-size='14'%3ETipTop%3C/text%3E%3C/svg%3E";

/**
 * Safely falls back broken image URLs without triggering infinite onError request loops.
 * Tries the static placeholder once, then switches to an inline SVG data URI.
 */
export function handleProductImageError(e: SyntheticEvent<HTMLImageElement>): void {
  const img = e.currentTarget;
  const stage = img.dataset.fallbackStage;

  if (stage === 'inline') {
    img.onerror = null;
    return;
  }

  if (stage === 'placeholder' || img.getAttribute('src') === PRODUCT_PLACEHOLDER_IMAGE) {
    img.dataset.fallbackStage = 'inline';
    img.onerror = null;
    img.src = INLINE_FALLBACK_SVG_DATA_URI;
    return;
  }

  img.dataset.fallbackStage = 'placeholder';
  img.src = PRODUCT_PLACEHOLDER_IMAGE;
}

export function getSafeProductImageSrc(src?: string | null): string {
  const trimmed = typeof src === 'string' ? src.trim() : '';
  return trimmed || PRODUCT_PLACEHOLDER_IMAGE;
}
