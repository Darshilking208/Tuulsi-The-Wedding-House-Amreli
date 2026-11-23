import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import type { Outfit } from '../data/catalog';
import {
  calculateItemRentalCost,
  formatInr,
  type RentalBagItem,
  type RentalDuration,
} from '../utils/rentalLogic';
import { SafeImage } from './SafeImage';

interface OutfitDetailModalProps {
  outfit: Outfit | null;
  onClose: () => void;
  onAddToBag: (item: RentalBagItem) => void;
}

function getDefaultEventDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 14);
  return date.toISOString().slice(0, 10);
}

export function OutfitDetailModal({ outfit, onClose, onAddToBag }: OutfitDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [durationDays, setDurationDays] = useState<RentalDuration>(3);
  const [includeAccessories, setIncludeAccessories] = useState<boolean>(true);
  const [eventDate, setEventDate] = useState<string>(getDefaultEventDate);
  const [dateError, setDateError] = useState<string>('');

  useEffect(() => {
    if (outfit) {
      setSelectedSize(outfit.sizes[Math.min(2, outfit.sizes.length - 1)] ?? outfit.sizes[0]);
      setDurationDays(3);
      setIncludeAccessories(true);
      setEventDate(getDefaultEventDate());
      setDateError('');
    }
  }, [outfit]);

  useEffect(() => {
    if (!outfit) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [outfit, onClose]);

  if (!outfit) return null;

  const pricing = calculateItemRentalCost(outfit, durationDays, includeAccessories);

  const handleConfirm = () => {
    if (!eventDate || Number.isNaN(Date.parse(eventDate))) {
      setDateError('Please choose your wedding or function date.');
      return;
    }
    setDateError('');

    const cartKey = `${outfit.id}-${selectedSize}-${eventDate}-${durationDays}-${includeAccessories ? 'acc' : 'base'}`;
    onAddToBag({
      cartKey,
      outfitId: outfit.id,
      code: outfit.code,
      name: outfit.name,
      category: outfit.category,
      audience: outfit.audience,
      image: outfit.image,
      size: selectedSize,
      eventDate,
      durationDays,
      includeAccessories,
      accessoryKitLabel: outfit.accessoryKitLabel,
      rentalFee: pricing.rentalFee,
      accessoryFee: pricing.accessoryFee,
      securityDeposit: pricing.securityDeposit,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1715]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="outfit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close outfit details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD0] bg-[#FAF7F2]/95 text-[#1F1715] transition-colors hover:border-[#6A1520] hover:text-[#6A1520] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Sticky Image */}
          <div className="bg-[#F2ECE2] md:col-span-5">
            <div className="aspect-[3/4] w-full md:h-full md:aspect-auto">
              <SafeImage
                src={outfit.image}
                alt={outfit.imageAlt}
                loading="eager"
                fallbackLabel={outfit.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Contiguous Purchase / Rental Module */}
          <div className="flex flex-col p-6 sm:p-8 md:col-span-7">
            <p className="text-xs font-medium tracking-wider text-[#6A1520]">
              {outfit.category} · {outfit.audience === 'kids' ? 'Kids Collection' : 'Men Collection'} ·{' '}
              {outfit.code}
            </p>

            <h2
              id="outfit-modal-title"
              className="mt-2 font-serif text-3xl font-semibold leading-tight text-[#1F1715]"
            >
              {outfit.name}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#5E524C]">{outfit.description}</p>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#5E524C]">
              <span>Fabric: {outfit.fabric}</span>
              <span aria-hidden="true">·</span>
              <span>Tone: {outfit.colorTone}</span>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#1F1715]">
                  Select Size ({outfit.audience === 'kids' ? 'Age Group' : 'Chest Inches'})
                </span>
                <span className="text-xs text-[#5E524C]">Free minor fitting in Amreli</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Select size">
                {outfit.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] min-w-[54px] rounded-md border px-3 text-xs font-semibold transition-colors duration-100 cursor-pointer ${
                        active
                          ? 'border-[#6A1520] bg-[#6A1520] text-[#FAF7F2]'
                          : 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1F1715] hover:border-[#A68246]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Event Date & Rental Duration */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="outfit-event-date"
                  className="block text-xs font-semibold text-[#1F1715]"
                >
                  Wedding / Function Date
                </label>
                <div className="mt-2">
                  <input
                    id="outfit-event-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => {
                      setEventDate(e.target.value);
                      setDateError('');
                    }}
                    className="h-10 w-full rounded-md border border-[#E5DDD0] bg-[#FFFFFF] px-3 text-sm text-[#1F1715] focus:border-[#6A1520] focus:outline-none"
                  />
                </div>
                {dateError && (
                  <p className="mt-1 text-xs text-[#6A1520]" role="alert">
                    {dateError}
                  </p>
                )}
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#1F1715]">Rental Duration</span>
                <div
                  role="group"
                  aria-label="Select rental duration"
                  className="mt-2 grid grid-cols-2 gap-2"
                >
                  {([3, 5] as RentalDuration[]).map((days) => {
                    const active = durationDays === days;
                    return (
                      <button
                        key={days}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDurationDays(days)}
                        className={`min-h-[40px] rounded-md border px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'border-[#6A1520] bg-[#6A1520] text-[#FAF7F2]'
                            : 'border-[#E5DDD0] bg-[#FFFFFF] text-[#1F1715] hover:border-[#A68246]'
                        }`}
                      >
                        {days} Days {days === 3 ? 'Std' : 'Ext'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Accessory Kit Toggle */}
            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-lg border border-[#E5DDD0] bg-[#FFFFFF] p-4 transition-colors hover:border-[#A68246]">
              <input
                type="checkbox"
                checked={includeAccessories}
                onChange={(e) => setIncludeAccessories(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#6A1520]"
              />
              <div className="flex-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1F1715]">Add Matching Royal Accessories</span>
                  <span className="font-semibold text-[#6A1520] tabular-nums">
                    +{formatInr(outfit.accessoryKitPrice)}
                  </span>
                </div>
                <p className="mt-1 text-[#5E524C]">{outfit.accessoryKitLabel}</p>
              </div>
            </label>

            {/* Transparent Rental Price Breakdown */}
            <div className="mt-6 border-t border-[#E5DDD0] pt-4 text-sm">
              <div className="flex items-center justify-between text-xs text-[#5E524C]">
                <span>{durationDays}-Day Outfit Rental</span>
                <span className="tabular-nums">{formatInr(pricing.rentalFee)}</span>
              </div>
              {includeAccessories && (
                <div className="mt-1.5 flex items-center justify-between text-xs text-[#5E524C]">
                  <span>Matching Accessories Kit</span>
                  <span className="tabular-nums">{formatInr(pricing.accessoryFee)}</span>
                </div>
              )}
              <div className="mt-2.5 flex items-baseline justify-between border-t border-[#F2ECE2] pt-2.5">
                <span className="font-semibold text-[#1F1715]">Total Rental Charge</span>
                <span className="font-serif text-2xl font-semibold text-[#1F1715] tabular-nums">
                  {formatInr(pricing.totalRentalCharge)}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#5E524C] tabular-nums">
                + {formatInr(pricing.securityDeposit)} refundable security deposit (returned in full
                upon outfit return)
              </p>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#6A1520] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors duration-150 hover:bg-[#4F0E17] cursor-pointer"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Add to Rental Bag</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
