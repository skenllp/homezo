import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, User, X, Minus } from "lucide-react";
import logo from "@/assets/homezo-lockup.png.asset.json";
import { cn } from "@/lib/utils";
import { formatPrice, PLACEHOLDER_NOTE, spaces } from "@/lib/homezo-data";
import { useShop } from "@/lib/shop-store";

const navItems = [
  { label: "Furniture", href: "#shop-by-space" },
  { label: "Appliances", href: "#appliances" },
  { label: "Collections", href: "#best-sellers" },
  { label: "Our Story", href: "#philosophy" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("block shrink-0", className)} aria-label="HOMEZO — home">
      <img
        src={logo.url}
        alt="HOMEZO — Furniture & Home Appliances"
        width={1160}
        height={280}
        className="h-9 w-auto md:h-10"
      />
    </a>
  );
}

export function Header() {
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-ivory/10 bg-graphite-deep/85 backdrop-blur-xl"
          : "border-b border-transparent bg-linear-to-b from-graphite-deep/60 to-transparent",
      )}
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4 md:px-10">
        <Logo />

        <nav className="hidden justify-center lg:flex">
          <ul className="flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="link-underline text-[13px] font-medium tracking-[0.06em] text-ivory/80 uppercase transition-colors hover:text-walnut"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-1 md:gap-3">
          <IconButton label="Search" onClick={() => setSearchOpen(true)}>
            <Search className="size-[18px]" strokeWidth={1.5} />
          </IconButton>
          <IconButton label={`Wishlist, ${wishlist.length} items`} badge={wishlist.length}>
            <Heart className="size-[18px]" strokeWidth={1.5} />
          </IconButton>
          <IconButton label="Account" className="hidden sm:inline-flex">
            <User className="size-[18px]" strokeWidth={1.5} />
          </IconButton>
          <IconButton label={`Cart, ${cartCount} items`} badge={cartCount} onClick={() => setCartOpen(true)}>
            <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
          </IconButton>
          <IconButton
            label="Menu"
            className="lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" strokeWidth={1.5} /> : <Menu className="size-5" strokeWidth={1.5} />}
          </IconButton>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-ivory/10 bg-graphite-deep/95 backdrop-blur-xl lg:hidden">
          <ul className="mx-auto max-w-[1400px] px-5 py-4">
            {navItems.map((item) => (
              <li key={item.label} className="border-b border-ivory/8 last:border-0">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 font-display text-2xl text-ivory"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function IconButton({
  children,
  label,
  onClick,
  badge,
  className,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
  badge?: number;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "relative inline-flex size-11 items-center justify-center text-ivory/85 transition-colors hover:text-walnut",
        className,
      )}
    >
      {children}
      {badge ? (
        <span className="absolute top-1.5 right-1.5 grid size-4 place-items-center bg-walnut text-[9px] font-bold text-graphite-deep">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, query, setQuery, results, openQuickView } = useShop();
  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-60 flex flex-col bg-graphite-deep/96 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[900px] flex-1 flex-col px-5 pt-28 pb-10 md:px-10">
        <div className="flex items-center gap-4 border-b border-ivory/20 pb-4">
          <Search className="size-5 shrink-0 text-walnut" strokeWidth={1.5} />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search furniture and appliances"
            className="min-w-0 flex-1 bg-transparent font-display text-2xl text-ivory outline-none placeholder:text-ivory/35 md:text-3xl"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="shrink-0 text-ivory/70 transition-colors hover:text-walnut"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-8 min-h-0 flex-1 overflow-y-auto">
          {!query.trim() && (
            <div>
              <p className="text-[11px] tracking-[0.24em] text-ivory/40 uppercase">Browse spaces</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {spaces.map((space) => (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => setQuery(space.name)}
                    className="border border-ivory/20 px-4 py-2 text-xs tracking-[0.12em] text-ivory/80 uppercase transition-colors hover:border-walnut hover:text-walnut"
                  >
                    {space.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <p className="text-sm text-ivory/50">No pieces match “{query}”.</p>
          )}

          <ul className="divide-y divide-ivory/10">
            {results.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={() => {
                    openQuickView(product);
                    setSearchOpen(false);
                  }}
                  className="group flex w-full items-center gap-5 py-4 text-left"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    width={120}
                    height={120}
                    className="size-16 shrink-0 object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-medium text-ivory">{product.name}</span>
                    <span className="block text-[11px] tracking-[0.16em] text-ivory/45 uppercase">
                      {product.category}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm text-walnut">{formatPrice(product.price)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <p className="pt-6 text-[10px] tracking-[0.16em] text-ivory/30 uppercase">{PLACEHOLDER_NOTE}</p>
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, cart, cartTotal, removeFromCart } = useShop();
  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-60 flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 bg-graphite-deep/70 backdrop-blur-sm"
      />
      <aside className="relative flex h-full w-full max-w-[420px] flex-col bg-ivory">
        <div className="flex items-center justify-between border-b border-graphite/12 px-6 py-5">
          <h2 className="font-display text-xl">Your Bag</h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
            className="text-graphite/60 transition-colors hover:text-walnut-deep"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <p className="font-display text-2xl">Nothing here yet.</p>
            <p className="text-sm text-muted-foreground">
              Add a piece from the collection to start building your room.
            </p>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-graphite/10 overflow-y-auto px-6">
            {cart.map((line) => (
              <li key={line.product.id} className="flex gap-4 py-5">
                <img
                  src={line.product.image}
                  alt={line.product.name}
                  loading="lazy"
                  width={160}
                  height={160}
                  className="size-20 shrink-0 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-medium">{line.product.name}</p>
                  <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                    {line.product.category}
                  </p>
                  <p className="mt-2 text-sm text-walnut-deep">
                    {formatPrice(line.product.price)} × {line.qty}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${line.product.name}`}
                  onClick={() => removeFromCart(line.product.id)}
                  className="self-start text-graphite/40 transition-colors hover:text-walnut-deep"
                >
                  <Minus className="size-4" strokeWidth={1.5} />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="border-t border-graphite/12 px-6 py-6">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Subtotal</span>
            <span className="font-display text-2xl">{formatPrice(cartTotal)}</span>
          </div>
          <button
            type="button"
            className="mt-5 w-full bg-graphite-deep px-6 py-4 text-[12px] font-bold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-walnut hover:text-graphite-deep"
          >
            Proceed to checkout
          </button>
          <p className="mt-3 text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
            {PLACEHOLDER_NOTE}
          </p>
        </div>
      </aside>
    </div>
  );
}

export function QuickViewDialog() {
  const { quickView, closeQuickView, addToCart, toggleWishlist, isWished } = useShop();
  if (!quickView) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close quick view"
        onClick={closeQuickView}
        className="absolute inset-0 bg-graphite-deep/75 backdrop-blur-sm"
      />
      <div className="relative grid w-full max-w-[980px] gap-0 bg-ivory sm:grid-cols-2">
        <img
          src={quickView.image}
          alt={quickView.name}
          loading="lazy"
          width={1200}
          height={900}
          className="h-56 w-full object-cover sm:h-full"
        />
        <div className="flex flex-col justify-center p-7 sm:p-10">
          <button
            type="button"
            aria-label="Close quick view"
            onClick={closeQuickView}
            className="absolute top-4 right-4 text-graphite/50 transition-colors hover:text-walnut-deep"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
          <p className="text-[11px] tracking-[0.22em] text-walnut-deep uppercase">{quickView.category}</p>
          <h3 className="mt-3 font-display text-3xl md:text-4xl">{quickView.name}</h3>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {quickView.description}
          </p>
          <p className="mt-6 font-display text-2xl">{formatPrice(quickView.price)}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                addToCart(quickView);
                closeQuickView();
              }}
              className="bg-walnut px-7 py-4 text-[12px] font-bold tracking-[0.16em] text-graphite-deep uppercase transition-colors hover:bg-walnut-light"
            >
              Add to bag
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(quickView.id)}
              className="inline-flex items-center gap-2 border border-graphite/25 px-6 py-4 text-[12px] font-bold tracking-[0.16em] uppercase transition-colors hover:border-walnut hover:text-walnut-deep"
            >
              <Heart
                className={cn("size-4", isWished(quickView.id) && "fill-walnut text-walnut")}
                strokeWidth={1.5}
              />
              {isWished(quickView.id) ? "Saved" : "Save"}
            </button>
          </div>
          <p className="mt-6 text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
            {PLACEHOLDER_NOTE}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const columns = [
    { title: "Shop", links: ["Living Room", "Bedroom", "Dining", "Home Office", "Appliances"] },
    { title: "Explore", links: ["Collections", "Our Story", "Showroom"] },
    { title: "Support", links: ["Contact", "Delivery", "Returns", "Warranty"] },
    { title: "Social", links: ["Instagram", "Facebook"] },
  ];

  return (
    <footer className="bg-graphite-deep text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 pb-10 md:px-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div>
            <img
              src={logo.url}
              alt="HOMEZO — Furniture & Home Appliances"
              loading="lazy"
              width={1160}
              height={280}
              className="h-10 w-auto"
            />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-slate-text">
              Furniture &amp; home appliances, selected for the way you live every day.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[11px] font-bold tracking-[0.24em] text-ivory/90 uppercase">
                {column.title}
              </h3>
              <ul className="mt-6 space-y-3.5">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="link-underline text-sm text-slate-text transition-colors hover:text-walnut"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-7 text-xs text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© HOMEZO 2026</p>
          <div className="flex gap-8">
            <a href="#top" className="link-underline transition-colors hover:text-walnut">
              Privacy
            </a>
            <a href="#top" className="link-underline transition-colors hover:text-walnut">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
