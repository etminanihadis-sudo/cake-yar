import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Truck, X } from 'lucide-react';
import {
  DELIVERY_METHOD_OPTIONS,
  FLAVOR_OPTIONS,
  QUICK_TIME_SLOTS,
  SIZE_OPTIONS,
  formatDollarPrice,
  getDefaultDeliveryDate,
  getDeliveryFee,
  getTodayDate,
} from '../data/cakes';
import {
  CakeItem,
  CakeSizeId,
  CreamFlavorId,
  DeliveryMethodId,
} from '../types/bakery';
import { CakeImage } from './CakeImage';

interface CustomizeModalProps {
  cake: CakeItem | null;
  currentDeliveryMethod: DeliveryMethodId;
  onClose: () => void;
  onAddToCart: (params: {
    cake: CakeItem;
    sizeId: CakeSizeId;
    flavorId: CreamFlavorId;
    cakeText: string;
    deliveryDate: string;
    deliveryTime: string;
    deliveryMethod: DeliveryMethodId;
  }) => void;
}

export function CustomizeModal({
  cake,
  currentDeliveryMethod,
  onClose,
  onAddToCart,
}: CustomizeModalProps) {
  const [sizeId, setSizeId] = useState<CakeSizeId>('small');
  const [flavorId, setFlavorId] = useState<CreamFlavorId>('vanilla');
  const [cakeText, setCakeText] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(getDefaultDeliveryDate);
  const [deliveryTime, setDeliveryTime] = useState('16:00');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethodId>(
    currentDeliveryMethod,
  );
  const [dateError, setDateError] = useState('');

  useEffect(() => {
    if (cake) {
      setSizeId('small');
      setFlavorId(cake.defaultFlavor);
      setCakeText('');
      setDeliveryDate(getDefaultDeliveryDate());
      setDeliveryTime('16:00');
      setDeliveryMethod(currentDeliveryMethod);
      setDateError('');
    }
  }, [cake, currentDeliveryMethod]);

  useEffect(() => {
    if (!cake) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cake, onClose]);

  if (!cake) return null;

  const selectedSize =
    SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[0];
  const cakeUnitPrice = cake.basePrice + selectedSize.extraPrice;
  const deliveryFee = getDeliveryFee(deliveryMethod);
  const finalPreviewTotal = cakeUnitPrice + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deliveryDate) {
      setDateError('لطفاً تاریخ تحویل را انتخاب کنید.');
      return;
    }
    if (!deliveryTime) {
      setDateError('لطفاً ساعت تحویل را مشخص کنید.');
      return;
    }
    setDateError('');
    onAddToCart({
      cake,
      sizeId,
      flavorId,
      cakeText: cakeText.trim(),
      deliveryDate,
      deliveryTime,
      deliveryMethod,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#2A1716]/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-[#E8DDD1] bg-[#FFFDF9] shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#EFE5DA] bg-[#FAF5EE] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#EFE5DA]">
              <CakeImage
                src={cake.image}
                alt={cake.name}
                fallbackTone={cake.fallbackTone}
              />
            </div>
            <div>
              <h2
                id="customize-modal-title"
                className="text-lg font-extrabold text-[#3B2322]"
              >
                شخصی‌سازی {cake.name}
              </h2>
              <p className="tabular-nums text-xs font-medium text-[#6B4B47]">
                قیمت پایه: {formatDollarPrice(cake.basePrice)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره شخصی‌سازی"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#6B4B47] transition-colors hover:bg-[#EFE5DA] hover:text-[#3B2322] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-6">
            <div>
              <span className="block text-sm font-bold text-[#3B2322]">
                ۱. اندازه کیک
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {SIZE_OPTIONS.map((option) => {
                  const selected = sizeId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSizeId(option.id)}
                      className={`flex min-h-[72px] flex-col items-start justify-between rounded-2xl border p-3.5 text-right transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72] ${
                        selected
                          ? 'border-[#C95F78] bg-[#FDF1F4] ring-1 ring-[#C95F78]'
                          : 'border-[#E6D9CC] bg-[#FAF5EE]/60 hover:border-[#CFA8A3]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#3B2322]">
                          {option.label}
                        </span>
                        <span className="text-xs font-medium text-[#6B4B47]">
                          {option.servings}
                        </span>
                      </div>
                      <span
                        className={`mt-2 tabular-nums text-xs font-semibold ${
                          selected ? 'text-[#A63F58]' : 'text-[#7D5852]'
                        }`}
                      >
                        {option.priceNote}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-bold text-[#3B2322]">
                ۲. طعم خامه
              </span>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {FLAVOR_OPTIONS.map((flavor) => {
                  const selected = flavorId === flavor.id;
                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={() => setFlavorId(flavor.id)}
                      className={`flex min-h-[48px] items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72] ${
                        selected
                          ? 'border-[#C95F78] bg-[#FDF1F4] text-[#3B2322] ring-1 ring-[#C95F78]'
                          : 'border-[#E6D9CC] bg-[#FAF5EE]/60 text-[#5C3D39] hover:border-[#CFA8A3]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: flavor.swatchHex }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{flavor.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="cake-inscription-input"
                  className="block text-sm font-bold text-[#3B2322]"
                >
                  ۳. متن روی کیک (اختیاری)
                </label>
                <span className="text-xs font-medium text-[#8C5E58]">رایگان</span>
              </div>
              <input
                id="cake-inscription-input"
                type="text"
                maxLength={50}
                value={cakeText}
                onChange={(e) => setCakeText(e.target.value)}
                placeholder="مثلاً: تولدت مبارک یا سالگردمون مبارک"
                className="mt-2.5 min-h-[44px] w-full rounded-2xl border border-[#DFD1C4] bg-white px-4 py-2.5 text-sm text-[#3B2322] placeholder:text-[#A38A85] focus:border-[#C95F78] focus:outline-none focus:ring-2 focus:ring-[#F3C5CE]"
              />
            </div>

            <div>
              <span className="block text-sm font-bold text-[#3B2322]">
                ۴. تاریخ و ساعت تحویل
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="delivery-date-input"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#6B4B47]"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>تاریخ تحویل</span>
                  </label>
                  <input
                    id="delivery-date-input"
                    type="date"
                    min={getTodayDate()}
                    value={deliveryDate}
                    onChange={(e) => {
                      setDeliveryDate(e.target.value);
                      setDateError('');
                    }}
                    className="tabular-nums min-h-[44px] w-full rounded-2xl border border-[#DFD1C4] bg-white px-4 py-2 text-sm text-[#3B2322] focus:border-[#C95F78] focus:outline-none focus:ring-2 focus:ring-[#F3C5CE]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="delivery-time-input"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#6B4B47]"
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>ساعت تحویل</span>
                  </label>
                  <input
                    id="delivery-time-input"
                    type="time"
                    value={deliveryTime}
                    onChange={(e) => {
                      setDeliveryTime(e.target.value);
                      setDateError('');
                    }}
                    className="tabular-nums min-h-[44px] w-full rounded-2xl border border-[#DFD1C4] bg-white px-4 py-2 text-sm text-[#3B2322] focus:border-[#C95F78] focus:outline-none focus:ring-2 focus:ring-[#F3C5CE]"
                  />
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#8C5E58]">ساعت‌های پیشنهادی:</span>
                {QUICK_TIME_SLOTS.map((slot, index) => {
                  const slot24 = ['10:00', '13:00', '16:00', '19:00'][index];
                  const active = deliveryTime === slot24;
                  return (
                    <button
                      key={slot24}
                      type="button"
                      onClick={() => setDeliveryTime(slot24)}
                      className={`tabular-nums min-h-[34px] rounded-xl border px-3 py-1 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#C95F78] bg-[#FDF1F4] text-[#3B2322]'
                          : 'border-[#E6D9CC] bg-[#FAF5EE] text-[#6B4B47] hover:border-[#CFA8A3]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>

              {dateError && (
                <p className="mt-2 text-xs font-medium text-[#B91C1C]" role="alert">
                  {dateError}
                </p>
              )}
            </div>

            <div>
              <span className="block text-sm font-bold text-[#3B2322]">
                ۵. روش دریافت
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {DELIVERY_METHOD_OPTIONS.map((option) => {
                  const selected = deliveryMethod === option.id;
                  const Icon = option.id === 'pickup' ? MapPin : Truck;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setDeliveryMethod(option.id)}
                      className={`flex min-h-[72px] items-start gap-3 rounded-2xl border p-3.5 text-right transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72] ${
                        selected
                          ? 'border-[#C95F78] bg-[#FDF1F4] ring-1 ring-[#C95F78]'
                          : 'border-[#E6D9CC] bg-[#FAF5EE]/60 hover:border-[#CFA8A3]'
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          selected ? 'text-[#B85C72]' : 'text-[#8C5E58]'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#3B2322]">
                            {option.label}
                          </span>
                          <span className="tabular-nums text-xs font-bold text-[#4A2C2A]">
                            {option.fee === 0
                              ? 'رایگان'
                              : formatDollarPrice(option.fee)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-5 text-[#6B4B47]">
                          {option.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-[#EFE5DA] bg-[#FAF5EE] px-5 py-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 text-xs text-[#6B4B47]">
                  <span className="tabular-nums">
                    کیک و اندازه: {formatDollarPrice(cakeUnitPrice)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    هزینه ارسال:{' '}
                    {deliveryFee === 0 ? 'رایگان' : formatDollarPrice(deliveryFee)}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-[#4A2C2A]">
                    قیمت نهایی:
                  </span>
                  <span className="tabular-nums text-xl font-extrabold text-[#3B2322]">
                    {formatDollarPrice(finalPreviewTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-2xl bg-[#4A2C2A] px-6 py-3 text-sm font-bold text-[#FAF5EE] shadow-sm transition-colors duration-150 hover:bg-[#3B2322] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72]"
              >
                افزودن به سبد سفارش
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
