import type { BoardFormatId, ThemeId } from '../types/vision';
import type { StockImageId } from './stockImages';

/**
 * Example boards for the landing-page gallery. Tiles sit on a simple grid:
 * `c` and `r` are [startLine, endLine] like CSS grid-column / grid-row.
 */
type Span = [number, number];

interface TileBase {
  c: Span;
  r: Span;
  tilt?: number;
}

export type ExampleTile =
  | (TileBase & { kind: 'title'; eyebrow: string; year: string; tagline?: string })
  | (TileBase & { kind: 'goal'; image: StockImageId; label: string; title: string; caption?: string })
  | (TileBase & { kind: 'photo'; image: StockImageId })
  | (TileBase & { kind: 'quote'; text: string; author?: string });

export interface ExampleBoardSpec {
  id: string;
  name: string;
  description: string;
  themeId: ThemeId;
  format: BoardFormatId;
  cols: number;
  rows: number;
  tiles: ExampleTile[];
}

/** The signature demo board: six goals, a 2027 title and a statement. */
export const BUILDER_BOARD: ExampleBoardSpec = {
  id: 'builder',
  name: "The Builder's Year",
  description:
    'An ambitious, career-focused board with six life goals: AI, wealth, fitness, learning, travel and family, set in black and gold.',
  themeId: 'luxury',
  format: 'portrait',
  cols: 12,
  rows: 15,
  tiles: [
    { kind: 'title', c: [1, 13], r: [1, 3], eyebrow: 'My Vision', year: '2027', tagline: 'Dream it. Design it. Make it happen.' },
    {
      kind: 'goal',
      c: [1, 8],
      r: [3, 9],
      image: 'career-ai',
      label: 'Career',
      title: 'Build an extraordinary career in AI',
      caption: 'Building intelligent solutions. Creating real impact.',
    },
    {
      kind: 'goal',
      c: [8, 13],
      r: [3, 6],
      image: 'finance-growth',
      label: 'Finance',
      title: 'Achieve financial independence',
      caption: 'Wealth is built one wise decision at a time.',
    },
    {
      kind: 'goal',
      c: [8, 13],
      r: [6, 9],
      image: 'fitness-gym',
      label: 'Fitness',
      title: 'Stronger, healthier, disciplined',
      caption: 'Strong body. Clear mind.',
    },
    {
      kind: 'goal',
      c: [1, 5],
      r: [9, 14],
      image: 'learning-desk',
      label: 'Learning',
      title: 'Master AI & system design',
      caption: 'Learn deeply. Build boldly.',
    },
    {
      kind: 'goal',
      c: [5, 9],
      r: [9, 14],
      image: 'travel-coast',
      label: 'Travel',
      title: 'Explore new places',
      caption: 'Collect moments, not things.',
    },
    {
      kind: 'goal',
      c: [9, 13],
      r: [9, 14],
      image: 'family-dinner',
      label: 'Family',
      title: 'Time with the people who matter',
      caption: 'Home is wherever we are together.',
    },
    { kind: 'quote', c: [1, 13], r: [14, 16], text: 'Success is a journey, not a destination.' },
  ],
};

