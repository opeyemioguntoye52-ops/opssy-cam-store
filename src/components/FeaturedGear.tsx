import { ArrowRight, Check, ShoppingBag } from 'lucide-react';
import {
  CategoryId,
  FILTER_TABS,
  Product,
} from '../data/catalog';
import { STORE, buildWhatsAppUrl, formatNaira } from '../utils/format';

interface FeaturedGearProps {
  products: Product[];
  activeCategory: CategoryId;
  showAll: boolean;
  recentlyAddedId: string | null;
  onSelectCategory: (category: CategoryId) => void;
  onToggleShowAll: () => void;
  onViewDetails: (product: Product) => void;
  onAddToInquiry: (product: Product) => void;
}

export function FeaturedGear({
  products,
  activeCategory,
  showAll,
  recentlyAddedId,
  onSelectCategory,
  onToggleShowAll,
  onViewDetails,
  onAddToInquiry,
}: FeaturedGearProps) {
  const filtered = products.filter((product) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'pre-owned') return product.condition === 'Certified Pre-Owned';
    return product.category === activeCategory;
  });

  const visibleProducts = showAll || activeCategory !== 'all' ? filtered : filtered.slice(0, 6);

  return (
    <section
      id="featured-gear"
      className="bg-[#f3f5f8] pb-16 pt-12 sm:pb-20 sm:pt-14"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header row echoing reference "Top Picks for You — [View All →]" */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3.5">
              <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#0f172a] sm:text-[28px]">
                Featured Gear
              </h2>
              <span className="h-[2px] w-10 bg-[#f58220]" aria-hidden="true" />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              In-stock bodies, lenses, and production rigs ready for inspection in Ikeja.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (activeCategory !== 'all') {
                onSelectCategory('all');
              } else {
                onToggleShowAll();
              }
            }}
            className="inline-flex h-9 w-fit items-center gap-1.5 rounded-full border border-[#f58220] bg-white px-4 text-xs font-semibold text-[#d96c0f] transition-colors duration-150 hover:bg-[#f58220] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220]"
          >
            <span>
              {activeCategory !== 'all'
                ? 'View All Gear'
                : showAll
                  ? 'Show Featured (6)'
                  : `View All (${products.length})`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Clean interactive filter tabs */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter gear by category"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`h-9 shrink-0 whitespace-nowrap rounded-lg border px-3.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] sm:text-[13px] ${
                  isActive
                    ? 'border-[#070b12] bg-[#070b12] text-white'
                    : 'border-[#dce1e9] bg-white text-slate-700 hover:border-[#f58220]/70 hover:text-[#0f172a]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#e2e6ec] bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-[#0f172a]">
              No items in this filter right now.
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Message us on WhatsApp and we can check incoming Ikeja stock or source it for you.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-4 inline-flex h-10 items-center rounded-lg bg-[#f58220] px-5 text-sm font-semibold text-white hover:bg-[#e06d0e]"
            >
              Show All Gear
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              const quickWhatsAppUrl = buildWhatsAppUrl(
                `Hello ${STORE.name}, is the ${product.name} (${product.condition}, ${formatNaira(product.price)}) still available at your Ikeja store?`
              );

              return (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#e2e6ec] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  {/* Image container */}
                  <button
                    type="button"
                    onClick={() => onViewDetails(product)}
                    className={`relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f58220] ${
                      product.imageMode === 'cutout' ? 'bg-white p-5' : 'bg-[#0b0f17]'
                    }`}
                    aria-label={`View full details for ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        product.imageMode === 'cutout'
                          ? 'object-contain'
                          : `object-cover ${product.imagePosition ?? 'object-center'}`
                      }`}
                    />
                    <span
                      className={`absolute left-3 top-3 rounded px-2 py-0.5 text-[11px] font-semibold tracking-[0.01em] ${
                        product.condition === 'Brand New'
                          ? 'bg-[#070b12]/90 text-white'
                          : 'bg-[#f58220] text-white'
                      }`}
                    >
                      {product.condition}
                    </span>
                  </button>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                      {product.brand}
                      <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span>
                      {product.categoryLabel}
                    </p>

                    <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-[#0f172a]">
                      <button
                        type="button"
                        onClick={() => onViewDetails(product)}
                        className="text-left transition-colors hover:text-[#d96c0f] focus-visible:outline-none focus-visible:underline"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-[13px] leading-snug text-slate-600">
                      {product.specLine}
                    </p>

                    <div className="mt-auto pt-4">
                      {/* Price & compact orange cart/inquiry button matching reference */}
                      <div className="flex items-center justify-between gap-3 border-t border-[#eef1f5] pt-3.5">
                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-[18px] font-extrabold tracking-[-0.01em] text-[#0f172a] tabular-nums">
                              {formatNaira(product.price)}
                            </span>
                            {product.compareAtPrice && (
                              <span className="text-xs text-slate-400 line-through tabular-nums">
                                {formatNaira(product.compareAtPrice)}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[11.5px] text-slate-500">
                            {product.stockNote}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onAddToInquiry(product)}
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220] focus-visible:ring-offset-2 ${
                            isAdded
                              ? 'bg-[#0f172a]'
                              : 'bg-[#f58220] hover:bg-[#e06d0e]'
                          }`}
                          aria-label={`Add ${product.name} to inquiry list`}
                          title="Add to inquiry list"
                        >
                          {isAdded ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {/* Quiet secondary actions */}
                      <div className="mt-3 flex items-center justify-between gap-3 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => onViewDetails(product)}
                          className="text-slate-700 transition-colors hover:text-[#0f172a]"
                        >
                          View Details
                        </button>
                        <a
                          href={quickWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#d96c0f] transition-colors hover:text-[#b45309]"
                        >
                          <span>Order on WhatsApp</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
