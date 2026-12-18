import { useEffect, useState } from 'react';
import { Check, Copy, Minus, Plus, X } from 'lucide-react';

const FREE_SHIPPING_THRESHOLD = 1500;

/**
 * Formats selected bag items into a clean order message ready to paste
 * into Messenger or Instagram DM.
 */
function buildOrderSummary(items, subtotal) {
  const lines = items.map(
    (item) =>
      `• ${item.name} (${item.volume}) × ${item.quantity} — ₱${(
        item.price * item.quantity
      ).toLocaleString()}`
  );

  const shippingNote =
    subtotal >= FREE_SHIPPING_THRESHOLD
      ? 'Free (Order over ₱1,500)'
      : 'To be confirmed upon delivery address';

  return [
    "Hello Maison Sillage! I'd like to place an order:",
    '',
    ...lines,
    '',
    `Subtotal: ₱${subtotal.toLocaleString()}`,
    `Shipping: ${shippingNote}`,
    '',
    'Please share payment and delivery details. Thank you!',
  ].join('\n');
}

/**
 * BagDrawer
 * Minimalist slide-over Order Bag Drawer showing selected perfumes,
 * quantities, subtotal in ₱, and a Copy Order Summary button for Messenger / IG DM.
 *
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {Array} props.items
 * @param {() => void} props.onClose
 * @param {(id: string, delta: number) => void} props.onUpdateQuantity
 */
export default function BagDrawer({ isOpen, items, onClose, onUpdateQuantity }) {
  const [copied, setCopied] = useState(false);

  // Close drawer on Escape key
  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  async function handleCopyOrderSummary() {
    if (items.length === 0) return;

    const summary = buildOrderSummary(items, subtotal);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = summary;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white p-6 shadow-2xl sm:p-8">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-hairline pb-5">
          <h2 className="font-serif text-2xl font-normal text-ink">
            Order Bag
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="p-1 text-muted transition-colors hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-xl text-ink">Your bag is empty.</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                Explore the permanent collection to add a fragrance before
                copying your order summary.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 bg-surface p-4"
                >
                  <img
                    src={item.imagePrimary}
                    alt={item.name}
                    className="h-20 w-16 bg-white object-contain p-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-lg text-ink">
                        {item.name}
                      </h3>
                      <span className="text-sm text-ink">
                        ₱{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-muted">
                      {item.category} &bull; {item.volume}
                    </p>

                    {/* Quantity Stepper */}
                    <div className="mt-3 inline-flex items-center border border-hairline bg-white">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="p-1.5 text-muted hover:text-ink cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-3 text-xs font-medium text-ink">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="p-1.5 text-muted hover:text-ink cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="border-t border-hairline pt-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="uppercase tracking-[0.16em] text-muted">
              Subtotal
            </span>
            <span className="font-medium text-ink">
              ₱{subtotal.toLocaleString()}
            </span>
          </div>

          <p className="mb-5 text-[11px] text-muted">
            {subtotal >= FREE_SHIPPING_THRESHOLD
              ? 'Complimentary shipping unlocked.'
              : `Add ₱${(
                  FREE_SHIPPING_THRESHOLD - subtotal
                ).toLocaleString()} more for free shipping.`}
          </p>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleCopyOrderSummary}
            className="flex w-full items-center justify-center gap-2 bg-ink py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied for Messenger / IG DM</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Order Summary</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
