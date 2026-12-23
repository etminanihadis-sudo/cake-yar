import { ShoppingBag } from 'lucide-react';
import { toPersianDigits } from '../data/cakes';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E8DDD1] bg-[#FAF5EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-[#3B2322] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85C72]"
        >
          کیک‌یار
        </a>

        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-7 text-sm font-medium text-[#6B4B47] md:flex"
        >
          <a
            href="#catalog"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#3B2322] hover:underline hover:underline-offset-8"
          >
            کاتالوگ کیک‌ها
          </a>
          <a
            href="#how-it-works"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#3B2322] hover:underline hover:underline-offset-8"
          >
            شخصی‌سازی
          </a>
          <a
            href="#checkout"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#3B2322] hover:underline hover:underline-offset-8"
          >
            ثبت سفارش
          </a>
          <a
            href="#bakery-story"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-[#3B2322] hover:underline hover:underline-offset-8"
          >
            درباره بیکری
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#4A2C2A] px-5 py-2.5 text-sm font-semibold text-[#FAF5EE] shadow-sm transition-all duration-150 hover:bg-[#3B2322] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>سبد سفارش</span>
            <span className="tabular-nums text-[#F4C2CD]">
              ({toPersianDigits(cartCount)})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
