import test from 'node:test';
import assert from 'node:assert/strict';
import { OUTFIT_CATALOG } from '../data/catalog';
import {
  buildWhatsAppInquiryUrl,
  calculateBagSummary,
  calculateItemRentalCost,
  filterOutfits,
  formatInr,
  generateBookingReference,
  normalizeIndianMobile,
  validateBookingForm,
  type ConfirmedBooking,
  type RentalBagItem,
} from './rentalLogic';

test('filterOutfits filters by audience, category, search query, and sorts prices', () => {
  const kidsOnly = filterOutfits(OUTFIT_CATALOG, {
    audience: 'kids',
    category: 'all',
    searchQuery: '',
    sortBy: 'featured',
  });
  assert.equal(kidsOnly.length, 1);
  assert.equal(kidsOnly[0].id, 'twh-007');

  const sherwanis = filterOutfits(OUTFIT_CATALOG, {
    audience: 'men',
    category: 'Sherwani',
    searchQuery: '',
    sortBy: 'price-asc',
  });
  assert.equal(sherwanis.length, 2);
  assert.ok(sherwanis[0].rentalPrice3Day <= sherwanis[1].rentalPrice3Day);

  const searchResult = filterOutfits(OUTFIT_CATALOG, {
    audience: 'all',
    category: 'all',
    searchQuery: 'banarasi',
    sortBy: 'featured',
  });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].code, 'TWH-KK-05');
});

test('calculateItemRentalCost computes 3-day and 5-day rates with optional accessories', () => {
  const sherwani = OUTFIT_CATALOG[0]; // 4800 base, 850 accessories, 5000 deposit

  const standard = calculateItemRentalCost(sherwani, 3, false);
  assert.equal(standard.rentalFee, 4800);
  assert.equal(standard.accessoryFee, 0);
  assert.equal(standard.totalRentalCharge, 4800);
  assert.equal(standard.securityDeposit, 5000);

  const extendedWithAcc = calculateItemRentalCost(sherwani, 5, true);
  // 4800 * 1.35 = 6480 -> rounded to nearest 50 = 6500
  assert.equal(extendedWithAcc.rentalFee, 6500);
  assert.equal(extendedWithAcc.accessoryFee, 850);
  assert.equal(extendedWithAcc.totalRentalCharge, 7350);
});

test('calculateBagSummary totals rental charges, deposit, 25% token, and pickup balance', () => {
  const items: RentalBagItem[] = [
    {
      cartKey: 'a',
      outfitId: 'twh-002',
      code: 'TWH-SH-02',
      name: 'Gulbahar Ivory Floral Sherwani',
      category: 'Sherwani',
      audience: 'men',
      image: '/img.jpg',
      size: '40',
      eventDate: '2026-12-12',
      durationDays: 3,
      includeAccessories: true,
      accessoryKitLabel: 'Ivory Silk Safa',
      rentalFee: 4200,
      accessoryFee: 750,
      securityDeposit: 4500,
    },
    {
      cartKey: 'b',
      outfitId: 'twh-007',
      code: 'TWH-KD-07',
      name: 'Yuvraj Midnight Velvet Bandhgala',
      category: 'Jodhpuri',
      audience: 'kids',
      image: '/img2.jpg',
      size: '8-9Y',
      eventDate: '2026-12-12',
      durationDays: 3,
      includeAccessories: false,
      accessoryKitLabel: 'Miniature Brooch',
      rentalFee: 1650,
      accessoryFee: 0,
      securityDeposit: 1500,
    },
  ];

  const summary = calculateBagSummary(items);
  assert.equal(summary.itemCount, 2);
  assert.equal(summary.rentalSubtotal, 5850);
  assert.equal(summary.accessorySubtotal, 750);
  assert.equal(summary.totalRentalCharges, 6600);
  assert.equal(summary.refundableDeposit, 6000);
  // 25% of 6600 = 1650
  assert.equal(summary.bookingAdvanceToken, 1650);
  assert.equal(summary.balanceAtPickup, 4950);
});

test('validateBookingForm rejects invalid inputs and accepts clean Indian mobile formats', () => {
  const invalid = validateBookingForm({
    fullName: 'A',
    mobile: '12345',
    city: '',
    fittingDate: '',
    notes: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.mobile);
  assert.ok(invalid.city);
  assert.ok(invalid.fittingDate);

  assert.equal(normalizeIndianMobile('+91 63570 16751'), '6357016751');
  assert.equal(normalizeIndianMobile('06357016751'), '6357016751');

  const valid = validateBookingForm({
    fullName: 'Aarav Patel',
    mobile: '+91 98250 12345',
    city: 'Amreli',
    fittingDate: '2026-12-05',
    notes: 'Evening trial preferred',
  });
  assert.deepEqual(valid, {});
});

test('generateBookingReference and buildWhatsAppInquiryUrl format clean booking summaries', () => {
  const ref = generateBookingReference(new Date('2026-11-22T10:00:00Z'));
  assert.match(ref, /^TWH-2026-\d{4}$/);
  assert.equal(formatInr(4800), '₹4,800');

  const booking: ConfirmedBooking = {
    referenceId: ref,
    createdAt: '2026-11-22T10:00:00Z',
    customer: {
      fullName: 'Aarav Patel',
      mobile: '9825012345',
      city: 'Amreli',
      fittingDate: '2026-12-05',
      notes: '',
    },
    items: [
      {
        cartKey: 'k1',
        outfitId: 'twh-001',
        code: 'TWH-SH-01',
        name: 'Rajwada Champagne Silk Sherwani',
        category: 'Sherwani',
        audience: 'men',
        image: '/img.jpg',
        size: '40',
        eventDate: '2026-12-10',
        durationDays: 3,
        includeAccessories: true,
        accessoryKitLabel: 'Safa Kit',
        rentalFee: 4800,
        accessoryFee: 850,
        securityDeposit: 5000,
      },
    ],
    summary: {
      itemCount: 1,
      rentalSubtotal: 4800,
      accessorySubtotal: 850,
      totalRentalCharges: 5650,
      refundableDeposit: 5000,
      bookingAdvanceToken: 1400,
      balanceAtPickup: 4250,
    },
  };

  const url = buildWhatsAppInquiryUrl(booking, '916357016751');
  assert.ok(url.startsWith('https://wa.me/916357016751?text='));
  assert.ok(decodeURIComponent(url).includes(ref));
  assert.ok(decodeURIComponent(url).includes('Rajwada Champagne Silk Sherwani'));
});
