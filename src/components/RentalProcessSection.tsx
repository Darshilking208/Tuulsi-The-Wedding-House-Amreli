import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface RentalProcessSectionProps {
  onOpenBag: () => void;
}

const PROCESS_STEPS = [
  {
    index: '01.',
    title: 'Shortlist & Lock Dates',
    detail:
      'Browse Sherwanis, Indo-Westerns, Jodhpuris, Koti-Kurtas, Blazers, and Kids ensembles online, then reserve your fitting slot.',
  },
  {
    index: '02.',
    title: 'Custom Amreli Fitting',
    detail:
      'Try your shortlisted looks in person at our Amreli studio. Our master tailor adjusts sleeve length, shoulder line, and waist at no extra charge.',
  },
  {
    index: '03.',
    title: 'Steam-Pressed Pickup',
    detail:
      'Collect your freshly dry-cleaned, sanitized ensemble in a protective garment bag one day before your wedding celebration.',
  },
  {
    index: '04.',
    title: 'Effortless Return',
    detail:
      'Drop the outfit back after your event. We handle delicate dry cleaning and release your refundable security deposit immediately.',
  },
];

export function RentalProcessSection({ onOpenBag }: RentalProcessSectionProps) {
  return (
    <section
      id="rental-process"
      className="scroll-mt-20 border-y border-[#E5DDD0] bg-[#F2ECE2]/65"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Part 1: 4 Editorial Rental Steps */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wider text-[#6A1520]">
            The Tuulsi Rental Promise
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1F1715] sm:text-4xl [text-wrap:balance]">
            Couture Fit Without the Purchase Price
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div key={step.index} className="border-t border-[#D8CCB9] pt-5">
              <p className="font-serif text-2xl font-semibold text-[#6A1520]">{step.index}</p>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#1F1715]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5E524C]">{step.detail}</p>
            </div>
          ))}
        </div>

        {/* Part 2: Amreli Boutique Contact & Store Details */}
        <div
          id="amreli-store"
          className="scroll-mt-24 mt-16 grid grid-cols-1 gap-8 rounded-xl border border-[#E5DDD0] bg-[#FFFFFF] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#6A1520]">
              Visit Our Boutique
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1F1715]">
              {STORE_INFO.fullName} ({STORE_INFO.city})
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5E524C]">
              Serving grooms, families, and young guests across Amreli, Rajkot, Bhavnagar, and
              Saurashtra for the 2026–27 wedding season. Walk in for styling consultations or book a
              private family trial session.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 text-sm text-[#1F1715] sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#6A1520]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5E524C]">Call / WhatsApp</p>
                  <a
                    href={`tel:+${STORE_INFO.phoneRaw}`}
                    className="font-semibold hover:text-[#6A1520] tabular-nums"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6A1520]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5E524C]">Location</p>
                  <p className="font-semibold">
                    {STORE_INFO.city}, {STORE_INFO.state}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6A1520]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5E524C]">Store Hours</p>
                  <p className="font-medium">{STORE_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#6A1520]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#5E524C]">Instagram Lookbook</p>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold hover:text-[#6A1520]"
                  >
                    {STORE_INFO.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#E5DDD0] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-serif text-xl font-semibold text-[#1F1715]">
              Planning a Family Wedding?
            </p>
            <p className="text-sm leading-relaxed text-[#5E524C]">
              Coordinate matching Sherwanis, Jodhpuris, and Kids bandhgalas for the groom and groomsmen
              in a single fitting appointment.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenBag}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#6A1520] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#4F0E17] whitespace-nowrap cursor-pointer"
              >
                Schedule Store Trial
              </button>
              <a
                href={`tel:+${STORE_INFO.phoneRaw}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#C9B99F] px-5 py-2.5 text-xs font-semibold text-[#1F1715] transition-colors hover:border-[#6A1520] hover:text-[#6A1520] whitespace-nowrap"
              >
                Call {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
