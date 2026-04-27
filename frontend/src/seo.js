export const SITE_NAME = 'Hotel Green';
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://hotelgreenpark.com').replace(/\/+$/, '');
export const DEFAULT_OG_IMAGE = '/assets/room-deluxe.png';

export const buildCanonical = (path = '/') => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
};

export const toAbsoluteUrl = (url) => {
  if (!url) return buildCanonical(DEFAULT_OG_IMAGE);
  if (/^https?:\/\//i.test(url)) return url;
  return buildCanonical(url.startsWith('/') ? url : `/${url}`);
};
