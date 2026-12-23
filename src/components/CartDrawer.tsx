import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  DELIVERY_METHOD_OPTIONS,
  formatDollarPrice,
  toPersianDigits,
} from '../data/cakes';
import { CartItem, DeliveryMethodId } from '../types/bakery';
import { CakeImage } from './CakeImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  deliveryMethod: DeliveryMethodId;
  subtotal: number;
  deliveryFee: number;
  total: number;
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onChangeDeliveryMethod: (method: DeliveryMethodId) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  deliveryMethod,
  subtotal,
  deliveryFee,
  total,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onChangeDeliveryMethod,
  onProceedToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#2A1716]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EFE5DA] bg-[#FAF5EE] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B85C72]" aria-hidden="true" />
            <h2
              id="cart-drawer-title"
              className="text-lg font-extrabold text-[#3B2322]"
            >
              سبد سفارش
            </h2>
            <span className="tabular-nums text-xs font-medium text-[#8C5E58]">
              ({toPersianDigits(totalCount)} مورد)
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن سبد سفارش"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#6B4B47] transition-colors hover:bg-[#EFE5DA] hover:text-[#3B2322] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF5EE] text-[#B85C72]">
              <ShoppingBag className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-[#3B2322]">
              سبد سفارش شما خالی است
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-[#6B4B47]">
              از کاتالوگ کیک‌یار، کیک دلخواه خود را انتخاب و با اندازه و طعم خامه موردنظر شخصی‌سازی کنید.
            </p>
            <a
              href="#catalog"
              onClick={onClose}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-[#4A2C2A] px-6 py-2.5 text-sm font-bold text-[#FAF5EE] transition-colors hover:bg-[#3B2322]"
            >
              مشاهده کاتالوگ کیک‌ها
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="rounded-2xl border border-[#E8DDD1] bg-[#FAF5EE]/60 p-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#EFE5DA]">
                      <CakeImage
                        src={item.cake.image}
                        alt={item.cake.name}
                        fallbackTone={item.cake.fallbackTone}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#3B2322]">
                          {item.cake.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`حذف ${item.cake.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8C5E58] transition-colors hover:bg-[#F6DDE3] hover:text-[#9F1239]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-1.5 space-y-1 text-xs text-[#6B4B47]">
                        <p>
                          اندازه: {item.size.label} ({item.size.servings}) · خامه: {item.flavor.label}
                        </p>
                        {item.cakeText && (
                          <p className="text-[#4A2C2A]">
                            نوشته روی کیک: «{item.cakeText}»
                          </p>
                        )}
                        <p className="tabular-nums">
                          تحویل: {item.deliveryDate} ساعت {item.deliveryTime}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#E8DDD1] pt-3">
                    <div className="inline-flex items-center gap-1 rounded-xl border border-[#DFD1C4] bg-white p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                        aria-label="افزایش تعداد"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4A2C2A] transition-colors hover:bg-[#FAF5EE]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="tabular-nums min-w-[28px] text-center text-sm font-bold text-[#3B2322]">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                        aria-label="کاهش تعداد"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4A2C2A] transition-colors hover:bg-[#FAF5EE]"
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

              <div className="rounded-2xl border border-[#E8DDD1] bg-white p-4">
                <span className="block text-xs font-bold text-[#3B2322]">
                  روش دریافت سفارش
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {DELIVERY_METHOD_OPTIONS.map((option) => {
                    const active = deliveryMethod === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => onChangeDeliveryMethod(option.id)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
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
            </div>

            <div className="border-t border-[#EFE5DA] bg-[#FAF5EE] px-5 py-4">
              <div className="space-y-2 text-sm">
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
                <div className="flex items-center justify-between border-t border-[#E6D9CC] pt-2.5 text-base font-extrabold text-[#3B2322]">
                  <span>مبلغ قابل پرداخت</span>
                  <span className="tabular-nums">{formatDollarPrice(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onProceedToCheckout}
                className="mt-4 flex min-h-[48px] w-full items-center justify-center rounded-2xl bg-[#D16D84] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#BC586F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A2C2A]"
              >
                ادامه و ثبت سفارش
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
