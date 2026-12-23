export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12"
    >
      <div className="rounded-3xl border border-[#E8DDD1] bg-[#F5EDE3]/70 p-6 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#B85C72]">سفارش آسان و دقیق</p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#3B2322]">
            چطور کیک اختصاصی خود را سفارش دهید؟
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-2 border-t border-[#DFD1C4] pt-4">
            <span className="tabular-nums text-xs font-bold text-[#B85C72]">۰۱</span>
            <h3 className="text-base font-bold text-[#3B2322]">انتخاب طعم و مدل کیک</h3>
            <p className="text-sm leading-7 text-[#6B4B47]">
              از میان کیک‌های پخت روز کیک‌یار، مدل مورد علاقه خود را انتخاب کنید و دکمه شخصی‌سازی را بزنید.
            </p>
          </div>

          <div className="space-y-2 border-t border-[#DFD1C4] pt-4">
            <span className="tabular-nums text-xs font-bold text-[#B85C72]">۰۲</span>
            <h3 className="text-base font-bold text-[#3B2322]">تنظیم اندازه، خامه و نوشته</h3>
            <p className="text-sm leading-7 text-[#6B4B47]">
              اندازه مناسب مهمانی، طعم خامه، نوشته دلخواه رایگان و تاریخ و ساعت تحویل را مشخص کنید.
            </p>
          </div>

          <div className="space-y-2 border-t border-[#DFD1C4] pt-4">
            <span className="tabular-nums text-xs font-bold text-[#B85C72]">۰۳</span>
            <h3 className="text-base font-bold text-[#3B2322]">تحویل حضوری یا ارسال با پیک</h3>
            <p className="text-sm leading-7 text-[#6B4B47]">
              سفارش شما با کد پیگیری ثبت می‌شود و بیکری پیش از آماده‌سازی برای تأیید نهایی با شما تماس می‌گیرد.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BakeryFooter() {
  return (
    <footer
      id="bakery-story"
      className="mt-8 border-t border-[#E8DDD1] bg-[#F4ECE2]"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center">
        <div className="space-y-1.5">
          <span className="text-lg font-extrabold text-[#3B2322]">کیک‌یار</span>
          <p className="text-sm text-[#6B4B47]">
            بیکری آنلاین کیک‌های دست‌ساز با مواد تازه و طراحی سفارشی برای لحظه‌های شیرین شما.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#6B4B47]">
          <a href="#catalog" className="hover:text-[#3B2322]">
            کاتالوگ کیک‌ها
          </a>
          <a href="#how-it-works" className="hover:text-[#3B2322]">
            راهنمای سفارش
          </a>
          <a href="#checkout" className="hover:text-[#3B2322]">
            ثبت سفارش
          </a>
        </div>
      </div>
    </footer>
  );
}
