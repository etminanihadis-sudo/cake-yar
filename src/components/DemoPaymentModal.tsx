import { useState } from 'react';
import { CreditCard, ShieldAlert, X } from 'lucide-react';
import { formatDollarPrice } from '../data/cakes';

interface DemoPaymentModalProps {
  isOpen: boolean;
  totalAmount: number;
  customerName: string;
  isSubmitting: boolean;
  onCancel: () => void;
  onConfirmDemoPayment: () => void;
}

export function DemoPaymentModal({
  isOpen,
  totalAmount,
  customerName,
  isSubmitting,
  onCancel,
  onConfirmDemoPayment,
}: DemoPaymentModalProps) {
  const [cardNumber, setCardNumber] = useState('6219 8610 4421 9085');
  const [expiry, setExpiry] = useState('08/08');
  const [cvv, setCvv] = useState('412');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmDemoPayment();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1716]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-payment-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E8DDD1] bg-[#FFFDF9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EFE5DA] bg-[#FAF5EE] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <CreditCard className="h-5 w-5 text-[#B85C72]" aria-hidden="true" />
            <h2
              id="demo-payment-title"
              className="text-base font-extrabold text-[#3B2322]"
            >
              صفحه پرداخت بانکی
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            aria-label="بستن صفحه پرداخت نمایشی"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#6B4B47] transition-colors hover:bg-[#EFE5DA] disabled:opacity-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-[#E7B6C2] bg-[#FDF1F4] p-4 text-[#4A2C2A]"
          >
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-[#B85C72]"
              aria-hidden="true"
            />
            <p className="text-sm font-bold leading-6">
              پرداخت نمایشی؛ در نسخه واقعی اینجا درگاه پرداخت امن قرار می‌گیرد
            </p>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#FAF5EE] px-4 py-3 text-sm">
            <span className="text-[#6B4B47]">مبلغ قابل پرداخت ({customerName})</span>
            <span className="tabular-nums text-lg font-extrabold text-[#3B2322]">
              {formatDollarPrice(totalAmount)}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="demo-card-number"
                className="mb-1.5 block text-xs font-semibold text-[#4A2C2A]"
              >
                شماره کارت (نمایشی)
              </label>
              <input
                id="demo-card-number"
                type="text"
                dir="ltr"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="tabular-nums min-h-[44px] w-full rounded-2xl border border-[#DFD1C4] bg-white px-4 py-2.5 text-left text-sm font-medium text-[#3B2322] focus:border-[#C95F78] focus:outline-none focus:ring-2 focus:ring-[#F3C5CE]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="demo-card-expiry"
                  className="mb-1.5 block text-xs font-semibold text-[#4A2C2A]"
                >
                  تاریخ انقضا
                </label>
                <input
                  id="demo-card-expiry"
                  type="text"
                  dir="ltr"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="tabular-nums min-h-[44px] w-full rounded-2xl border border-[#DFD1C4] bg-white px-4 py-2.5 text-left text-sm font-medium text-[#3B2322] focus:border-[#C95F78] focus:outline-none focus:ring-2 focus:ring-[#F3C5CE]"
                />
              </div>
              <div>
                <label
                  htmlFor="demo-card-cvv"
                  className="mb-1.5 block text-xs font-semibold text-[#4A2C2A]"
                >
                  کد امنیتی (CVV2)
                </label>
                <input
                  id="demo-card-cvv"
                  type="text"
                  dir="ltr"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  className="tabular-nums min-h-[44px] w-full rounded-2xl border border-[#DFD1C4] bg-white px-4 py-2.5 text-left text-sm font-medium text-[#3B2322] focus:border-[#C95F78] focus:outline-none focus:ring-2 focus:ring-[#F3C5CE]"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[48px] flex-1 items-center justify-center rounded-2xl bg-[#4A2C2A] px-5 py-3 text-sm font-bold text-[#FAF5EE] transition-colors hover:bg-[#3B2322] disabled:opacity-60"
            >
              {isSubmitting ? 'در حال ثبت سفارش...' : 'تأیید و پرداخت نمایشی'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="flex min-h-[48px] items-center justify-center rounded-2xl border border-[#DFD1C4] bg-[#FAF5EE] px-4 py-3 text-sm font-semibold text-[#4A2C2A] transition-colors hover:bg-[#EFE5DA] disabled:opacity-60"
            >
              بازگشت
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
