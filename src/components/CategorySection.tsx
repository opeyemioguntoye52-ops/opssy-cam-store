import { ArrowRight } from 'lucide-react';
import { CATEGORIES, CategoryId } from '../data/catalog';
import { scrollToSection } from '../utils/format';

interface CategorySectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
}

export function CategorySection({
  activeCategory,
  onSelectCategory,
}: CategorySectionProps) {
  const handleSelect = (id: CategoryId) => {
    onSelectCategory(id);
    scrollToSection('featured-gear');
  };

  return (
    <section
      id="categories"
      className="bg-[#f3f5f8] pb-12 pt-14 sm:pt-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Centered heading flanked by thin amber horizontal accent lines matching reference */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span
              className="hidden h-[2px] w-12 bg-[#f58220]/70 sm:block"
              aria-hidden="true"
            />
            <h2 className="text-[26px] font-extrabold tracking-[-0.02em] text-[#0f172a] sm:text-[32px]">
              Shop by Category
            </h2>
            <span
              className="hidden h-[2px] w-12 bg-[#f58220]/70 sm:block"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-sm text-slate-600 sm:text-[15px]">
            Browse camera bodies, glass, stabilization, and audio rigs stocked in Ikeja.
          </p>
        </div>

        {/* 6-column responsive category card grid matching reference density */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleSelect(category.id)}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-white p-3.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] ${
                  isSelected
                    ? 'border-[#f58220] ring-1 ring-[#f58220]/30'
                    : 'border-[#e2e6ec]'
                }`}
              >
                <div
                  className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg ${
                    category.imageMode === 'cutout' ? 'bg-white p-2' : 'bg-[#0b0f17]'
                  }`}
                >
                  <img
                    src={category.image}
                    alt={category.title}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.04] ${
                      category.imageMode === 'cutout'
                        ? 'object-contain'
                        : 'object-cover object-center'
                    }`}
                  />
                </div>

                <h3 className="mt-3.5 text-[14px] font-bold leading-snug text-[#0f172a]">
                  {category.title}
                </h3>

                <span className="mt-1.5 inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#d96c0f] transition-colors group-hover:text-[#b45309]">
                  <span>Shop Now</span>
                  <ArrowRight
                    className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
