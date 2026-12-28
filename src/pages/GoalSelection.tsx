import { StagePlaceholder } from '../components/StagePlaceholder';
import { useHashRoute } from '../hooks/useHashRoute';
import { THEMES, isThemeId } from '../data/themes';
import { FORMATS } from '../data/formats';
import { CATEGORIES } from '../data/categories';
import { stockSrc } from '../utils/assets';
import type { BoardFormatId } from '../types/vision';

export default function GoalSelection() {
  const { params } = useHashRoute();
  const themeParam = params.get('theme');
  const formatParam = params.get('format');
  const theme = isThemeId(themeParam) ? THEMES[themeParam] : null;
  const format = formatParam && formatParam in FORMATS ? FORMATS[formatParam as BoardFormatId] : null;

  return (
    <StagePlaceholder
      step="Step 1 of 4 · Choose your focus"
      title={
        <>
          Which areas of life will you <em>transform?</em>
        </>
      }
      description="Here you'll pick from eight life categories, add your own and move on to describe each goal. This page is the next build milestone."
      milestone="Coming in Milestone 2: goal selection, goal details, editor & image uploader"
    >
      {(theme || format) && (
        <p className="mt-6 text-sm text-sand" aria-live="polite">
          Style carried over from the landing page:{' '}
          <span className="text-ivory">
            {[theme?.name, format && `${format.ratioLabel} ${format.label}`].filter(Boolean).join(' · ')}
          </span>
        </p>
      )}
      <ul aria-label="Life categories" className="mt-10 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
        {CATEGORIES.map((category) => (
          <li key={category.id} className="relative overflow-hidden rounded-2xl ring-1 ring-white/10">
            <img src={stockSrc(category.image, 'thumb')} alt="" className="aspect-[4/5] w-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
            <span className="absolute inset-x-3 bottom-3 flex items-center gap-2 text-left text-sm font-medium text-ivory">
              <category.icon className="h-4 w-4 shrink-0 text-gold" aria-hidden />
              {category.shortTitle}
            </span>
          </li>
        ))}
      </ul>
    </StagePlaceholder>
  );
}
