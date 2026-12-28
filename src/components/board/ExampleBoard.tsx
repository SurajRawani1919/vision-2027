import type { CSSProperties, ReactNode } from 'react';
import { THEMES } from '../../data/themes';
import { FORMATS } from '../../data/formats';
import type { ExampleBoardSpec, ExampleTile } from '../../data/exampleBoards';
import type { StockImageId } from '../../data/stockImages';
import type { ThemeId, VisionTheme } from '../../types/vision';
import { stockSrc, type ImageQuality } from '../../utils/assets';
import { cn } from '../../utils/cn';

/*
 * Renders an example vision board in any theme.
 *
 * The board is a CSS size container, so every length below is in `cqmin`
 * (1% of the board's shorter side). The same board renders correctly
 * as a 300px thumbnail or a full-screen preview.
 */

interface ExampleBoardProps {
  spec: ExampleBoardSpec;
  /** Override the spec's theme, e.g. for the live theme switcher. */
  themeId?: ThemeId;
  quality?: ImageQuality;
  className?: string;
}

const PAD = 3.4;
const TILTS = [-2.2, 1.8, -1.2, 2.4, -1.8, 1.2];

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const u = (n: number) => `${Number(n.toFixed(3))}cqmin`;
const lines = (n: number): CSSProperties => ({
  display: '-webkit-box',
  WebkitLineClamp: n,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
});
const isGradient = (fill: string) => fill.includes('gradient(');

