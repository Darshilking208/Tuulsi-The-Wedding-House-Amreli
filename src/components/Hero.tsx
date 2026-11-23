import { ArrowRight } from 'lucide-react';
import { STORE_INFO, type Outfit } from '../data/catalog';
import { formatInr } from '../utils/rentalLogic';
import { SafeImage } from './SafeImage';

interface HeroProps {
  featuredOutfit: Outfit;
  onInspectFeatured: (outfit: Outfit) => void;
}

export function Hero({ featuredOutfit, onInspectFeatured }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E5DDD0] bg-[#FAF7F2]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#6A1520]">
              {STORE_INFO.fullName} · {STORE_INFO.city}, {STORE_INFO.state}
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.4vw,4.15rem)] font-semibold leading-[1.06] tracking-tight text-[#1F1715] [text-wrap:balance]">
              Royal Wedding Attire, Tailored for Rent.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5E524C]">
              Curated Sherwanis, Indo-Westerns, Jodhpuris, Koti-Kurtas, and reception Blazers for
              Men and Kids. Steam-sanitized, custom-fitted at our Amreli studio, and styled with
              matching safa, mala, and stole ensembles.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#6A1520] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors duration-150 hover:bg-[#4F0E17] whitespace-nowrap shrink-0"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onInspectFeatured(featuredOutfit)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#C9B99F] bg-transparent px-5 py-3 text-sm font-medium text-[#1F1715] transition-colors duration-150 hover:border-[#6A1520] hover:text-[#6A1520] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inspect Featured Sherwani</span>
              </button>
            </div>

            <div className="mt-10 border-t border-[#E5DDD0] pt-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5E524C]">
                <span>{STORE_INFO.seasonTag}</span>
                <span aria-hidden="true">·</span>
                <span>Men &amp; Kids Sizing</span>
                <span aria-hidden="true">·</span>
                <span>Complimentary Amreli Fitting</span>
              </div>
            </div>
          </div>

          {/* Editorial Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-xl border border-[#E5DDD0] bg-[#F2ECE2] lg:min-h-[520px]">
              <SafeImage
                src={featuredOutfit.image}
                alt={featuredOutfit.imageAlt}
                loading="eager"
                fallbackLabel={featuredOutfit.name}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1F1715]/85 via-[#1F1715]/45 to-transparent p-6 pt-16 text-[#FAF7F2]">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-wide text-[#E7D8BF]">
                      {featuredOutfit.collectionNote} · {featuredOutfit.code}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold leading-tight">
                      {featuredOutfit.name}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInspectFeatured(featuredOutfit)}
                    className="rounded-md bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1F1715] transition-colors duration-150 hover:bg-[#F2ECE2] whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
                  >
                    Rent {formatInr(featuredOutfit.rentalPrice3Day)} / 3 Days
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
