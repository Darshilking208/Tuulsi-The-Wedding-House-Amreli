import { Search, SlidersHorizontal } from 'lucide-react';
import type { Audience, Outfit, OutfitCategory } from '../data/catalog';
import {
  formatInr,
  type CatalogFilters,
  type SortOption,
} from '../utils/rentalLogic';
import { SafeImage } from './SafeImage';

interface CollectionSectionProps {
  outfits: Outfit[];
  totalCatalogCount: number;
  filters: CatalogFilters;
  onChangeFilters: (next: CatalogFilters) => void;
  onSelectOutfit: (outfit: Outfit) => void;
}

const AUDIENCE_TABS: Array<{ value: 'all' | Audience; label: string }> = [
  { value: 'all', label: 'All Wear' },
  { value: 'men', label: 'Men' },
  { value: 'kids', label: 'Kids' },
];

const CATEGORY_OPTIONS: Array<{ value: 'all' | OutfitCategory; label: string }> = [
  { value: 'all', label: 'All Styles' },
  { value: 'Sherwani', label: 'Sherwani' },
  { value: 'Indo-Western', label: 'Indo-Western' },
  { value: 'Jodhpuri', label: 'Jodhpuri' },
  { value: 'Koti-Kurta', label: 'Koti-Kurta' },
  { value: 'Blazer', label: 'Blazer' },
];

export function CollectionSection({
  outfits,
  totalCatalogCount,
  filters,
  onChangeFilters,
  onSelectOutfit,
}: CollectionSectionProps) {
  const handleReset = () => {
    onChangeFilters({
      audience: 'all',
      category: 'all',
      searchQuery: '',
      sortBy: 'featured',
    });
  };

  return (
    <section
      id="collections"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#E5DDD0] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#6A1520]">
            Curated Rental Archive
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1F1715] sm:text-4xl [text-wrap:balance]">
            The 2026–27 Wedding Collection
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5E524C]">
            Every garment includes pre-event steam pressing, minor sleeve and waist tailoring at
            our Amreli store, and post-wedding dry cleaning.
          </p>
        </div>

        {/* Audience Segmented Control */}
        <div
          role="group"
          aria-label="Filter by wearer"
          className="inline-flex self-start rounded-lg bg-[#F2ECE2] p-1 lg:self-auto"
        >
          {AUDIENCE_TABS.map((tab) => {
            const active = filters.audience === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    audience: tab.value,
                  })
                }
                className={`min-h-[38px] rounded-md px-4 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] text-[#6A1520] shadow-xs'
                    : 'text-[#5E524C] hover:text-[#1F1715]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category Filter Bar + Search & Sort */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter by outfit style"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORY_OPTIONS.map((cat) => {
            const active = filters.category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    category: cat.value,
                  })
                }
                className={`min-h-[40px] rounded-md border px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#6A1520] bg-[#6A1520] text-[#FAF7F2]'
                    : 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1F1715] hover:border-[#A68246]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-60">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E524C]"
              aria-hidden="true"
            />
            <label htmlFor="catalog-search" className="sr-only">
              Search outfits by style, fabric, or occasion
            </label>
            <input
              id="catalog-search"
              type="search"
              value={filters.searchQuery}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  searchQuery: e.target.value,
                })
              }
              placeholder="Search silk, ivory, sangeet..."
              className="h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FFFFFF] pl-9 pr-3 text-sm text-[#1F1715] placeholder:text-[#8A7D75] focus:border-[#6A1520] focus:outline-none"
            />
          </div>

          <div className="relative flex items-center">
            <SlidersHorizontal
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#5E524C]"
              aria-hidden="true"
            />
            <label htmlFor="catalog-sort" className="sr-only">
              Sort outfits
            </label>
            <select
              id="catalog-sort"
              value={filters.sortBy}
              onChange={(e) =>
                onChangeFilters({
                  ...filters,
                  sortBy: e.target.value as SortOption,
                })
              }
              className="h-10 rounded-md border border-[#E5DDD0] bg-[#FFFFFF] pl-8 pr-8 text-xs font-medium text-[#1F1715] focus:border-[#6A1520] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Rent: Low to High</option>
              <option value="price-desc">Rent: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-xs text-[#5E524C] tabular-nums" data-testid="catalog-count">
        Showing {outfits.length} of {totalCatalogCount} wedding ensembles
      </p>

      {/* Product Grid or Empty State */}
      {outfits.length === 0 ? (
        <div className="mt-8 rounded-xl border border-[#E5DDD0] bg-[#FFFFFF] px-6 py-14 text-center">
          <p className="font-serif text-2xl font-semibold text-[#1F1715]">
            No ensembles match these filters
          </p>
          <p className="mt-2 text-sm text-[#5E524C]">
            Try clearing your search term or switching back to all styles and wearers.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex min-h-[42px] items-center rounded-md bg-[#6A1520] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#4F0E17] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="catalog-grid"
        >
          {outfits.map((outfit) => (
            <article
              key={outfit.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#FFFFFF] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => onSelectOutfit(outfit)}
                aria-label={`Inspect ${outfit.name}`}
                className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2ECE2] text-left cursor-pointer"
              >
                <SafeImage
                  src={outfit.image}
                  alt={outfit.imageAlt}
                  fallbackLabel={outfit.name}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#5E524C]">
                  <span>
                    {outfit.category} · {outfit.audience === 'kids' ? 'Kids' : 'Men'}
                  </span>
                  <span className="text-[#6A1520] font-medium">{outfit.collectionNote}</span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#1F1715]">
                  <button
                    type="button"
                    onClick={() => onSelectOutfit(outfit)}
                    className="text-left transition-colors hover:text-[#6A1520] cursor-pointer"
                  >
                    {outfit.name}
                  </button>
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-[#5E524C] line-clamp-2">
                  {outfit.fabric}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-[#F2ECE2]">
                  <div>
                    <p className="text-base font-semibold text-[#1F1715] tabular-nums">
                      {formatInr(outfit.rentalPrice3Day)}{' '}
                      <span className="text-xs font-normal text-[#5E524C]">/ 3 days</span>
                    </p>
                    <p className="text-[11px] text-[#5E524C] tabular-nums">
                      Refundable deposit {formatInr(outfit.securityDeposit)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectOutfit(outfit)}
                    className="inline-flex min-h-[40px] items-center rounded-md border border-[#6A1520] px-4 py-2 text-xs font-semibold text-[#6A1520] transition-colors duration-150 hover:bg-[#6A1520] hover:text-[#FAF7F2] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Select Size
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
