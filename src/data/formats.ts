import type { BoardFormat, BoardFormatId } from '../types/vision';

export const FORMATS: Record<BoardFormatId, BoardFormat> = {
  portrait: {
    id: 'portrait',
    label: 'Portrait',
    ratioLabel: '4:5',
    usage: 'Instagram & LinkedIn posts',
    width: 1080,
    height: 1350,
  },
  story: {
    id: 'story',
    label: 'Phone wallpaper',
    ratioLabel: '9:16',
    usage: 'Phone wallpaper & stories',
    width: 1080,
    height: 1920,
  },
  landscape: {
    id: 'landscape',
    label: 'Desktop wallpaper',
    ratioLabel: '16:9',
    usage: 'Desktop wallpaper & slides',
    width: 1920,
    height: 1080,
  },
};
