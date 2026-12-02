import { describe, expect, it } from 'vitest';
import {
  getSafeProductImageSrc,
  handleProductImageError,
  INLINE_FALLBACK_SVG_DATA_URI,
  PRODUCT_PLACEHOLDER_IMAGE,
} from './imageFallback';

describe('imageFallback', () => {
  it('returns placeholder when image src is missing or blank', () => {
    expect(getSafeProductImageSrc(undefined)).toBe(PRODUCT_PLACEHOLDER_IMAGE);
    expect(getSafeProductImageSrc(null)).toBe(PRODUCT_PLACEHOLDER_IMAGE);
    expect(getSafeProductImageSrc('   ')).toBe(PRODUCT_PLACEHOLDER_IMAGE);
    expect(getSafeProductImageSrc('https://example.com/dish.jpg')).toBe('https://example.com/dish.jpg');
  });

  it('stops after static placeholder and inline SVG fallback without looping', () => {
    const img = document.createElement('img');
    img.src = 'https://broken.invalid/dish.jpg';

    const event = { currentTarget: img } as unknown as React.SyntheticEvent<HTMLImageElement>;

    // First failure -> switches to local placeholder
    handleProductImageError(event);
    expect(img.getAttribute('src')).toBe(PRODUCT_PLACEHOLDER_IMAGE);
    expect(img.dataset.fallbackStage).toBe('placeholder');

    // Second failure -> switches to inline data URI and detaches onerror
    handleProductImageError(event);
    expect(img.getAttribute('src')).toBe(INLINE_FALLBACK_SVG_DATA_URI);
    expect(img.dataset.fallbackStage).toBe('inline');
    expect(img.onerror).toBeNull();

    // Subsequent errors -> no-op, never resets src again
    const prevSrc = img.src;
    handleProductImageError(event);
    expect(img.src).toBe(prevSrc);
  });
});
