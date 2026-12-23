import {
  CakeCategory,
  CakeItem,
  DeliveryMethodId,
  DeliveryMethodOption,
  FlavorOption,
  PaymentMethodOption,
  SizeOption,
} from '../types/bakery';

export const COURIER_DELIVERY_FEE = 8;

export const CAKE_CATEGORIES: { id: CakeCategory; label: string }[] = [
  { id: 'all', label: 'همه کیک‌ها' },
  { id: 'classic', label: 'کلاسیک و تولدی' },
  { id: 'special', label: 'ویژه و پنیری' },
  { id: 'wedding', label: 'مجلسی و عروسی' },
];

export const CAKES: CakeItem[] = [
  {
    id: 'chocolate-cake',
    name: 'کیک شکلاتی',
    category: 'classic',
    categoryLabel: 'کلاسیک',
    servingNote: 'پخت روز',
    description: 'اسفنج مرطوب کاکائویی با لایه‌های گاناش شکلات تلخ بلژیکی و ترافل.',
    basePrice: 48,
    image: '/src/assets/images/cake_chocolate_1797431378562.jpg',
    defaultFlavor: 'chocolate',
    fallbackTone: 'from-[#5B3731] to-[#3B2322]',
  },
  {
    id: 'vanilla-strawberry-cake',
    name: 'کیک وانیلی با توت‌فرنگی',
    category: 'classic',
    categoryLabel: 'میوه‌ای',
    servingNote: 'تازه و سبک',
    description: 'اسفنج وانیلی لطیف با خامه سبک و توت‌فرنگی‌های تازه دست‌چین.',
    basePrice: 45,
    image: '/src/assets/images/cake_vanilla_strawberry_1797431378875.jpg',
    defaultFlavor: 'vanilla',
    fallbackTone: 'from-[#F4D3DA] to-[#E29CAE]',
  },
  {
    id: 'pistachio-cake',
    name: 'کیک پسته‌ای',
    category: 'special',
    categoryLabel: 'ویژه سرآشپز',
    servingNote: 'مغز پسته برشته',
    description: 'کیک معطر پسته سبز با کرم لطیف پسته‌ای و تزئین گلبرگ رز.',
    basePrice: 55,
    image: '/src/assets/images/cake_pistachio_1797431379574.jpg',
    defaultFlavor: 'pistachio',
    fallbackTone: 'from-[#D7DFC6] to-[#98AD7B]',
  },
  {
    id: 'red-velvet-cake',
    name: 'کیک رد ولوت',
    category: 'classic',
    categoryLabel: 'محبوب‌ترین',
    servingNote: 'کرم پنیری',
    description: 'بافت مخملی قرمز با عطر ملایم کاکائو و روکش کرم پنیری ابریشمی.',
    basePrice: 55,
    image: '/src/assets/images/cake_red_velvet_1797431378395.jpg',
    defaultFlavor: 'vanilla',
    fallbackTone: 'from-[#B84552] to-[#7A232E]',
  },
  {
    id: 'ny-cheesecake',
    name: 'چیزکیک نیویورکی',
    category: 'special',
    categoryLabel: 'پنیری',
    servingNote: 'تنوری کلاسیک',
    description: 'چیزکیک خامه‌ای پخته‌شده با پایه بیسکویتی طلایی و میوه‌های جنگلی.',
    basePrice: 42,
    image: '/src/assets/images/cake_ny_cheesecake_1797431379466.jpg',
    defaultFlavor: 'vanilla',
    fallbackTone: 'from-[#F2DEC2] to-[#D8B488]',
  },
  {
    id: 'two-tier-wedding-cake',
    name: 'کیک عروسی دوطبقه',
    category: 'wedding',
    categoryLabel: 'مجلسی',
    servingNote: 'سفارشی و مجلل',
    description: 'کیک دوطبقه باشکوه با باترکریم عاجی و گل‌آرایی لطیف دست‌ساز.',
    basePrice: 180,
    image: '/src/assets/images/cake_wedding_two_tier_1797431381283.jpg',
    defaultFlavor: 'vanilla',
    fallbackTone: 'from-[#F6E6E9] to-[#E6B8C3]',
  },
];

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: 'small',
    label: 'کوچک',
    servings: '۶ نفره',
    extraPrice: 0,
    priceNote: 'بدون اضافه‌قیمت',
  },
  {
    id: 'medium',
    label: 'متوسط',
    servings: '۱۲ نفره',
    extraPrice: 15,
    priceNote: '۱۵ دلار بیشتر',
  },
  {
    id: 'large',
    label: 'بزرگ',
    servings: '۲۰ نفره',
    extraPrice: 30,
    priceNote: '۳۰ دلار بیشتر',
  },
];

export const FLAVOR_OPTIONS: FlavorOption[] = [
  { id: 'vanilla', label: 'وانیلی', swatchHex: '#F4E8D1' },
  { id: 'chocolate', label: 'شکلاتی', swatchHex: '#59362E' },
  { id: 'pistachio', label: 'پسته‌ای', swatchHex: '#A9C28E' },
  { id: 'coffee', label: 'قهوه', swatchHex: '#8C6249' },
];

export const DELIVERY_METHOD_OPTIONS: DeliveryMethodOption[] = [
  {
    id: 'pickup',
    label: 'تحویل از بیکری',
    description: 'آماده‌سازی و تحویل حضوری در بیکری بدون هزینه ارسال',
    fee: 0,
  },
  {
    id: 'courier',
    label: 'ارسال با پیک',
    description: 'ارسال با باکس خنک‌کننده ویژه کیک به آدرس شما',
    fee: COURIER_DELIVERY_FEE,
  },
];

export const PAYMENT_METHOD_OPTIONS: PaymentMethodOption[] = [
  {
    id: 'card',
    label: 'کارت بانکی',
    description: 'پرداخت آنلاین با کارت بانکی (درگاه نمایشی)',
  },
  {
    id: 'interac',
    label: 'اینترک',
    description: 'انتقال مستقیم از طریق اینترک پس از ثبت سفارش',
  },
  {
    id: 'cod',
    label: 'پرداخت هنگام تحویل',
    description: 'پرداخت نقدی یا کارت‌خوان هنگام تحویل سفارش',
  },
];

export const QUICK_TIME_SLOTS = ['۱۰:۰۰', '۱۳:۰۰', '۱۶:۰۰', '۱۹:۰۰'];

export function toPersianDigits(value: number | string): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(value).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

export function formatDollarPrice(amount: number): string {
  return `${toPersianDigits(amount)} دلار`;
}

export function getDeliveryFee(method: DeliveryMethodId): number {
  return method === 'courier' ? COURIER_DELIVERY_FEE : 0;
}

export function getDefaultDeliveryDate(): string {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return tomorrow.toISOString().split('T')[0];
}

export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}
