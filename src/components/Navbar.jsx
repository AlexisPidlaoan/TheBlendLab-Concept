import { ShoppingBag } from 'lucide-react';

/**
 * Minimal Sticky Navbar
 * Displays navigation links (Home, Collection, About), centered serif wordmark,
 * and an Order Bag button with live item count.
 *
 * @param {object} props
 * @param {number} props.bagCount - Total number of bottles currently in the order bag
 * @param {() => void} props.onOpenBag - Callback to open the slide-over bag drawer
 */
export default function Navbar({ bagCount, onOpenBag }) {
  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        {/* Left Navigation Links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          <a
            href="#home"
            className="text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
          >
            Home
          </a>
          <a
            href="#collection"
            className="text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
          >
            Collection
          </a>
          <a
            href="#about"
            className="text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink"
          >
            About
          </a>
        </nav>

        {/* Centered Editorial Brand Mark */}
        <a
          href="#home"
          className="font-serif text-xl font-medium tracking-[0.22em] text-ink uppercase"
        >
          Maison Sillage
        </a>

        {/* Order Bag Button */}
        <button
          type="button"
          onClick={onOpenBag}
          aria-label={`Open order bag (${bagCount} items)`}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-opacity hover:opacity-70 cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4 stroke-[1.5]" />
          <span>Order Bag ({bagCount})</span>
        </button>
      </div>

      {/* Compact Mobile Navigation */}
      <nav
        aria-label="Mobile"
        className="flex items-center justify-center gap-6 border-t border-hairline py-2.5 md:hidden"
      >
        <a
          href="#home"
          className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted hover:text-ink"
        >
          Home
        </a>
        <a
          href="#collection"
          className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted hover:text-ink"
        >
          Collection
        </a>
        <a
          href="#about"
          className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted hover:text-ink"
        >
          About
        </a>
      </nav>
    </header>
  );
}
