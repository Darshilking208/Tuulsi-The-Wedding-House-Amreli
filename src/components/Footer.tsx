import { STORE_INFO, type Audience, type OutfitCategory } from '../data/catalog';

interface FooterProps {
  onQuickFilter: (next: { audience: 'all' | Audience; category: 'all' | OutfitCategory }) => void;
}

export function Footer({ onQuickFilter }: FooterProps) {
  const handleSelectFilter = (audience: 'all' | Audience, category: 'all' | OutfitCategory) => {
    onQuickFilter({ audience, category });
    const el = document.getElementById('collections');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-[#E5DDD0] bg-[#1F1715] text-[#E7D8BF]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl font-semibold tracking-wide text-[#FAF7F2]">
              {STORE_INFO.brandName}
            </p>
            <p className="mt-1 text-xs tracking-wider text-[#C9B99F]">
              The Wedding House · {STORE_INFO.city}, {STORE_INFO.state}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C9B99F]">
              Premium men&apos;s and kids&apos; wedding outfits on rent — Sherwani, Indo-Western,
              Jodhpuri, Koti-Kurta, and Blazers with custom fitting.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#FAF7F2]">Collections</p>
            <ul className="mt-3 space-y-2 text-sm text-[#C9B99F]">
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('men', 'Sherwani')}
                  className="hover:text-[#FAF7F2] cursor-pointer"
                >
                  Groom Sherwanis
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('men', 'Indo-Western')}
                  className="hover:text-[#FAF7F2] cursor-pointer"
                >
                  Indo-Western Edit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('men', 'Jodhpuri')}
                  className="hover:text-[#FAF7F2] cursor-pointer"
                >
                  Jodhpuri &amp; Bandhgalas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('kids', 'all')}
                  className="hover:text-[#FAF7F2] cursor-pointer"
                >
                  Kids Royal Wear
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#FAF7F2]">Contact Studio</p>
            <ul className="mt-3 space-y-2 text-sm text-[#C9B99F]">
              <li>
                <a
                  href={`tel:+${STORE_INFO.phoneRaw}`}
                  className="hover:text-[#FAF7F2] tabular-nums"
                >
                  {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FAF7F2]"
                >
                  Instagram: {STORE_INFO.instagramHandle}
                </a>
              </li>
              <li>
                {STORE_INFO.city}, {STORE_INFO.state}
              </li>
              <li>{STORE_INFO.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#362A26] pt-6 flex flex-col gap-2 text-xs text-[#A99B89] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {STORE_INFO.fullName}. All rights reserved.</p>
          <p>Men &amp; Kids Wedding Outfits on Rent · Amreli</p>
        </div>
      </div>
    </footer>
  );
}
