import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { formatNaira } from '../utils/format';

interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.brand.toLowerCase().includes(trimmed) ||
          p.specLine.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed)
      )
    : products.slice(0, 5);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#070b12]/70 px-4 pt-20 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search camera gear"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#e2e6ec] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#e2e6ec] px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Canon, Sony, 70-200mm, gimbal, wireless mic..."
            className="w-full bg-transparent text-sm text-[#0f172a] placeholder:text-slate-400 focus:outline-none sm:text-[15px]"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#0f172a]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {matches.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500">
              No matching gear found for "{query}".
            </p>
          ) : (
            <ul>
              {matches.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="flex w-full items-center gap-3.5 rounded-xl p-2.5 text-left transition-colors hover:bg-[#f3f5f8]"
                  >
                    <div
                      className={`h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#e2e6ec] ${
                        product.imageMode === 'cutout' ? 'bg-white p-1' : 'bg-[#070b12]'
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full ${
                          product.imageMode === 'cutout'
                            ? 'object-contain'
                            : 'object-cover'
                        }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#0f172a]">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {product.condition} · {product.specLine}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-sm font-bold text-[#0f172a] tabular-nums">
                        {formatNaira(product.price)}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#f58220]" aria-hidden="true" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