/** '#101010' → 'rgba(16,16,16,a)' */
function rgba(hex: string, alpha: number) {
  const n = parseInt(hex.replace('#', ''), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

export function ExampleBoard({ spec, themeId, quality = 'thumb', className }: ExampleBoardProps) {
  const theme = THEMES[themeId ?? spec.themeId];
  const format = FORMATS[spec.format];

  // Board size in cqmin units, used to size text to each tile.
  const minSide = Math.min(format.width, format.height);
  const boardW = (format.width / minSide) * 100;
  const boardH = (format.height / minSide) * 100;
  const cellW = (boardW - 2 * PAD - (spec.cols - 1) * theme.gap) / spec.cols;
  const cellH = (boardH - 2 * PAD - (spec.rows - 1) * theme.gap) / spec.rows;

  return (
    <div
      role="img"
      aria-label={`${spec.name}: example vision board in the ${theme.name} theme`}
      className={cn('relative w-full select-none overflow-hidden', className)}
      style={{ aspectRatio: `${format.width} / ${format.height}`, containerType: 'size' }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: theme.background,
          padding: u(PAD),
          display: 'grid',
          gap: u(theme.gap),
          gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${spec.rows}, minmax(0, 1fr))`,
          fontFamily: theme.fonts.body,
          color: theme.colors.body,
        }}
      >
        {spec.tiles.map((tile, i) => {
          const ordinal = spec.tiles.slice(0, i + 1).filter((t) => t.kind === 'goal').length;
          const spanC = tile.c[1] - tile.c[0];
          const spanR = tile.r[1] - tile.r[0];
          const w = spanC * cellW + (spanC - 1) * theme.gap;
          const h = spanR * cellH + (spanR - 1) * theme.gap;
          return <Tile key={i} tile={tile} theme={theme} index={i} ordinal={ordinal} w={w} h={h} quality={quality} />;
        })}
      </div>
    </div>
  );
}

interface TileProps {
  tile: ExampleTile;
  theme: VisionTheme;
  index: number;
  /** 1-based position among goal tiles, for editorial numbering. */
  ordinal: number;
  /** Tile size in cqmin units. */
  w: number;
  h: number;
  quality: ImageQuality;
}

function Tile(props: TileProps) {
  const { tile, theme, index } = props;
  const tiltable = tile.kind === 'goal' || tile.kind === 'photo';
  const tilt = theme.tilt && tiltable ? (tile.tilt ?? TILTS[index % TILTS.length]) : 0;

  let content: ReactNode;
  switch (tile.kind) {
    case 'title':
      content = <TitleTile {...props} tile={tile} />;
      break;
    case 'goal':
      content = <GoalTile {...props} tile={tile} />;
      break;
    case 'photo':
      content = <PhotoTile {...props} tile={tile} />;
      break;
    case 'quote':
      content = <QuoteTile {...props} tile={tile} />;
      break;
  }

  return (
    <div
      style={{
        gridColumn: `${tile.c[0]} / ${tile.c[1]}`,
        gridRow: `${tile.r[0]} / ${tile.r[1]}`,
        position: 'relative',
        minWidth: 0,
        minHeight: 0,
        transform: tilt ? `rotate(${tilt}deg)` : undefined,
        zIndex: tilt ? 1 : undefined,
      }}
    >
      {content}
    </div>
  );
}

/* ── Building blocks ────────────────────────────────────────── */

function Photo({ id, quality }: { id: StockImageId; quality: ImageQuality }) {
  return (
    <img
      src={stockSrc(id, quality)}
      alt=""
      draggable={false}
      loading="lazy"
      decoding="async"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
    />
  );
}

function labelStyle(theme: VisionTheme, size: number, color = theme.colors.accent): CSSProperties {
  return {
    fontFamily: theme.fonts.label,
    fontSize: u(size),
    fontWeight: theme.label.weight,
    letterSpacing: theme.label.tracking,
    textTransform: theme.label.transform,
    color,
    lineHeight: 1.25,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  };
}

function headingStyle(theme: VisionTheme, size: number, color = theme.colors.heading, maxLines = 3): CSSProperties {
  return {
    fontFamily: theme.fonts.heading,
    fontSize: u(size),
    fontWeight: theme.headingWeight,
    color,
    lineHeight: theme.id === 'scrapbook' ? 1 : 1.08,
    letterSpacing: theme.id === 'futuristic' ? '-0.01em' : '-0.005em',
    textWrap: 'balance',
    ...lines(maxLines),
  };
}

function frameStyle(theme: VisionTheme): CSSProperties {
  return {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    borderRadius: u(theme.radius),
    border: theme.borderWidth ? `${theme.borderWidth}px solid ${theme.colors.border}` : 'none',
    boxShadow: theme.shadow,
    background: theme.colors.surface,
  };
}

function CornerBrackets({ color }: { color: string }) {
  const arm = u(2.4);
  const base: CSSProperties = { position: 'absolute', width: arm, height: arm, borderColor: color, borderStyle: 'solid', opacity: 0.9 };
  const o = u(1.2);
  return (
    <>
      <span style={{ ...base, top: o, left: o, borderWidth: '2px 0 0 2px' }} />
      <span style={{ ...base, top: o, right: o, borderWidth: '2px 2px 0 0' }} />
      <span style={{ ...base, bottom: o, left: o, borderWidth: '0 0 2px 2px' }} />
      <span style={{ ...base, bottom: o, right: o, borderWidth: '0 2px 2px 0' }} />
    </>
  );
}

function Tape({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      style={{
        position: 'absolute',
        top: u(-1.8),
        left: '50%',
        width: '36%',
        height: u(3.6),
        transform: 'translateX(-50%) rotate(-3deg)',
        background: color,
        opacity: 0.82,
        boxShadow: '0 0.2cqmin 0.6cqmin rgba(0,0,0,0.08)',
        zIndex: 2,
      }}
    />
  );
}

/* ── Goal tile ──────────────────────────────────────────────── */

function GoalTile({ tile, theme, index, ordinal, w, h, quality }: TileProps & { tile: Extract<ExampleTile, { kind: 'goal' }> }) {
  const titleSize = clamp(Math.min(w * 0.085, h * 0.12), 2, 5.4);
  const labelSize = clamp(titleSize * 0.42, 1.25, 2);
  const captionSize = clamp(titleSize * 0.56, 1.5, 2.6);
  const label = `${theme.label.prefix ?? ''}${tile.label}`;

  if (theme.cardStyle === 'polaroid') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#FFFFFF',
          padding: `${u(1.6)} ${u(1.6)} 0`,
          boxShadow: theme.shadow,
          borderRadius: u(theme.radius),
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {theme.tape && <Tape color={theme.palette[index % theme.palette.length]} />}
        <div style={{ position: 'relative', flex: '1 1 auto', minHeight: 0, overflow: 'hidden' }}>
          <Photo id={tile.image} quality={quality} />
          <span
            style={{
              position: 'absolute',
              left: u(1.4),
              bottom: u(1.4),
              background: '#FFFFFF',
              color: '#1D1B20',
              padding: `${u(0.6)} ${u(1.4)}`,
              fontFamily: theme.fonts.label,
              fontWeight: 700,
              fontSize: u(labelSize * 1.05),
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              transform: 'rotate(-2deg)',
              boxShadow: '0 0.4cqmin 1cqmin rgba(0,0,0,0.18)',
              lineHeight: 1.2,
            }}
          >
            {tile.label}
          </span>
        </div>
        <div
          style={{
            ...headingStyle(theme, titleSize * 1.15, theme.colors.heading, 2),
            flex: '0 0 auto',
            padding: `${u(1.1)} ${u(0.6)} ${u(1.5)}`,
            textAlign: 'center',
          }}
        >
          {tile.title}
        </div>
      </div>
    );
  }

  if (theme.cardStyle === 'stacked') {
    const split = w / h > 1.9;
    const centered = theme.id === 'minimal';
    const showCaption = !!tile.caption && (split || h > 34);
    return (
      <div
        style={{
          ...frameStyle(theme),
          display: 'flex',
          flexDirection: split ? 'row' : 'column',
          padding: centered ? u(1.1) : 0,
        }}
      >
        <div
          style={{
            position: 'relative',
            flex: split ? '0 0 46%' : '1 1 auto',
            minHeight: 0,
            overflow: 'hidden',
            borderRadius: centered ? u(theme.radius * 0.6) : 0,
          }}
        >
          <Photo id={tile.image} quality={quality} />
        </div>
        <div
          style={{
            flex: split ? '1 1 auto' : '0 0 auto',
            minWidth: 0,
            padding: `${u(Math.max(1.4, titleSize * 0.55))} ${u(Math.max(1.6, titleSize * 0.6))}`,
            textAlign: centered && !split ? 'center' : 'left',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: u(titleSize * 0.22),
          }}
        >
          <div style={labelStyle(theme, labelSize, centered ? theme.colors.muted : theme.colors.accent)}>
            {theme.id === 'editorial' ? `No. ${String(ordinal).padStart(2, '0')} · ${label}` : label}
          </div>
          <div style={headingStyle(theme, centered ? titleSize * 1.12 : titleSize, theme.colors.heading, 2)}>
            {tile.title}
          </div>
          {showCaption && (
            <div style={{ fontSize: u(captionSize * 0.85), color: theme.colors.muted, fontStyle: 'italic', ...lines(2) }}>
              {tile.caption}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Overlay: text over a darkened photo.
  const showCaption = !!tile.caption && h > 20 && w > 24;
  return (
    <div style={frameStyle(theme)}>
      <Photo id={tile.image} quality={quality} />
      <div style={{ position: 'absolute', inset: 0, background: theme.overlay }} />
      {theme.id === 'futuristic' && <CornerBrackets color={theme.colors.accent} />}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: u(clamp(titleSize * 0.75, 1.6, 3.4)),
          paddingTop: u(titleSize * 1.6),
          // A local scrim keeps the label legible on bright photos.
          background: `linear-gradient(180deg, ${rgba(theme.colors.background, 0)} 0%, ${rgba(theme.colors.background, 0.7)} 38%, ${rgba(theme.colors.background, 0.9)} 100%)`,
          textShadow: '0 1px 10px rgba(0,0,0,0.45)',
          display: 'flex',
          flexDirection: 'column',
          gap: u(titleSize * 0.26),
        }}
      >
        <div style={labelStyle(theme, labelSize)}>
          {theme.id === 'luxury' && (
            <span
              aria-hidden
              style={{
                display: 'inline-block',
                width: u(labelSize * 2.2),
                height: 1,
                background: theme.colors.accent,
                verticalAlign: 'middle',
                marginRight: u(labelSize * 0.8),
              }}
            />
          )}
          {label}
        </div>
        <div style={headingStyle(theme, titleSize)}>{tile.title}</div>
        {showCaption && (
          <div
            style={{
              fontFamily: theme.fonts.quote,
              fontStyle: theme.quoteItalic ? 'italic' : 'normal',
              fontSize: u(captionSize),
              color: theme.colors.body,
              lineHeight: 1.3,
              ...lines(2),
            }}
          >
            {tile.caption}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Photo tile ─────────────────────────────────────────────── */

function PhotoTile({ tile, theme, index, quality }: TileProps & { tile: Extract<ExampleTile, { kind: 'photo' }> }) {
  if (theme.cardStyle === 'polaroid') {
    return (
      <div style={{ position: 'absolute', inset: 0, background: '#FFF', padding: u(1.6), boxShadow: theme.shadow }}>
        {theme.tape && <Tape color={theme.palette[index % theme.palette.length]} />}
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
          <Photo id={tile.image} quality={quality} />
        </div>
      </div>
    );
  }
  return (
    <div style={frameStyle(theme)}>
      <Photo id={tile.image} quality={quality} />
      {theme.id === 'futuristic' && <CornerBrackets color={theme.colors.accent} />}
    </div>
  );
}

/* ── Title tile ─────────────────────────────────────────────── */

function TitleTile({ tile, theme, w, h }: TileProps & { tile: Extract<ExampleTile, { kind: 'title' }> }) {
  const wide = w / h > 3.2;
  const left = theme.id === 'editorial' || theme.id === 'futuristic';
  const yearSize = wide ? clamp(Math.min(h * 0.9, w * 0.28), 6, 40) : clamp(Math.min(h * 0.5, w * 0.38), 6, 40);
  const eyebrowSize = clamp(yearSize * (wide ? 0.15 : 0.13), 1.3, 2.6);
  const taglineSize = clamp(yearSize * (wide ? 0.17 : 0.13), 1.5, 3.2);

  const year: CSSProperties = {
    fontFamily: theme.fonts.heading,
    fontWeight: theme.id === 'minimal' ? 400 : theme.headingWeight,
    fontSize: u(yearSize),
    lineHeight: 0.9,
    letterSpacing: theme.id === 'scrapbook' ? '0' : '-0.02em',
    ...(isGradient(theme.yearFill)
      ? { backgroundImage: theme.yearFill, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }
      : { color: theme.yearFill }),
    ...(theme.id === 'scrapbook'
      ? {
          backgroundImage: `linear-gradient(transparent 58%, ${theme.palette[1]} 58%, ${theme.palette[1]} 90%, transparent 90%)`,
          padding: `0 ${u(1)}`,
        }
      : {}),
    paddingRight: isGradient(theme.yearFill) ? '0.06em' : undefined,
  };

  const eyebrow = (
    <span
      style={{
        ...labelStyle(theme, eyebrowSize, theme.id === 'minimal' ? theme.colors.muted : theme.colors.accent),
        letterSpacing: theme.id === 'scrapbook' ? '0.2em' : '0.42em',
      }}
    >
      {theme.label.prefix ?? ''}
      {tile.eyebrow}
    </span>
  );

  const tagline = tile.tagline ? (
    <span
      style={{
        fontFamily: theme.fonts.quote,
        fontStyle: theme.quoteItalic ? 'italic' : 'normal',
        fontSize: u(theme.id === 'scrapbook' ? taglineSize * 1.3 : taglineSize),
        color: theme.colors.muted,
        lineHeight: 1.2,
        ...lines(2),
      }}
    >
      {tile.tagline}
    </span>
  ) : null;

  if (wide) {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
          gap: u(2.4),
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: u(1.6), minWidth: 0 }}>
          {theme.id === 'luxury' && <Rule color={theme.colors.accent} />}
          {eyebrow}
        </div>
        <span style={year}>{tile.year}</span>
        <div style={{ minWidth: 0, display: 'flex', alignItems: 'center', gap: u(1.6) }}>
          {tagline}
          {theme.id === 'luxury' && <Rule color={theme.colors.accent} />}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: left ? 'flex-start' : 'center',
        justifyContent: 'center',
        textAlign: left ? 'left' : 'center',
        gap: u(yearSize * 0.12),
        padding: theme.id === 'futuristic' ? u(2.6) : `0 ${u(1)}`,
        ...(theme.id === 'futuristic'
          ? { border: `1px solid ${theme.colors.border}`, borderRadius: u(theme.radius), background: 'rgba(14,21,38,0.55)' }
          : {}),
      }}
    >
      {theme.id === 'futuristic' && <CornerBrackets color={theme.colors.accent} />}
      {eyebrow}
      <span style={year}>{tile.year}</span>
      {theme.id === 'editorial' && (
        <span style={{ width: '38%', height: 2, background: theme.colors.accent, margin: `${u(0.8)} 0` }} />
      )}
      {tagline}
    </div>
  );
}

function Rule({ color }: { color: string }) {
  return <span aria-hidden style={{ flex: '0 1 22%', height: 1, background: color, opacity: 0.6 }} />;
}

/* ── Quote tile ─────────────────────────────────────────────── */

function QuoteTile({ tile, theme, w, h }: TileProps & { tile: Extract<ExampleTile, { kind: 'quote' }> }) {
  const size = clamp(Math.min(w * 0.05, h * 0.24), 1.8, 4.4) * (theme.id === 'scrapbook' ? 1.25 : 1);
  const boxed = theme.id === 'luxury' || theme.id === 'futuristic';
  const ruled = theme.id === 'minimal' || theme.id === 'editorial';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: u(size * 0.35),
        padding: `${u(1.2)} ${u(3)}`,
        ...(boxed
          ? {
              background: theme.colors.surfaceAlt,
              border: `1px solid ${theme.colors.border}`,
              borderRadius: u(theme.radius),
            }
          : {}),
        ...(ruled
          ? { borderTop: `1px solid ${theme.colors.border}`, borderBottom: `1px solid ${theme.colors.border}` }
          : {}),
      }}
    >
      <span
        style={{
          fontFamily: theme.fonts.quote,
          fontStyle: theme.quoteItalic ? 'italic' : 'normal',
          fontWeight: theme.id === 'scrapbook' ? 700 : theme.id === 'futuristic' ? 500 : 400,
          fontSize: u(size),
          color: theme.id === 'scrapbook' ? theme.colors.accent : theme.colors.heading,
          lineHeight: 1.2,
          textWrap: 'balance',
          ...lines(3),
        }}
      >
        <span style={{ color: theme.colors.accent }}>“</span>
        {tile.text}
        <span style={{ color: theme.colors.accent }}>”</span>
      </span>
      {tile.author && (
        <span style={labelStyle(theme, clamp(size * 0.4, 1.1, 1.8), theme.colors.muted)}>— {tile.author}</span>
      )}
    </div>
  );
}
