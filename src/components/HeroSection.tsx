import { ArrowDownLeft } from 'lucide-react';
import { CakeImage } from './CakeImage';

interface HeroSectionProps {
  onSelectFeaturedCake: () => void;
}

export function HeroSection({ onSelectFeaturedCake }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:pb-14 lg:pt-12"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-3xl border border-[#E8DDD1] bg-[#FFFDF9] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-4">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C5E58]">
              <span>بیکری دست‌ساز کیک‌یار</span>
              <span aria-hidden="true">·</span>
              <span>پخت تازه روزانه</span>
              <span aria-hidden="true">·</span>
              <span>سفارش اختصاصی</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.35] text-[#3B2322] sm:text-4xl lg:text-[2.65rem]">
              کیک‌های دست‌ساز، پخته‌شده با طعم تازه و جزئیات دلخواه شما
            </h1>

            <p className="max-w-xl text-base leading-8 text-[#6B4B47]">
              در کیک‌یار هر کیک درست پیش از تحویل با مواد اولیه تازه آماده می‌شود. اندازه، طعم خامه، نوشته روی کیک و زمان تحویل را خودتان انتخاب کنید.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#catalog"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#D16D84] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#BC586F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A2C2A]"
            >
              <span>مشاهده و انتخاب کیک</span>
              <ArrowDownLeft className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onSelectFeaturedCake}
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-2xl border border-[#DFC9C4] bg-[#FAF5EE] px-5 py-3 text-sm font-semibold text-[#4A2C2A] transition-colors duration-150 hover:border-[#C9A49E] hover:bg-[#F5EBE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72]"
            >
              شخصی‌سازی کیک عروسی دوطبقه
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-72 overflow-hidden rounded-2xl bg-[#F4ECE3] sm:h-96 lg:h-full lg:min-h-[380px]">
            <CakeImage
              src="/src/assets/images/cake_wedding_two_tier_1797431381283.jpg"
              alt="کیک عروسی دوطبقه دست‌ساز کیک‌یار با گل‌های رز صورتی"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A1716]/80 via-[#2A1716]/35 to-transparent p-5 text-white">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#F5D5DD]">پیشنهاد ویژه بیکری</p>
                  <p className="mt-0.5 text-base font-bold">کیک عروسی دوطبقه با گل‌آرایی دست‌ساز</p>
                </div>
                <span className="tabular-nums shrink-0 text-sm font-bold text-[#F9DCE3]">
                  از ۱۸۰ دلار
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
