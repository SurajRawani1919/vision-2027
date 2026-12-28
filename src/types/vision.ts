import type { LucideIcon } from 'lucide-react';
import type { StockImageId } from '../data/stockImages';

/* ── Themes ─────────────────────────────────────────────────── */

export type ThemeId = 'luxury' | 'minimal' | 'scrapbook' | 'futuristic' | 'editorial';

/** How a goal card is composed inside a theme. */
export type CardStyle = 'overlay' | 'stacked' | 'polaroid';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  heading: string;
  body: string;
  muted: string;
  accent: string;
  accentAlt: string;
  onAccent: string;
}

/**
 * A board theme. Lengths are expressed in `cqmin` (1% of the board's
 * shorter side) so a board looks identical at thumbnail, editor and
 * export sizes.
 */
export interface VisionTheme {
  id: ThemeId;
  name: string;
  shortName: string;
  description: string;
  mood: string;
  colors: ThemeColors;
  /** Full CSS `background` value for the board surface. */
  background: string;
  /** Gradient laid over photos so text stays readable. */
  overlay: string;
  fonts: { heading: string; body: string; label: string; quote: string };
  headingWeight: number;
  quoteItalic: boolean;
  label: { transform: 'uppercase' | 'none'; tracking: string; weight: number; prefix?: string };
  radius: number;
  gap: number;
  borderWidth: number;
  shadow: string;
  cardStyle: CardStyle;
  tilt: boolean;
  tape: boolean;
  /** Extra colours, e.g. washi-tape colours for the scrapbook theme. */
  palette: string[];
  /** Solid colour or gradient for the big "2027". */
  yearFill: string;
  /** Four colours that summarise the theme in pickers. */
  swatches: [string, string, string, string];
}

/* ── Formats ────────────────────────────────────────────────── */

export type BoardFormatId = 'portrait' | 'story' | 'landscape';

export interface BoardFormat {
  id: BoardFormatId;
  label: string;
  ratioLabel: string;
  usage: string;
  /** Logical canvas size in px (also the 1× export size). */
  width: number;
  height: number;
}

/* ── Goals ──────────────────────────────────────────────────── */

export type CategoryId =
  | 'career'
  | 'financial'
  | 'health'
  | 'travel'
  | 'education'
  | 'family'
  | 'personal'
  | 'lifestyle';

export interface Category {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  image: StockImageId;
  exampleGoal: string;
  exampleCaption: string;
}

/** Where a picture comes from: the bundled library or the user's uploads. */
export type ImageRef = { kind: 'stock'; id: StockImageId } | { kind: 'upload'; id: string };

export interface Goal {
  id: string;
  categoryId: CategoryId | string;
  title: string;
  description: string;
  achievement: string;
  caption: string;
  /** ISO date, yyyy-mm-dd. */
  targetDate: string;
  image: ImageRef | null;
}
