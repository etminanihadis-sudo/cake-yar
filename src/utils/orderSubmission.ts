import {
  DELIVERY_METHOD_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  formatDollarPrice,
  toPersianDigits,
} from '../data/cakes';
import {
  CartItem,
  CustomerFormData,
  DeliveryMethodId,
} from '../types/bakery';

const ORDER_COUNTER_KEY = 'cakeyar_order_counter';

export function generateNextOrderId(): string {
  try {
    const saved = window.localStorage.getItem(ORDER_COUNTER_KEY);
    const nextNumber = saved ? Math.max(101, Number(saved) + 1) : 101;
    window.localStorage.setItem(ORDER_COUNTER_KEY, String(nextNumber));
    return `CAKE-${nextNumber}`;
  } catch {
    return `CAKE-${101 + Math.floor(Math.random() * 900)}`;
  }
}

export function buildFormattedOrderText(params: {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  deliveryMethod: DeliveryMethodId;
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CustomerFormData;
}): string {
  const {
    orderId,
    createdAt,
    items,
    deliveryMethod,
    subtotal,
    deliveryFee,
    total,
    customer,
  } = params;

  const deliveryOption =
    DELIVERY_METHOD_OPTIONS.find((d) => d.id === deliveryMethod) ??
    DELIVERY_METHOD_OPTIONS[0];
  const paymentOption =
    PAYMENT_METHOD_OPTIONS.find((p) => p.id === customer.paymentMethod) ??
    PAYMENT_METHOD_OPTIONS[0];

  const itemsText = items
    .map((item, idx) => {
      const inscriptionLine = item.cakeText
        ? `\n   متن روی کیک: ${item.cakeText}`
        : '\n   متن روی کیک: بدون نوشته';
      return (
        `${toPersianDigits(idx + 1)}. ${item.cake.name} (تعداد: ${toPersianDigits(item.quantity)})` +
        `\n   اندازه: ${item.size.label} (${item.size.servings})` +
        `\n   طعم خامه: ${item.flavor.label}` +
        inscriptionLine +
        `\n   تاریخ و ساعت تحویل: ${item.deliveryDate} ساعت ${item.deliveryTime}` +
        `\n   مبلغ ردیف: ${formatDollarPrice(item.unitPrice * item.quantity)}`
      );
    })
    .join('\n\n');

  const lines = [
    `سفارش جدید در کیک‌یار`,
    `شماره سفارش: ${orderId}`,
    `زمان ثبت: ${createdAt}`,
    ``,
    `--- مشخصات مشتری ---`,
    `نام و نام خانوادگی: ${customer.fullName}`,
    `شماره موبایل: ${customer.phone}`,
    `ایمیل: ${customer.email}`,
    `روش دریافت: ${deliveryOption.label}`,
    ...(deliveryMethod === 'courier'
      ? [`آدرس تحویل: ${customer.address}`]
      : []),
    `روش پرداخت: ${paymentOption.label}`,
    ...(customer.notes.trim() ? [`توضیحات: ${customer.notes.trim()}`] : []),
    ``,
    `--- اقلام سفارش ---`,
    itemsText,
    ``,
    `--- جمع مالی ---`,
    `جمع کیک‌ها: ${formatDollarPrice(subtotal)}`,
    `هزینه ارسال: ${deliveryFee === 0 ? 'رایگان' : formatDollarPrice(deliveryFee)}`,
    `مبلغ قابل پرداخت: ${formatDollarPrice(total)}`,
  ];

  return lines.join('\n');
}

export async function submitOrderToBakeryEmail(params: {
  orderId: string;
  customer: CustomerFormData;
  deliveryMethod: DeliveryMethodId;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  formattedOrderText: string;
}): Promise<{ ok: boolean; errorMessage?: string }> {
  const deliveryOption =
    DELIVERY_METHOD_OPTIONS.find((d) => d.id === params.deliveryMethod) ??
    DELIVERY_METHOD_OPTIONS[0];
  const paymentOption =
    PAYMENT_METHOD_OPTIONS.find((p) => p.id === params.customer.paymentMethod) ??
    PAYMENT_METHOD_OPTIONS[0];

  const payload = {
    _subject: `سفارش جدید کیک‌یار - ${params.orderId}`,
    orderId: params.orderId,
    customerName: params.customer.fullName,
    customerPhone: params.customer.phone,
    customerEmail: params.customer.email,
    deliveryMethod: deliveryOption.label,
    deliveryAddress:
      params.deliveryMethod === 'courier' ? params.customer.address : 'تحویل حضوری از بیکری',
    paymentMethod: paymentOption.label,
    notes: params.customer.notes || 'ندارد',
    subtotalUsd: params.subtotal,
    deliveryFeeUsd: params.deliveryFee,
    totalUsd: params.total,
    items: params.items.map((item) => ({
      name: item.cake.name,
      quantity: item.quantity,
      size: `${item.size.label} (${item.size.servings})`,
      creamFlavor: item.flavor.label,
      cakeText: item.cakeText || 'بدون نوشته',
      deliveryDate: item.deliveryDate,
      deliveryTime: item.deliveryTime,
      lineTotalUsd: item.unitPrice * item.quantity,
    })),
    message: params.formattedOrderText,
  };

  try {
    const response = await fetch('https://formsubmit.co/ajax/ایمیل-بیکری', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        errorMessage: `خطا در ارتباط با سرویس ارسال ایمیل (کد ${toPersianDigits(response.status)}).`,
      };
    }

    const result = await response.json().catch(() => null);
    if (result && (result.success === false || result.success === 'false')) {
      return {
        ok: false,
        errorMessage:
          typeof result.message === 'string' && result.message
            ? result.message
            : 'سرویس ایمیل نتوانست سفارش را به نشانی بیکری ارسال کند.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      errorMessage: 'اتصال به سرور ارسال ایمیل برقرار نشد.',
    };
  }
}
