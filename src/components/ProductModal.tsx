import { useEffect } from 'react';
import { Check, MessageCircle, ShoppingBag, ShieldCheck, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { STORE, buildWhatsAppUrl, formatNaira } from '../utils/format';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToInquiry: (product: Product) => void;
  isRecentlyAdded: boolean;
}

export function ProductModal({
  product,
  onClose,
  onAddToInquiry,
  isRecentlyAdded,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsAppHref = buildWhatsAppUrl(
    `Hello ${STORE.name}, I'm interested in the ${product.name} (${product.condition} — ${formatNaira(product.price)}). Is it available for inspection/pickup in Ikeja or same-day Lagos dispatch?`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070b12]/75 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[960px] overflow-y-auto rounded-2xl border border-[#e2e6ec] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#e2e6ec] bg-white/95 text-slate-700 transition-colors hover:border-[#f58220] hover:text-[#0f172a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220]"
          aria-label="Close product details"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid lg:grid-cols-12">
          {/* Left media column */}
          <div
            className={`flex flex-col justify-between lg:col-span-5 ${
              product.imageMode === 'cutout'
                ? 'border-b border-[#e2e6ec] bg-white p-6 lg:border-b-0 lg:border-r'
                : 'bg-[#070b12]'
            }`}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl lg:aspect-square">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className={`h-full w-full ${
                  product.imageMode === 'cutout'
                    ? 'object-contain'
                    : `object-cover ${product.imagePosition ?? 'object-center'}`
                }`}
              />
            </div>

            <div
              className={`p-5 text-xs ${
                product.imageMode === 'cutout'
                  ? 'border-t border-[#eef1f5] text-slate-600'
                  : 'border-t border-white/10 text-slate-300'
              }`}
            >
              <div className="flex items-start gap-2">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#f58220]"
                  aria-hidden="true"
                />
                <span>{product.warranty}. Inspected at {STORE.addressLine}.</span>
              </div>
            </div>
          </div>

          {/* Right specs & actions column */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="uppercase tracking-[0.08em] text-slate-500">
                {product.brand} · {product.categoryLabel}
              </span>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <span
                className={
                  product.condition === 'Brand New'
                    ? 'text-[#0f172a]'
                    : 'text-[#d96c0f]'
                }
              >
                {product.condition}
              </span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 pr-10 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#0f172a]"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-[#0f172a] tabular-nums">
                {formatNaira(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-slate-400 line-through tabular-nums">
                  {formatNaira(product.compareAtPrice)}
                </span>
              )}
              <span className="ml-auto text-xs font-medium text-slate-500">
                {product.stockNote}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.summary}
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#f58220] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#e06d0e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f58220]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onAddToInquiry(product)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#070b12] bg-white px-5 text-sm font-semibold text-[#070b12] transition-colors hover:bg-[#070b12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#070b12]"
              >
                {isRecentlyAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to List</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Inquiry List</span>
                  </>
                )}
              </button>
            </div>

            {/* Technical specifications */}
            <div className="mt-7">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">
                Technical Specifications
              </h3>
              <dl className="mt-3 divide-y divide-[#eef1f5] border-y border-[#eef1f5]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 py-2.5 text-sm sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-medium text-slate-500 sm:col-span-4">
                      {spec.label}
                    </dt>
                    <dd className="font-medium text-[#0f172a] sm:col-span-8">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Box contents */}
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-slate-500">
                Included in Box
              </h3>
              <ul className="mt-2.5 grid grid-cols-1 gap-1.5 text-sm text-slate-700 sm:grid-cols-2">
                {product.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f58220]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
