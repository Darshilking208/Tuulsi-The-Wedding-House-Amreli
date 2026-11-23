import { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import type { Outfit } from '../data/catalog';
import { formatInr } from '../utils/rentalLogic';

interface StylistRecommendation {
  functionName: string;
  outfitId: string;
  whyItWorks: string;
  accessoryStyling: string;
}

interface StylistPlan {
  headline: string;
  editorialSummary: string;
  recommendations: StylistRecommendation[];
  fittingTip: string;
}

interface StylistSectionProps {
  catalog: Outfit[];
  onInspectOutfit: (outfit: Outfit) => void;
}

const WEARER_ROLES = [
  'Groom',
  "Groom's Brother / Best Man",
  'Father of Groom / Bride',
  'Young Boy (Kids Wear)',
  'Wedding Guest',
];

const FUNCTION_OPTIONS = [
  'Haldi / Mandap Muhurat',
  'Mehendi',
  'Sangeet Night',
  'Wedding Pheras',
  'Evening Reception',
];

export function StylistSection({ catalog, onInspectOutfit }: StylistSectionProps) {
  const [wearerRole, setWearerRole] = useState<string>('Groom');
  const [selectedFunctions, setSelectedFunctions] = useState<string[]>([
    'Sangeet Night',
    'Wedding Pheras',
  ]);
  const [partnerPalette, setPartnerPalette] = useState<string>(
    'Crimson Red & Antique Gold Bridal Lehenga'
  );
  const [budgetPerOutfit, setBudgetPerOutfit] = useState<string>('₹2,500 – ₹5,000 per outfit');
  const [notes, setNotes] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [plan, setPlan] = useState<StylistPlan | null>(null);

  const toggleFunction = (fn: string) => {
    setSelectedFunctions((prev) =>
      prev.includes(fn) ? prev.filter((item) => item !== fn) : [...prev, fn]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFunctions.length === 0) {
      setErrorMessage('Select at least one wedding function so our stylist can curate your looks.');
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setPlan(null);

    try {
      const response = await fetch('/api/stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wearerRole,
          functions: selectedFunctions,
          partnerPalette,
          budgetPerOutfit,
          notes,
        }),
      });

      const data = (await response.json()) as { plan?: StylistPlan; error?: string };
      if (!response.ok || !data.plan) {
        setErrorMessage(
          data.error || 'Unable to generate a styling plan right now. Please try again.'
        );
        return;
      }

      setPlan(data.plan);
    } catch {
      setErrorMessage(
        'Network error while connecting to the Tuulsi Wedding Stylist. Please check your connection and retry.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="stylist"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Brief Form */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wider text-[#6A1520]">
            Personal Styling Concierge
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1F1715] sm:text-4xl [text-wrap:balance]">
            Plan Your Multi-Function Wedding Wardrobe
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5E524C]">
            Share your wedding functions, the bride or family palette, and your budget. Our
            deep-reasoning Wedding Stylist pairs exact outfits from Tuulsi&apos;s Amreli rental
            archive with safa, stole, and lighting advice.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5 rounded-xl border border-[#E5DDD0] bg-[#FFFFFF] p-6"
          >
            <div>
              <label htmlFor="stylist-role" className="block text-xs font-semibold text-[#1F1715]">
                Who Are We Styling?
              </label>
              <select
                id="stylist-role"
                value={wearerRole}
                onChange={(e) => setWearerRole(e.target.value)}
                className="mt-2 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
              >
                {WEARER_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className="text-xs font-semibold text-[#1F1715]">
                Select Wedding Functions
              </legend>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {FUNCTION_OPTIONS.map((fn) => {
                  const selected = selectedFunctions.includes(fn);
                  return (
                    <button
                      key={fn}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleFunction(fn)}
                      className={`min-h-[38px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#6A1520] bg-[#6A1520] text-[#FAF7F2]'
                          : 'border-[#E5DDD0] bg-[#FAF7F2] text-[#1F1715] hover:border-[#A68246]'
                      }`}
                    >
                      {fn}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="stylist-palette"
                className="block text-xs font-semibold text-[#1F1715]"
              >
                Bride&apos;s Outfit or Family Color Theme
              </label>
              <input
                id="stylist-palette"
                type="text"
                value={partnerPalette}
                onChange={(e) => setPartnerPalette(e.target.value)}
                placeholder="e.g. Pastel Blush Pink, Deep Maroon, Ivory & Gold"
                className="mt-2 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] placeholder:text-[#8A7D75] focus:border-[#6A1520] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="stylist-budget"
                className="block text-xs font-semibold text-[#1F1715]"
              >
                Target Rental Budget
              </label>
              <select
                id="stylist-budget"
                value={budgetPerOutfit}
                onChange={(e) => setBudgetPerOutfit(e.target.value)}
                className="mt-2 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
              >
                <option value="Under ₹2,500 per outfit">Under ₹2,500 per outfit</option>
                <option value="₹2,500 – ₹5,000 per outfit">₹2,500 – ₹5,000 per outfit</option>
                <option value="Flexible — best couture match">Flexible — best couture match</option>
              </select>
            </div>

            <div>
              <label htmlFor="stylist-notes" className="block text-xs font-semibold text-[#1F1715]">
                Venue, Weather, or Style Preferences (Optional)
              </label>
              <textarea
                id="stylist-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Daytime outdoor mandap in Amreli, prefer breathable ivory silk"
                className="mt-2 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] p-3 text-sm text-[#1F1715] placeholder:text-[#8A7D75] focus:border-[#6A1520] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#6A1520] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#4F0E17] disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Curating Styling Dossier...</span>
                </>
              ) : (
                <>
                  <span>Generate Styling Plan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Output Canvas */}
        <div className="lg:col-span-7">
          <div className="min-h-[420px] rounded-xl border border-[#E5DDD0] bg-[#FFFFFF] p-6 sm:p-8">
            {loading && (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center">
                <Loader2 className="h-7 w-7 animate-spin text-[#6A1520]" aria-hidden="true" />
                <p className="mt-4 font-serif text-2xl font-semibold text-[#1F1715]">
                  Designing your wedding wardrobe
                </p>
                <p className="mt-2 max-w-md text-sm text-[#5E524C]">
                  Evaluating color harmony, ceremony lighting, fabric weight, and matching
                  accessories across Tuulsi&apos;s Amreli catalog.
                </p>
              </div>
            )}

            {!loading && errorMessage && (
              <div
                role="alert"
                className="flex min-h-[340px] flex-col justify-center rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] p-6"
              >
                <p className="text-xs font-semibold tracking-wider text-[#6A1520]">
                  Stylist Service Unavailable
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1F1715]">
                  Could Not Generate AI Styling Plan
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E524C]">{errorMessage}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="#collections"
                    className="inline-flex min-h-[42px] items-center rounded-md bg-[#6A1520] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#4F0E17]"
                  >
                    Browse Catalog Directly
                  </a>
                </div>
              </div>
            )}

            {!loading && !errorMessage && !plan && (
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#5E524C]">
                    Your Curated Lookbook Preview
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1F1715]">
                    Tailored Function-by-Function Guidance
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5E524C]">
                    Submit your wedding brief on the left for a bespoke, deep-reasoning outfit
                    roadmap mapped directly to garments in stock at Tuulsi The Wedding House.
                  </p>
                </div>

                {/* Popular Amreli Ceremony Pairings (clickable catalog shortcuts) */}
                <div className="space-y-3 border-t border-[#E5DDD0] pt-6">
                  <p className="text-xs font-semibold tracking-wider text-[#6A1520]">
                    Popular Amreli Ceremony Pairings
                  </p>
                  <div className="space-y-2.5">
                    {[
                      {
                        occasion: 'Daytime Wedding Pheras',
                        outfitId: 'twh-002',
                        note: 'Pairs effortlessly with crimson, coral, or pastel bridal lehengas.',
                      },
                      {
                        occasion: 'Sangeet & Ring Ceremony',
                        outfitId: 'twh-003',
                        note: 'Sharp evening silhouette with silver paisley embroidery for stage lighting.',
                      },
                      {
                        occasion: 'Family & Kids Coordination',
                        outfitId: 'twh-007',
                        note: 'Soft cotton-lined midnight velvet tailored for young family guests.',
                      },
                    ].map((sample) => {
                      const match = catalog.find((o) => o.id === sample.outfitId);
                      if (!match) return null;
                      return (
                        <div
                          key={sample.outfitId}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-3"
                        >
                          <div>
                            <p className="text-[11px] font-medium text-[#6A1520]">
                              {sample.occasion}
                            </p>
                            <p className="font-serif text-lg font-semibold text-[#1F1715]">
                              {match.name}
                            </p>
                            <p className="text-xs text-[#5E524C]">{sample.note}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onInspectOutfit(match)}
                            className="inline-flex min-h-[38px] items-center rounded-md border border-[#C9B99F] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#1F1715] transition-colors hover:border-[#6A1520] hover:text-[#6A1520] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Inspect
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-[#E5DDD0] pt-6 sm:grid-cols-3">
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1F1715]">Color Harmony</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E524C]">
                      Balanced contrast with the bride&apos;s lehenga and venue florals.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1F1715]">
                      Accessory Pairing
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E524C]">
                      Matched safa folds, pearl malas, brooches, and mojaris.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1F1715]">
                      Direct Reserve
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#5E524C]">
                      Inspect and add recommended looks straight into your Rental Bag.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!loading && plan && (
              <div>
                <p className="text-xs font-medium tracking-wider text-[#6A1520]">
                  Bespoke Styling Dossier
                </p>
                <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1F1715]">
                  {plan.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E524C]">
                  {plan.editorialSummary}
                </p>

                <div className="mt-6 space-y-5">
                  {plan.recommendations.map((rec, idx) => {
                    const matchedOutfit = catalog.find((o) => o.id === rec.outfitId);
                    return (
                      <div
                        key={`${rec.functionName}-${idx}`}
                        className="rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] p-5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-xs font-semibold tracking-wide text-[#6A1520]">
                            {rec.functionName}
                          </p>
                          {matchedOutfit && (
                            <span className="text-xs font-semibold text-[#1F1715] tabular-nums">
                              {formatInr(matchedOutfit.rentalPrice3Day)} / 3 days
                            </span>
                          )}
                        </div>

                        <h4 className="mt-1 font-serif text-xl font-semibold text-[#1F1715]">
                          {matchedOutfit ? matchedOutfit.name : rec.outfitId}
                        </h4>

                        <p className="mt-2 text-sm leading-relaxed text-[#5E524C]">
                          {rec.whyItWorks}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#1F1715]">
                          <span className="font-semibold">Accessories:</span> {rec.accessoryStyling}
                        </p>

                        {matchedOutfit && (
                          <button
                            type="button"
                            onClick={() => onInspectOutfit(matchedOutfit)}
                            className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#6A1520] px-3.5 py-1.5 text-xs font-semibold text-[#6A1520] transition-colors hover:bg-[#6A1520] hover:text-[#FAF7F2] cursor-pointer"
                          >
                            <span>Inspect &amp; Reserve This Outfit</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-[#E5DDD0] pt-4 text-xs leading-relaxed text-[#5E524C]">
                  <span className="font-semibold text-[#1F1715]">Amreli Fitting Note: </span>
                  {plan.fittingTip}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
