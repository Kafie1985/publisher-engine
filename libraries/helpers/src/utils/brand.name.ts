/**
 * User-visible product name for customer-facing UI.
 * Override with NEXT_PUBLIC_BRAND_NAME at build/runtime (default: Publisher).
 * Does not rename packages, routes, DB, or other internal identifiers.
 */
export const getBrandName = () =>
  process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || 'Publisher';
