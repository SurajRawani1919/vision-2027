import { STOCK_IMAGE_IDS } from '../../data/stockImages';
import { stockSrc } from '../../utils/assets';
import { cn } from '../../utils/cn';

const COLUMNS = 8;
const PER_COLUMN = 8;
const RATIOS = ['4 / 5', '1 / 1', '3 / 4', '4 / 3'];

// Each column starts at a different point in the library so neighbours differ.
const columns = Array.from({ length: COLUMNS }, (_, col) =>
  Array.from({ length: PER_COLUMN }, (_, i) => STOCK_IMAGE_IDS[(col * 5 + i * 3) % STOCK_IMAGE_IDS.length]),
);

/**
 * A slowly drifting wall of vision-board photos behind the hero.
 * Each column holds its list twice and scrolls by 50%, so it loops seamlessly.
 */
export function CollageWall() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <div className="absolute -top-[18%] left-1/2 flex w-[170%] -translate-x-1/2 -rotate-[8deg] gap-4 opacity-55 sm:w-[140%] sm:gap-5 lg:w-[130%]">
        {columns.map((images, col) => (
          <div
            key={col}
            // 4 columns on phones, 6 on tablets, 8 on desktops.
            className={cn('min-w-0 flex-1', col >= 6 ? 'hidden lg:block' : col >= 4 && 'hidden sm:block')}
          >
            <div
              className={cn(
                'flex flex-col gap-4 pb-4 sm:gap-5 sm:pb-5',
                col % 2 ? 'animate-drift-down' : 'animate-drift-up',
              )}
              style={{ animationDuration: `${80 + col * 11}s` }}
            >
              {[...images, ...images].map((id, i) => (
                <img
                  key={i}
                  src={stockSrc(id, 'thumb')}
                  alt=""
                  draggable={false}
                  decoding="async"
                  className="w-full rounded-2xl object-cover"
                  style={{ aspectRatio: RATIOS[(i % PER_COLUMN + col) % RATIOS.length] }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
