import type { StockImageId } from '../data/stockImages';

/** Resolve a file in /public, respecting Vite's base path. */
export const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export type ImageQuality = 'thumb' | 'full';

/** URL of a bundled stock photo: 480px thumbnail or 1400px full size. */
export const stockSrc = (id: StockImageId, quality: ImageQuality = 'full') =>
  assetUrl(`images/stock/${quality === 'thumb' ? 'thumbs/' : ''}${id}.webp`);
