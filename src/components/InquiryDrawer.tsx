import { useEffect, useState } from 'react';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { STORE, buildWhatsAppUrl, formatNaira } from '../utils/format';

export interface InquiryItem {
  product: Product;
  quantity: number;
}

interface InquiryDrawerProps {
  open: boolean;
  items: InquiryItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
}

export function InquiryDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
}: InquiryDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'dispatch'>('pickup');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const summaryLines = items.map(
    (item) =>
      `• ${item.quantity}× ${item.product.name} (${item.product.condition}) — ${formatNaira(
        item.product.price * item.quantity
      )}`
  );

  const whatsAppMessage = [
    `Hello ${STORE.name}, I'd like to confirm availability for:`,
    '',
    ...summaryLines,
    '',
    `Estimated Total: ${formatNaira(subtotal)}`,
    `Preference: ${
      fulfillment === 'pickup'
        ? 'Store Pickup (Ikeja)'
        : 'Same-Day Lagos Dispatch'
    }`,
  ].join('\n');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#070b12]/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Inquiry list"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#e2e6ec] px-5 py-4">
          <div>
            <h2 className="text-lg font-extrabold text-[#0f172a]">Inquiry List</h2>
            <p className="text-xs text-slate-500">
              Send directly to WhatsApp for live stock confirmation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#0f172a]"
            aria-label="Close inquiry list"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-base font-bold text-[#0f172a]">
                Your inquiry list is empty
              </p>
              <p className="mt-1.5 max-w-[28ch] text-sm text-slate-500">
                Add cameras, lenses, or rigs to bundle them into one WhatsApp message.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#eef1f5]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3.5 py-4">
                  <div
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#e2e6ec] ${
                      product.imageMode === 'cutout' ? 'bg-white p-1.5' : 'bg-[#070b12]'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full ${
                        product.imageMode === 'cutout' ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold leading-snug text-[#0f172a]">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        className="text-slate-400 transition-colors hover:text-red-600"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {product.condition}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-lg border border-[#e2e6ec]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-50"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          className="flex h-7 w-7 items-center justify-center text-slate-600 hover:bg-slate-50"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-extrabold text-[#0f172a] tabular-nums">
                        {formatNaira(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer actions */}
        {items.length > 0 && (
          <div className="border-t border-[#e2e6ec] bg-[#f8f9fb] px-5 py-4">
            <div className="mb-3 grid grid-cols-2 gap-1 rounded-lg bg-[#e9edf2] p-1">
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                  fulfillment === 'pickup'
                    ? 'bg-white text-[#0f172a] shadow-sm'
                    : 'text-slate-600 hover:text-[#0f172a]'
                }`}
              >
                Ikeja Pickup
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('dispatch')}
                className={`rounded-md py-1.5 text-xs font-semibold transition-colors ${
                  fulfillment === 'dispatch'
                    ? 'bg-white text-[#0f172a] shadow-sm'
                    : 'text-slate-600 hover:text-[#0f172a]'
                }`}
              >
                Lagos Dispatch
              </button>
            </div>

            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-sm font-medium text-slate-600">
                Estimated Total
              </span>
              <span className="text-xl font-extrabold text-[#0f172a] tabular-nums">
                {formatNaira(subtotal)}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl(whatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#f58220] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#e06d0e]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClearAll}
              className="mt-2.5 w-full text-center text-xs font-medium text-slate-500 transition-colors hover:text-[#0f172a]"
            >
              Clear list
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