export const EXAMPLE_BOARDS: ExampleBoardSpec[] = [
  BUILDER_BOARD,
  {
    id: 'intentional',
    name: 'Slow & Intentional',
    description: 'A calm phone wallpaper with fewer, deeper goals: mindfulness, travel, reading and a home full of light.',
    themeId: 'minimal',
    format: 'story',
    cols: 9,
    rows: 16,
    tiles: [
      { kind: 'title', c: [1, 10], r: [1, 4], eyebrow: 'A year of', year: '2027', tagline: 'quiet intention' },
      {
        kind: 'goal',
        c: [1, 10],
        r: [4, 9],
        image: 'personal-meditation',
        label: 'Mindset',
        title: 'Begin every day with stillness',
        caption: 'Calm is a superpower.',
      },
      { kind: 'goal', c: [1, 6], r: [9, 13], image: 'travel-beach', label: 'Travel', title: 'Sunsets somewhere new' },
      { kind: 'goal', c: [6, 10], r: [9, 13], image: 'learning-library', label: 'Learning', title: 'Read 24 books' },
      {
        kind: 'goal',
        c: [1, 10],
        r: [13, 15],
        image: 'lifestyle-home',
        label: 'Home',
        title: 'A home filled with light',
        caption: 'Plants, books and slow mornings.',
      },
      { kind: 'quote', c: [1, 10], r: [15, 17], text: 'Less, but better.', author: 'Dieter Rams' },
    ],
  },
  {
    id: 'moments',
    name: 'Collected Moments',
    description: 'Polaroids, washi tape and handwritten captions: a joyful scrapbook of the year ahead.',
    themeId: 'scrapbook',
    format: 'portrait',
    cols: 12,
    rows: 16,
    tiles: [
      { kind: 'title', c: [1, 13], r: [1, 3], eyebrow: 'My vision', year: '2027', tagline: 'collect moments, not things' },
      { kind: 'goal', c: [1, 7], r: [3, 9], image: 'travel-roadtrip', label: 'Travel', title: 'Road trip through the desert', tilt: -2.4 },
      { kind: 'goal', c: [7, 13], r: [3, 9], image: 'fitness-yoga', label: 'Stronger', title: 'Sunrise yoga, 3× a week', tilt: 2.2 },
      { kind: 'goal', c: [1, 7], r: [9, 15], image: 'family-friends', label: 'Happiness', title: 'More weekends with my people', tilt: 1.6 },
      { kind: 'goal', c: [7, 13], r: [9, 15], image: 'career-focus', label: 'Work', title: "Ship the project I'm proud of", tilt: -1.8 },
      { kind: 'quote', c: [1, 13], r: [15, 17], text: 'Say yes to the adventure.' },
    ],
  },
  {
    id: 'forward',
    name: 'Future Forward',
    description: 'A technical, neon-lit desktop wallpaper for builders chasing an AI-powered year.',
    themeId: 'futuristic',
    format: 'landscape',
    cols: 16,
    rows: 9,
    tiles: [
      { kind: 'title', c: [1, 6], r: [1, 5], eyebrow: 'Vision', year: '2027', tagline: "Engineered for what's next" },
      {
        kind: 'goal',
        c: [6, 12],
        r: [1, 6],
        image: 'career-ai',
        label: 'Career',
        title: 'Lead an AI product team',
        caption: 'Building intelligent solutions.',
      },
      { kind: 'photo', c: [12, 17], r: [1, 4], image: 'career-ai-abstract' },
      {
        kind: 'goal',
        c: [12, 17],
        r: [4, 10],
        image: 'finance-growth',
        label: 'Finance',
        title: 'Invest 25% of every paycheck',
        caption: 'Compounding, on autopilot.',
      },
      { kind: 'goal', c: [1, 6], r: [5, 10], image: 'learning-desk', label: 'Learning', title: 'Ship 12 open-source projects' },
      { kind: 'quote', c: [6, 12], r: [6, 10], text: 'Build the future you want to live in.' },
    ],
  },
  {
    id: 'good-life',
    name: 'The Good Life Issue',
    description: 'A warm, magazine-style desktop wallpaper celebrating travel, family, health and everyday joy.',
    themeId: 'editorial',
    format: 'landscape',
    cols: 16,
    rows: 9,
    tiles: [
      { kind: 'title', c: [1, 7], r: [1, 6], eyebrow: 'Vision', year: '2027', tagline: 'The Good Life Issue' },
      {
        kind: 'goal',
        c: [7, 12],
        r: [1, 6],
        image: 'travel-coast',
        label: 'Travel',
        title: 'Hike a wild northern coastline',
        caption: 'Collect moments, not things.',
      },
      { kind: 'photo', c: [12, 17], r: [1, 4], image: 'lifestyle-dining' },
      {
        kind: 'goal',
        c: [12, 17],
        r: [4, 10],
        image: 'family-dinner',
        label: 'Family',
        title: 'Sunday dinners, every week',
        caption: 'Home is wherever we are together.',
      },
      { kind: 'goal', c: [1, 4], r: [6, 10], image: 'personal-freedom', label: 'Growth', title: 'Say yes to brave things' },
      { kind: 'goal', c: [4, 7], r: [6, 10], image: 'fitness-gym', label: 'Health', title: 'Train with intention' },
      { kind: 'quote', c: [7, 12], r: [6, 10], text: 'A life well lived is a collection of beautiful, ordinary days.' },
    ],
  },
];
