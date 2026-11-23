import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, ShoppingBag, Trash2, X } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import {
  buildWhatsAppInquiryUrl,
  calculateBagSummary,
  formatInr,
  generateBookingReference,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormInput,
  type ConfirmedBooking,
  type RentalBagItem,
} from '../utils/rentalLogic';
import { SafeImage } from './SafeImage';

interface RentalBagDrawerProps {
  isOpen: boolean;
  items: RentalBagItem[];
  savedBookings: ConfirmedBooking[];
  onClose: () => void;
  onRemoveItem: (cartKey: string) => void;
  onConfirmBooking: (booking: ConfirmedBooking) => void;
}

const INITIAL_FORM: BookingFormInput = {
  fullName: '',
  mobile: '',
  city: 'Amreli',
  fittingDate: '',
  notes: '',
};

export function RentalBagDrawer({
  isOpen,
  items,
  savedBookings,
  onClose,
  onRemoveItem,
  onConfirmBooking,
}: RentalBagDrawerProps) {
  const [form, setForm] = useState<BookingFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [activeConfirmation, setActiveConfirmation] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const summary = calculateBagSummary(items);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const booking: ConfirmedBooking = {
      referenceId: generateBookingReference(new Date()),
      createdAt: new Date().toISOString(),
      customer: { ...form },
      items: [...items],
      summary,
    };

    setErrors({});
    setActiveConfirmation(booking);
    onConfirmBooking(booking);
    setForm(INITIAL_FORM);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1F1715]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rental-bag-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#E5DDD0] bg-[#FAF7F2] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5DDD0] px-6 py-4">
          <div>
            <h2 id="rental-bag-title" className="font-serif text-2xl font-semibold text-[#1F1715]">
              Rental Bag &amp; Trial Booking
            </h2>
            <p className="text-xs text-[#5E524C] tabular-nums">
              {activeConfirmation
                ? 'Reservation confirmed · Amreli Studio'
                : `${items.length} ${items.length === 1 ? 'ensemble' : 'ensembles'} shortlisted`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rental bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD0] text-[#1F1715] transition-colors hover:border-[#6A1520] hover:text-[#6A1520] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeConfirmation ? (
            <div className="rounded-xl border border-[#D8CCB9] bg-[#FFFFFF] p-6" data-testid="booking-confirmation">
              <div className="flex items-center gap-2.5 text-[#6A1520]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wider">
                  Trial Reservation Confirmed
                </span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1F1715]">
                Booking {activeConfirmation.referenceId}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#5E524C]">
                Thank you, <span className="font-semibold text-[#1F1715]">{activeConfirmation.customer.fullName}</span>.
                Your fitting appointment at {STORE_INFO.fullName} ({STORE_INFO.city}) is scheduled
                for <span className="font-semibold text-[#1F1715]">{activeConfirmation.customer.fittingDate}</span>.
              </p>

              <div className="mt-5 space-y-2 border-y border-[#E5DDD0] py-4 text-xs">
                {activeConfirmation.items.map((item) => (
                  <div key={item.cartKey} className="flex justify-between gap-3">
                    <span className="text-[#1F1715]">
                      {item.name} (Size {item.size} · {item.durationDays}d)
                    </span>
                    <span className="font-semibold text-[#1F1715] tabular-nums">
                      {formatInr(item.rentalFee + item.accessoryFee)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between pt-2 text-sm font-semibold text-[#1F1715]">
                  <span>Total Estimated Rental</span>
                  <span className="tabular-nums">
                    {formatInr(activeConfirmation.summary.totalRentalCharges)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5E524C]">
                  <span>Refundable Deposit (at pickup)</span>
                  <span className="tabular-nums">
                    {formatInr(activeConfirmation.summary.refundableDeposit)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={buildWhatsAppInquiryUrl(activeConfirmation, STORE_INFO.phoneRaw)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#6A1520] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] transition-colors hover:bg-[#4F0E17]"
                >
                  <span>Send Booking Summary on WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setActiveConfirmation(null)}
                  className="inline-flex min-h-[42px] w-full items-center justify-center rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1F1715] hover:border-[#6A1520] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center">
              <ShoppingBag className="mx-auto h-8 w-8 text-[#A68246]" aria-hidden="true" />
              <p className="mt-4 font-serif text-2xl font-semibold text-[#1F1715]">
                Your rental bag is empty
              </p>
              <p className="mt-2 text-sm text-[#5E524C]">
                Select any Sherwani, Indo-Western, Jodhpuri, Koti-Kurta, Blazer, or Kids outfit to
                choose your size and lock your wedding dates.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-md bg-[#6A1520] px-5 py-2.5 text-xs font-semibold text-[#FAF7F2] hover:bg-[#4F0E17] cursor-pointer"
              >
                Explore Collection
              </button>

              {savedBookings.length > 0 && (
                <div className="mt-10 border-t border-[#E5DDD0] pt-6 text-left">
                  <p className="text-xs font-semibold tracking-wider text-[#6A1520]">
                    Your Recent Reservations
                  </p>
                  <div className="mt-3 space-y-3">
                    {savedBookings.map((booking) => (
                      <div
                        key={booking.referenceId}
                        className="rounded-lg border border-[#E5DDD0] bg-[#FFFFFF] p-4 text-xs"
                      >
                        <div className="flex items-center justify-between font-semibold text-[#1F1715]">
                          <span>{booking.referenceId}</span>
                          <span className="tabular-nums">
                            {formatInr(booking.summary.totalRentalCharges)}
                          </span>
                        </div>
                        <p className="mt-1 text-[#5E524C]">
                          {booking.customer.fullName} · Fitting {booking.customer.fittingDate} ·{' '}
                          {booking.items.length} {booking.items.length === 1 ? 'outfit' : 'outfits'}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized Shortlist */}
              <ul className="space-y-3" aria-label="Selected rental outfits">
                {items.map((item) => (
                  <li
                    key={item.cartKey}
                    className="flex gap-4 rounded-lg border border-[#E5DDD0] bg-[#FFFFFF] p-3.5"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.code}
                      className="h-24 w-20 shrink-0 rounded-md object-cover object-top"
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-[#5E524C]">
                            {item.category} · Size {item.size}
                          </p>
                          <p className="font-serif text-lg font-semibold leading-snug text-[#1F1715]">
                            {item.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartKey)}
                          aria-label={`Remove ${item.name} from rental bag`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#5E524C] hover:bg-[#F2ECE2] hover:text-[#6A1520] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <p className="mt-1 text-xs text-[#5E524C]">
                        Event {item.eventDate} · {item.durationDays} Days
                        {item.includeAccessories ? ' · + Matching Accessories' : ''}
                      </p>

                      <div className="mt-auto pt-2 flex items-center justify-between text-xs">
                        <span className="text-[#5E524C] tabular-nums">
                          Deposit {formatInr(item.securityDeposit)}
                        </span>
                        <span className="font-semibold text-[#1F1715] tabular-nums">
                          {formatInr(item.rentalFee + item.accessoryFee)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Cost Summary */}
              <div className="rounded-lg border border-[#E5DDD0] bg-[#FFFFFF] p-4 text-xs space-y-2">
                <div className="flex justify-between text-[#5E524C]">
                  <span>Outfit Rentals</span>
                  <span className="tabular-nums">{formatInr(summary.rentalSubtotal)}</span>
                </div>
                {summary.accessorySubtotal > 0 && (
                  <div className="flex justify-between text-[#5E524C]">
                    <span>Royal Accessories Kits</span>
                    <span className="tabular-nums">{formatInr(summary.accessorySubtotal)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#F2ECE2] pt-2 text-sm font-semibold text-[#1F1715]">
                  <span>Total Rental Charges</span>
                  <span className="tabular-nums">{formatInr(summary.totalRentalCharges)}</span>
                </div>
                <div className="flex justify-between text-[#5E524C]">
                  <span>25% Token to Lock Dates (Pay at Store)</span>
                  <span className="font-medium text-[#6A1520] tabular-nums">
                    {formatInr(summary.bookingAdvanceToken)}
                  </span>
                </div>
                <div className="flex justify-between text-[#5E524C]">
                  <span>Refundable Security Deposit</span>
                  <span className="tabular-nums">{formatInr(summary.refundableDeposit)}</span>
                </div>
              </div>

              {/* Booking Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 rounded-xl border border-[#E5DDD0] bg-[#FFFFFF] p-5"
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#1F1715]">
                    Reserve Your Amreli Fitting Slot
                  </h3>
                  <p className="mt-1 text-xs text-[#5E524C]">
                    No online payment required now. Pay your 25% booking token only after trying the
                    outfits in person.
                  </p>
                </div>

                <div>
                  <label htmlFor="booking-name" className="block text-xs font-semibold text-[#1F1715]">
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g. Devansh Patel"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#6A1520]" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-xs font-semibold text-[#1F1715]"
                    >
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      id="booking-mobile"
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="10-digit mobile"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-[#6A1520]" role="alert">
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-city"
                      className="block text-xs font-semibold text-[#1F1715]"
                    >
                      City / Area
                    </label>
                    <input
                      id="booking-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Amreli"
                      className="mt-1.5 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-[#6A1520]" role="alert">
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-fitting-date"
                    className="block text-xs font-semibold text-[#1F1715]"
                  >
                    Preferred Fitting Date
                  </label>
                  <input
                    id="booking-fitting-date"
                    type="date"
                    value={form.fittingDate}
                    onChange={(e) => setForm({ ...form, fittingDate: e.target.value })}
                    className="mt-1.5 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
                  />
                  {errors.fittingDate && (
                    <p className="mt-1 text-xs text-[#6A1520]" role="alert">
                      {errors.fittingDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#1F1715]"
                  >
                    Fitting Notes (Optional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="e.g. Evening visit around 6 PM with family"
                    className="mt-1.5 h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-[#6A1520] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#4F0E17] cursor-pointer"
                >
                  Confirm Trial Reservation
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
