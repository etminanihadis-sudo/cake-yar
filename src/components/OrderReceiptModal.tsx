import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
} from 'lucide-react';
import {
  DELIVERY_METHOD_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  formatDollarPrice,
  toPersianDigits,
} from '../data/cakes';
import { OrderReceipt } from '../types/bakery';

interface OrderReceiptModalProps {
  receipt: OrderReceipt | null;
  isRetrying: boolean;
  onRetryEmail: () => void;
  onStartNewOrder: () => void;
}

export function OrderReceiptModal({
  receipt,
  isRetrying,
  onRetryEmail,
  onStartNewOrder,
}: OrderReceiptModalProps) {
  const [copied, setCopied] = useState(false);

  if (!receipt) return null;

  const deliveryOption =
    DELIVERY_METHOD_OPTIONS.find((d) => d.id === receipt.deliveryMethod) ??
    DELIVERY_METHOD_OPTIONS[0];
  const paymentOption =
    PAYMENT_METHOD_OPTIONS.find((p) => p.id === receipt.customer.paymentMethod) ??
    PAYMENT_METHOD_OPTIONS[0];

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(receipt.formattedOrderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.getElementById(
        'fallback-order-copy-box',
      ) as HTMLTextAreaElement | null;
      if (textarea) {
        textarea.select();
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1716]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-receipt-title"
    >
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#E8DDD1] bg-[#FFFDF9] shadow-2xl">
        <div className="border-b border-[#EFE5DA] bg-[#FAF5EE] px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[#8C5E58]">رسید سفارش کیک‌یار</span>
              <h2
                id="order-receipt-title"
                className="mt-1 text-xl font-extrabold text-[#3B2322]"
              >
                شماره سفارش:{' '}
                <span dir="ltr" className="tabular-nums inline-block text-[#B85C72]">
                  {receipt.orderId}
                </span>
              </h2>
            </div>
            <span className="tabular-nums text-xs text-[#6B4B47]">
              {receipt.createdAt}
            </span>
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {receipt.emailStatus === 'sent' ? (
            <div className="flex items-start gap-3 rounded-2xl border border-[#BCE0C5] bg-[#F2FAF4] p-4 text-[#1E462A]">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#2E7D44]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold leading-6">
                  سفارش شما ثبت شد؛ بیکری برای تأیید با شما تماس می‌گیرد
                </p>
                <p className="mt-1 text-xs text-[#376342]">
                  رسید سفارش شما به همراه جزئیات کامل به بیکری ارسال شد.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4 rounded-2xl border border-[#F1C5BE] bg-[#FFF4F2] p-4 text-[#7A271A]">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C2412D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold leading-6">
                    ارسال خودکار ایمیل سفارش به بیکری انجام نشد
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#8E3B2E]">
                    {receipt.emailErrorMessage ||
                      'ارتباط با سرویس ارسال ایمیل ناموفق بود.'}{' '}
                    لطفاً متن کامل سفارش زیر را کپی کرده و مستقیماً برای بیکری ارسال کنید.
                  </p>
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="fallback-order-copy-box"
                    className="text-xs font-bold text-[#5C231A]"
                  >
                    متن کامل سفارش برای کپی‌کردن:
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onRetryEmail}
                      disabled={isRetrying}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#DFB3AB] bg-white px-3 py-1.5 text-xs font-semibold text-[#7A271A] transition-colors hover:bg-[#FAF5EE] disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${isRetrying ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{isRetrying ? 'در حال ارسال...' : 'تلاش مجدد'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#4A2C2A] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#3B2322]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>کپی متن سفارش</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <textarea
                  id="fallback-order-copy-box"
                  readOnly
                  rows={8}
                  value={receipt.formattedOrderText}
                  className="w-full rounded-2xl border border-[#E7C2BB] bg-white p-3.5 text-xs leading-6 text-[#3B2322] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-[#3B2322]">خلاصه سفارش</h3>

            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#EFE5DA] bg-[#FAF5EE]/70 p-4 text-xs sm:grid-cols-2">
              <div>
                <span className="text-[#8C5E58]">نام مشتری: </span>
                <span className="font-bold text-[#3B2322]">{receipt.customer.fullName}</span>
              </div>
              <div>
                <span className="text-[#8C5E58]">موبایل: </span>
                <span dir="ltr" className="tabular-nums font-bold text-[#3B2322]">
                  {receipt.customer.phone}
                </span>
              </div>
              <div>
                <span className="text-[#8C5E58]">روش دریافت: </span>
                <span className="font-bold text-[#3B2322]">{deliveryOption.label}</span>
              </div>
              <div>
                <span className="text-[#8C5E58]">روش پرداخت: </span>
                <span className="font-bold text-[#3B2322]">{paymentOption.label}</span>
              </div>
              {receipt.deliveryMethod === 'courier' && (
                <div className="sm:col-span-2">
                  <span className="text-[#8C5E58]">آدرس تحویل: </span>
                  <span className="font-bold text-[#3B2322]">{receipt.customer.address}</span>
                </div>
              )}
              {receipt.customer.notes && (
                <div className="sm:col-span-2">
                  <span className="text-[#8C5E58]">توضیحات: </span>
                  <span className="font-medium text-[#3B2322]">{receipt.customer.notes}</span>
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              {receipt.items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[#EFE5DA] bg-white p-3.5 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1 text-xs">
                    <p className="text-sm font-bold text-[#3B2322]">
                      {item.cake.name}{' '}
                      <span className="tabular-nums font-medium text-[#6B4B47]">
                        × {toPersianDigits(item.quantity)}
                      </span>
                    </p>
                    <p className="text-[#6B4B47]">
                      اندازه: {item.size.label} ({item.size.servings}) · خامه: {item.flavor.label}
                      {item.cakeText ? ` · متن: «${item.cakeText}»` : ''}
                    </p>
                    <p className="tabular-nums text-[#8C5E58]">
                      تحویل: {item.deliveryDate} ساعت {item.deliveryTime}
                    </p>
                  </div>
                  <span className="tabular-nums shrink-0 text-sm font-extrabold text-[#3B2322]">
                    {formatDollarPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 rounded-2xl bg-[#FAF5EE] p-4 text-sm">
              <div className="flex items-center justify-between text-[#6B4B47]">
                <span>جمع کیک‌ها</span>
                <span className="tabular-nums font-semibold text-[#3B2322]">
                  {formatDollarPrice(receipt.subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#6B4B47]">
                <span>هزینه ارسال</span>
                <span className="tabular-nums font-semibold text-[#3B2322]">
                  {receipt.deliveryFee === 0
                    ? 'رایگان'
                    : formatDollarPrice(receipt.deliveryFee)}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#E6D9CC] pt-2.5 text-base font-extrabold text-[#3B2322]">
                <span>مبلغ کل سفارش</span>
                <span className="tabular-nums">{formatDollarPrice(receipt.total)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#EFE5DA] bg-[#FAF5EE] px-6 py-4">
          <button
            type="button"
            onClick={onStartNewOrder}
            className="flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#4A2C2A] px-6 py-3 text-sm font-bold text-[#FAF5EE] transition-colors hover:bg-[#3B2322]"
          >
            ثبت سفارش جدید و بازگشت به کیک‌یار
          </button>
        </div>
      </div>
    </div>
  );
}
