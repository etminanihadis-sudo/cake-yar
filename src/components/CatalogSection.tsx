import { useState } from 'react';
import { CAKE_CATEGORIES, CAKES, formatDollarPrice } from '../data/cakes';
import { CakeCategory, CakeItem } from '../types/bakery';
import { CakeImage } from './CakeImage';

interface CatalogSectionProps {
  onCustomizeCake: (cake: CakeItem) => void;
}

export function CatalogSection({ onCustomizeCake }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CakeCategory>('all');

  const filteredCakes =
    activeCategory === 'all'
      ? CAKES
      : CAKES.filter((cake) => cake.category === activeCategory);

  return (
    <section id="catalog" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      <div className="flex flex-col justify-between gap-6 border-b border-[#E8DDD1] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold text-[#B85C72]">کاتالوگ بیکری</p>
          <h2 className="mt-1.5 text-2xl font-extrabold text-[#3B2322] sm:text-3xl">
            انتخاب کیک و شروع شخصی‌سازی
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="فیلتر دسته‌بندی کیک‌ها"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#EFE5DA] p-1.5"
        >
          {CAKE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85C72] sm:text-sm ${
                  isActive
                    ? 'bg-[#FFFDF9] text-[#3B2322] shadow-sm'
                    : 'text-[#6B4B47] hover:text-[#3B2322]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCakes.map((cake) => (
          <article
            key={cake.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-[#E8DDD1] bg-[#FFFDF9] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4ECE3]">
              <CakeImage
                src={cake.image}
                alt={cake.name}
                fallbackTone={cake.fallbackTone}
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#8C5E58]">
                  <span>{cake.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cake.servingNote}</span>
                </div>

                <h3 className="mt-2 text-lg font-bold text-[#3B2322]">{cake.name}</h3>

                <p className="mt-1.5 line-clamp-1 text-sm text-[#6B4B47]" title={cake.description}>
                  {cake.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F0E6DC] pt-4">
                <div>
                  <span className="block text-[11px] text-[#8C5E58]">قیمت پایه</span>
                  <span className="tabular-nums text-base font-extrabold text-[#4A2C2A]">
                    {formatDollarPrice(cake.basePrice)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onCustomizeCake(cake)}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-2xl bg-[#F6DDE3] px-4 py-2.5 text-sm font-bold text-[#4A2C2A] transition-colors duration-150 hover:bg-[#EBBECC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A2C2A]"
                >
                  شخصی‌سازی و افزودن
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
