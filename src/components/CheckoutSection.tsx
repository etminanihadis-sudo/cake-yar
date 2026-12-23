import { useState } from 'react';
import {
  Banknote,
  CreditCard,
  Landmark,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  DELIVERY_METHOD_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  formatDollarPrice,
  toPersianDigits,
} from '../data/cakes';
import {
  CartItem,
  CustomerFormData,
  CustomerFormErrors,
  DeliveryMethodId,
  PaymentMethodId,
} from '../types/bakery';
import { CakeImage } from './CakeImage';

interface CheckoutSectionProps {
  items: CartItem[];
  deliveryMethod: DeliveryMethodId;
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CustomerFormData;
  isSubmitting: boolean;
  onChangeCustomer: (updated: CustomerFormData) => void;
  onChangeDeliveryMethod: (method: DeliveryMethodId) => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onSubmitOrder: (validatedCustomer: CustomerFormData) => void;
}

export function CheckoutSection({
  items,
  deliveryMethod,
  subtotal,
  deliveryFee,
  total,
  customer,
  isSubmitting,
  onChangeCustomer,
  onChangeDeliveryMethod,
  onUpdateQuantity,
  onRemoveItem,
  onSubmitOrder,
}: CheckoutSectionProps) {
  const [errors, setErrors] = useState<CustomerFormErrors>({});

  const updateField = <K extends keyof CustomerFormData>(
    key: K,
    value: CustomerFormData[K],
  ) => {
    onChangeCustomer({ ...customer, [key]: value });
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: CustomerFormErrors = {};

    if (!customer.fullName.trim()) {
      nextErrors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
    }

    const normalizedDigits = customer.phone.replace(/[^\d۰-۹]/g, '');
    if (!customer.phone.trim()) {
      nextErrors.phone = 'لطفاً شماره موبایل را وارد کنید.';
    } else if (normalizedDigits.length < 10) {
      nextErrors.phone = 'شماره موبایل باید حداقل ۱۰ رقم باشد.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!customer.email.trim()) {
      nextErrors.email = 'لطفاً نشانی ایمیل را وارد کنید.';
    } else if (!emailRegex.test(customer.email.trim())) {
      nextErrors.email = 'فرمت ایمیل واردشده معتبر نیست.';
    }

    if (deliveryMethod === 'courier' && !customer.address.trim()) {
      nextErrors.address = 'برای ارسال با پیک، وارد کردن آدرس الزامی است.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;
    onSubmitOrder(customer);
  };

  const getPaymentIcon = (id: PaymentMethodId) => {
    if (id === 'card') return CreditCard;
    if (id === 'interac') return Landmark;
    return Banknote;
  };

  return (
    <section id="checkout" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="border-b border-[#E8DDD1] pb-5">
        <p className="text-xs font-semibold text-[#B85C72]">سبد سفارش و تسویه</p>
        <h2 className="mt-1.5 text-2xl font-extrabold text-[#3B2322] sm:text-3xl">
          تکمیل مشخصات و ثبت نهایی سفارش
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-[#E8DDD1] bg-[#FFFDF9] px-6 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF5EE] text-[#B85C72]">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-[#3B2322]">
            هنوز کیکی در سبد سفارش نیست
          </h3>
          <p className="mt-2 max-w-md text-sm leading-7 text-[#6B4B47]">
            ابتدا از کاتالوگ بالا یک یا چند کیک را انتخاب و شخصی‌سازی کنید؛ سپس فرم اطلاعات مشتری و روش پرداخت در اینجا فعال می‌شود.
          </p>
          <a
            href="#catalog"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-[#D16D84] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#BC586F]"
          >
            انتخاب کیک از کاتالوگ
          </a>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleFormSubmit}
            noValidate
            className="space-y-6 rounded-3xl border border-[#E8DDD1] bg-[#FFFDF9] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <h3 className="text-lg font-extrabold text-[#3B2322]">
                اطلاعات مشتری و تحویل
              </h3>
              <p className="mt-1 text-xs text-[#6B4B47]">
                پس از ثبت سفارش، بیکری از طریق شماره موبایل با شما تماس می‌گیرد.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="customer-fullname"
                  className="mb-1.5 block text-sm font-semibold text-[#3B2322]"
                >
                  نام و نام خانوادگی
                </label>
                <input
                  id="customer-fullname"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="مثلاً: سارا محمدی"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`min-h-[44px] w-full rounded-2xl border bg-white px-4 py-2.5 text-sm text-[#3B2322] placeholder:text-[#A38A85] focus:outline-none focus:ring-2 ${
                    errors.fullName
                      ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#FECACA]'
                      : 'border-[#DFD1C4] focus:border-[#C95F78] focus:ring-[#F3C5CE]'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="customer-phone"
                  className="mb-1.5 block text-sm font-semibold text-[#3B2322]"
                >
                  شماره موبایل
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  dir="ltr"
                  value={customer.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="0912 345 6789"
                  aria-invalid={Boolean(errors.phone)}
                  className={`tabular-nums min-h-[44px] w-full rounded-2xl border bg-white px-4 py-2.5 text-left text-sm text-[#3B2322] placeholder:text-right placeholder:text-[#A38A85] focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#FECACA]'
                      : 'border-[#DFD1C4] focus:border-[#C95F78] focus:ring-[#F3C5CE]'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="customer-email"
                className="mb-1.5 block text-sm font-semibold text-[#3B2322]"
              >
                ایمیل
              </label>
              <input
                id="customer-email"
                type="email"
                dir="ltr"
                value={customer.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="name@example.com"
                aria-invalid={Boolean(errors.email)}
                className={`min-h-[44px] w-full rounded-2xl border bg-white px-4 py-2.5 text-left text-sm text-[#3B2322] placeholder:text-[#A38A85] focus:outline-none focus:ring-2 ${
                  errors.email
                    ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#FECACA]'
                    : 'border-[#DFD1C4] focus:border-[#C95F78] focus:ring-[#F3C5CE]'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {deliveryMethod === 'courier' && (
              <div>
                <label
                  htmlFor="customer-address"
                  className="mb-1.5 block text-sm font-semibold text-[#3B2322]"
                >
                  آدرس کامل برای ارسال با پیک
                </label>
                <textarea
                  id="customer-address"
                  rows={2}
                  value={customer.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="خیابان، کوچه، پلاک، واحد و نام تحویل‌گیرنده"
                  aria-invalid={Boolean(errors.address)}
                  className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#3B2322] placeholder:text-[#A38A85] focus:outline-none focus:ring-2 ${
                    errors.address
                      ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#FECACA]'
                      : 'border-[#DFD1C4] focus:border-[#C95F78] focus:ring-[#F3C5CE]'
                  }`}
                />
                {errors.address && (
                  <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                    {errors.address}
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor="customer-notes"
                className="mb-1.5 block text-sm font-semibold text-[#3B2322]"
              >
                توضیحات (اختیاری)
              </label>
              <textarea
                id="customer-notes"
                rows={2}
                value={customer.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="نکته خاصی درباره رنگ تزئین، حساسیت غذایی یا هماهنگی تحویل..."
                className="w-full rounded-2xl border border-[#DFD1C4] bg-white px-4 py-3 text-sm text-[#3B2322] placeholder:text-[#A38A85] focus:border-[#C95F78] focus:outline-none focus:ring-2 focus:ring-[#F3C5CE]"
              />
            </div>

            <div className="border-t border-[#EFE5DA] pt-5">
              <span className="block text-sm font-bold text-[#3B2322]">
                انتخاب روش پرداخت
              </span>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PAYMENT_METHOD_OPTIONS.map((option) => {
                  const selected = customer.paymentMethod === option.id;
                  const Icon = getPaymentIcon(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => updateField('paymentMethod', option.id)}
                      className={`flex min-h-[84px] flex-col items-start justify-between rounded-2xl border p-3.5 text-right transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72] ${
                        selected
                          ? 'border-[#C95F78] bg-[#FDF1F4] ring-1 ring-[#C95F78]'
                          : 'border-[#E6D9CC] bg-[#FAF5EE]/60 hover:border-[#CFA8A3]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Icon
                          className={`h-4 w-4 ${
                            selected ? 'text-[#B85C72]' : 'text-[#8C5E58]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-bold text-[#3B2322]">
                          {option.label}
                        </span>
                      </div>
                      <span className="mt-2 text-xs leading-5 text-[#6B4B47]">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[50px] w-full items-center justify-center rounded-2xl bg-[#4A2C2A] px-6 py-3.5 text-base font-bold text-[#FAF5EE] shadow-sm transition-colors duration-150 hover:bg-[#3B2322] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72]"
            >
              {isSubmitting
                ? 'در حال ارسال سفارش...'
                : customer.paymentMethod === 'card'
                  ? 'ادامه به پرداخت کارت بانکی'
                  : 'ثبت نهایی سفارش'}
            </button>
          </form>

          <div className="space-y-5 rounded-3xl border border-[#E8DDD1] bg-[#FFFDF9] p-6 sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-[#3B2322]">خلاصه سبد سفارش</h3>
              <span className="tabular-nums text-xs font-medium text-[#8C5E58]">
                {toPersianDigits(items.reduce((sum, i) => sum + i.quantity, 0))} عدد کیک
              </span>
            </div>

            <div className="space-y-3.5">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="rounded-2xl border border-[#EFE5DA] bg-[#FAF5EE]/60 p-3.5"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#EFE5DA]">
                      <CakeImage
                        src={item.cake.image}
                        alt={item.cake.name}
                        fallbackTone={item.cake.fallbackTone}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-bold text-[#3B2322]">
                          {item.cake.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`حذف ${item.cake.name}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#8C5E58] transition-colors hover:bg-[#F6DDE3] hover:text-[#9F1239]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#6B4B47]">
                        {item.size.label} ({item.size.servings}) · خامه {item.flavor.label}
                      </p>
                      {item.cakeText && (
                        <p className="mt-0.5 text-xs text-[#4A2C2A]">
                          متن: «{item.cakeText}»
                        </p>
                      )}
                      <p className="tabular-nums mt-0.5 text-xs text-[#8C5E58]">
                        {item.deliveryDate} ساعت {item.deliveryTime}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#E8DDD1] pt-2.5">
                    <div className="inline-flex items-center gap-1 rounded-xl border border-[#DFD1C4] bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                        aria-label="افزایش تعداد"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4A2C2A] hover:bg-[#FAF5EE]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="tabular-nums min-w-[24px] text-center text-xs font-bold text-[#3B2322]">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                        aria-label="کاهش تعداد"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-[#4A2C2A] hover:bg-[#FAF5EE]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="tabular-nums text-sm font-extrabold text-[#3B2322]">
                      {formatDollarPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-[#EFE5DA] pt-4">
              <span className="block text-xs font-bold text-[#3B2322]">
                روش دریافت
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {DELIVERY_METHOD_OPTIONS.map((option) => {
                  const active = deliveryMethod === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onChangeDeliveryMethod(option.id)}
                      className={`min-h-[42px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#C95F78] bg-[#FDF1F4] text-[#3B2322]'
                          : 'border-[#E6D9CC] bg-[#FAF5EE]/60 text-[#6B4B47] hover:border-[#CFA8A3]'
                      }`}
                    >
                      {option.label}{' '}
                      <span className="tabular-nums">
                        ({option.fee === 0 ? 'رایگان' : formatDollarPrice(option.fee)})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 border-t border-[#EFE5DA] pt-4 text-sm">
              <div className="flex items-center justify-between text-[#6B4B47]">
                <span>جمع مبالغ</span>
                <span className="tabular-nums font-semibold text-[#3B2322]">
                  {formatDollarPrice(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#6B4B47]">
                <span>هزینه ارسال</span>
                <span className="tabular-nums font-semibold text-[#3B2322]">
                  {deliveryFee === 0 ? 'رایگان' : formatDollarPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#E6D9CC] pt-3 text-base font-extrabold text-[#3B2322]">
                <span>مبلغ قابل پرداخت</span>
                <span className="tabular-nums text-lg">{formatDollarPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
