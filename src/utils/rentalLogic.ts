import type { Audience, Outfit, OutfitCategory } from '../data/catalog';

export type RentalDuration = 3 | 5;
export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface CatalogFilters {
  audience: 'all' | Audience;
  category: 'all' | OutfitCategory;
  searchQuery: string;
  sortBy: SortOption;
}

export interface RentalBagItem {
  cartKey: string;
  outfitId: string;
  code: string;
  name: string;
  category: OutfitCategory;
  audience: Audience;
  image: string;
  size: string;
  eventDate: string;
  durationDays: RentalDuration;
  includeAccessories: boolean;
  accessoryKitLabel: string;
  rentalFee: number;
  accessoryFee: number;
  securityDeposit: number;
}

export interface BagSummary {
  itemCount: number;
  rentalSubtotal: number;
  accessorySubtotal: number;
  totalRentalCharges: number;
  refundableDeposit: number;
  bookingAdvanceToken: number;
  balanceAtPickup: number;
}

export interface BookingFormInput {
  fullName: string;
  mobile: string;
  city: string;
  fittingDate: string;
  notes: string;
}

export interface BookingFormErrors {
  fullName?: string;
  mobile?: string;
  city?: string;
  fittingDate?: string;
}

export interface ConfirmedBooking {
  referenceId: string;
  createdAt: string;
  customer: BookingFormInput;
  items: RentalBagItem[];
  summary: BagSummary;
}

export function filterOutfits(outfits: Outfit[], filters: CatalogFilters): Outfit[] {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = outfits.filter((outfit) => {
    if (filters.audience !== 'all' && outfit.audience !== filters.audience) {
      return false;
    }
    if (filters.category !== 'all' && outfit.category !== filters.category) {
      return false;
    }
    if (query.length > 0) {
      const searchable = [
        outfit.name,
        outfit.category,
        outfit.collectionNote,
        outfit.colorTone,
        outfit.fabric,
        ...outfit.occasions,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  if (filters.sortBy === 'price-asc') {
    return [...filtered].sort((a, b) => a.rentalPrice3Day - b.rentalPrice3Day);
  }
  if (filters.sortBy === 'price-desc') {
    return [...filtered].sort((a, b) => b.rentalPrice3Day - a.rentalPrice3Day);
  }
  return filtered;
}

export function calculateItemRentalCost(
  outfit: Pick<Outfit, 'rentalPrice3Day' | 'accessoryKitPrice' | 'securityDeposit'>,
  durationDays: RentalDuration,
  includeAccessories: boolean
): {
  rentalFee: number;
  accessoryFee: number;
  totalRentalCharge: number;
  securityDeposit: number;
} {
  const rentalFee =
    durationDays === 5
      ? Math.round((outfit.rentalPrice3Day * 1.35) / 50) * 50
      : outfit.rentalPrice3Day;
  const accessoryFee = includeAccessories ? outfit.accessoryKitPrice : 0;

  return {
    rentalFee,
    accessoryFee,
    totalRentalCharge: rentalFee + accessoryFee,
    securityDeposit: outfit.securityDeposit,
  };
}

export function calculateBagSummary(items: RentalBagItem[]): BagSummary {
  const rentalSubtotal = items.reduce((sum, item) => sum + item.rentalFee, 0);
  const accessorySubtotal = items.reduce((sum, item) => sum + item.accessoryFee, 0);
  const totalRentalCharges = rentalSubtotal + accessorySubtotal;
  const refundableDeposit = items.reduce((sum, item) => sum + item.securityDeposit, 0);
  const bookingAdvanceToken =
    totalRentalCharges > 0 ? Math.round((totalRentalCharges * 0.25) / 50) * 50 : 0;
  const balanceAtPickup = Math.max(0, totalRentalCharges - bookingAdvanceToken);

  return {
    itemCount: items.length,
    rentalSubtotal,
    accessorySubtotal,
    totalRentalCharges,
    refundableDeposit,
    bookingAdvanceToken,
    balanceAtPickup,
  };
}

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateBookingForm(input: BookingFormInput): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const normalizedPhone = normalizeIndianMobile(input.mobile);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (input.city.trim().length < 2) {
    errors.city = 'Please enter your city or locality (e.g. Amreli, Rajkot).';
  }

  if (!input.fittingDate || Number.isNaN(Date.parse(input.fittingDate))) {
    errors.fittingDate = 'Select a preferred store fitting date.';
  }

  return errors;
}

export function generateBookingReference(date: Date = new Date()): string {
  const year = date.getFullYear();
  const serial = String(date.getTime()).slice(-4);
  return `TWH-${year}-${serial}`;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppInquiryUrl(booking: ConfirmedBooking, storePhoneRaw: string): string {
  const itemLines = booking.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.code}) — Size ${item.size}, ${item.durationDays} Days, Event ${item.eventDate}${
          item.includeAccessories ? ' + Accessories' : ''
        }`
    )
    .join('\n');

  const message = [
    `Namaste Tuulsi The Wedding House (Amreli),`,
    `Booking Ref: ${booking.referenceId}`,
    `Name: ${booking.customer.fullName.trim()} (${normalizeIndianMobile(booking.customer.mobile)})`,
    `City: ${booking.customer.city.trim()}`,
    `Preferred Fitting Date: ${booking.customer.fittingDate}`,
    ``,
    `Selected Rental Outfits:`,
    itemLines,
    ``,
    `Estimated Rental: ${formatInr(booking.summary.totalRentalCharges)} (Refundable Deposit: ${formatInr(booking.summary.refundableDeposit)})`,
  ].join('\n');

  return `https://wa.me/${storePhoneRaw}?text=${encodeURIComponent(message)}`;
}
