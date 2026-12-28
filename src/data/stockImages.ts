/**
 * Bundled photo library (public/images/stock, plus 480px thumbnails in
 * /thumbs). Bundling locally keeps the app working offline and lets
 * html-to-image export boards without cross-origin problems.
 *
 * Sources:
 *  - "author": images supplied by the project author for this app.
 *  - "unsplash": photos from Unsplash, used under the Unsplash License
 *    (https://unsplash.com/license). `ref` is the original photo id.
 */
export interface StockImageMeta {
  alt: string;
  tags: string[];
  source: 'author' | 'unsplash';
  ref?: string;
}

export const STOCK_IMAGES = {
  'career-ai': {
    alt: 'Engineer working on AI dashboards at a dual-monitor workstation',
    tags: ['career', 'ai', 'engineer', 'code', 'technology', 'office'],
    source: 'author',
  },
  'career-focus': {
    alt: 'Focused developer wearing headphones, working on a laptop',
    tags: ['career', 'work', 'focus', 'laptop', 'developer'],
    source: 'unsplash',
    ref: '1513258496099-48168024aec0',
  },
  'career-office': {
    alt: 'Bright, modern open-plan office',
    tags: ['career', 'office', 'workspace', 'business'],
    source: 'unsplash',
    ref: '1497366216548-37526070297c',
  },
  'career-ai-abstract': {
    alt: 'Glowing 3D letters spelling AI on a blue background',
    tags: ['career', 'ai', 'technology', 'future', 'abstract'],
    source: 'unsplash',
    ref: '1677442136019-21780ecad995',
  },
  'finance-growth': {
    alt: 'Smartphone showing a rising chart beside coins, plants and a piggy bank',
    tags: ['finance', 'money', 'savings', 'investing', 'wealth'],
    source: 'author',
  },
  'fitness-gym': {
    alt: 'Group training with dumbbells and barbells in a bright gym',
    tags: ['health', 'fitness', 'gym', 'training', 'strength'],
    source: 'author',
  },
  'fitness-stairs': {
    alt: 'Runner climbing concrete stairs in orange trainers',
    tags: ['health', 'fitness', 'running', 'discipline'],
    source: 'unsplash',
    ref: '1476480862126-209bfaa8edc8',
  },
  'fitness-yoga': {
    alt: 'Silhouette of a woman in a yoga pose at sunset',
    tags: ['health', 'yoga', 'wellness', 'mindfulness'],
    source: 'unsplash',
    ref: '1544367567-0f2fcb009e0b',
  },
  'travel-coast': {
    alt: 'Turquoise bay beneath dramatic green mountains on a northern coastline',
    tags: ['travel', 'adventure', 'nature', 'ocean', 'mountains'],
    source: 'author',
  },
  'travel-roadtrip': {
    alt: 'Yellow camper van on a desert road past red rock formations',
    tags: ['travel', 'road trip', 'adventure', 'desert'],
    source: 'unsplash',
    ref: '1469854523086-cc02fe5d8800',
  },
  'travel-planning': {
    alt: 'Map, camera, notebook and backpack laid out for trip planning',
    tags: ['travel', 'planning', 'map', 'camera'],
    source: 'unsplash',
    ref: '1488646953014-85cb44e25828',
  },
  'travel-beach': {
    alt: 'Gentle waves on a sandy beach at sunset',
    tags: ['travel', 'beach', 'ocean', 'sunset', 'calm'],
    source: 'unsplash',
    ref: '1507525428034-b723cf961d3e',
  },
  'learning-desk': {
    alt: 'Stack of programming books beside a laptop under a warm desk lamp',
    tags: ['education', 'learning', 'books', 'code', 'study'],
    source: 'author',
  },
  'learning-library': {
    alt: 'Long library aisle lined with books and warm hanging bulbs',
    tags: ['education', 'learning', 'books', 'library', 'reading'],
    source: 'unsplash',
    ref: '1481627834876-b7833e8f5570',
  },
  'family-dinner': {
    alt: 'Family laughing together around a dinner table',
    tags: ['family', 'home', 'together', 'dinner', 'love'],
    source: 'author',
  },
  'family-friends': {
    alt: 'Group of friends sitting arm in arm, looking out at a view',
    tags: ['family', 'friends', 'relationships', 'together'],
    source: 'unsplash',
    ref: '1529156069898-49953e39b3ac',
  },
  'personal-freedom': {
    alt: 'Person with arms wide open facing a golden sunrise',
    tags: ['personal', 'growth', 'freedom', 'confidence', 'sunrise'],
    source: 'unsplash',
    ref: '1499209974431-9dddcece7f88',
  },
  'personal-journal': {
    alt: 'Hand writing a checklist in a notebook',
    tags: ['personal', 'growth', 'planning', 'journal', 'habits'],
    source: 'unsplash',
    ref: '1484480974693-6ca0a78fb36b',
  },
  'personal-meditation': {
    alt: 'Person meditating in a warm, sunlit room',
    tags: ['personal', 'mindfulness', 'meditation', 'calm'],
    source: 'unsplash',
    ref: '1506126613408-eca07ce68773',
  },
  'lifestyle-home': {
    alt: 'Light-filled living room with plants and mid-century furniture',
    tags: ['lifestyle', 'home', 'interior', 'cozy'],
    source: 'unsplash',
    ref: '1502672260266-1c1ef2d93688',
  },
  'lifestyle-dining': {
    alt: 'Elegant plated dinner on a candlelit restaurant table',
    tags: ['lifestyle', 'dining', 'experiences', 'food'],
    source: 'unsplash',
    ref: '1414235077428-338989a2e8c0',
  },
  'inspire-summit': {
    alt: 'Snowy mountain peaks rising above a sea of clouds at dusk',
    tags: ['inspiration', 'mountains', 'ambition', 'nature'],
    source: 'unsplash',
    ref: '1506905925346-21bda4d32df4',
  },
  'inspire-stars': {
    alt: 'Milky Way over a dark mountain range',
    tags: ['inspiration', 'stars', 'night', 'dream'],
    source: 'unsplash',
    ref: '1519681393784-d120267933ba',
  },
  'inspire-highlands': {
    alt: 'Sunlight breaking over misty green highlands',
    tags: ['inspiration', 'nature', 'landscape', 'calm'],
    source: 'unsplash',
    ref: '1470071459604-3b5ec3a7fe05',
  },
  'inspire-road': {
    alt: 'Open road winding through red canyon walls',
    tags: ['inspiration', 'journey', 'road', 'adventure'],
    source: 'unsplash',
    ref: '1500530855697-b586d89ba3ee',
  },
} satisfies Record<string, StockImageMeta>;

export type StockImageId = keyof typeof STOCK_IMAGES;

export const STOCK_IMAGE_IDS = Object.keys(STOCK_IMAGES) as StockImageId[];
