import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { products, type Product } from "@/lib/homezo-data";

type CartLine = { product: Product; qty: number };

type ShopState = {
  cart: CartLine[];
  cartCount: number;
  cartTotal: number;
  wishlist: string[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;
  quickView: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  query: string;
  setQuery: (value: string) => void;
  results: Product[];
};

const ShopContext = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const addToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.product.id === product.id);
      if (existing) {
        return prev.map((line) =>
          line.product.id === product.id ? { ...line, qty: line.qty + 1 } : line,
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((line) => line.product.id !== id));
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const value = useMemo<ShopState>(() => {
    const trimmed = query.trim().toLowerCase();
    return {
      cart,
      cartCount: cart.reduce((sum, line) => sum + line.qty, 0),
      cartTotal: cart.reduce((sum, line) => sum + line.qty * line.product.price, 0),
      wishlist,
      addToCart,
      removeFromCart,
      toggleWishlist,
      isWished: (id: string) => wishlist.includes(id),
      quickView,
      openQuickView: (product: Product) => setQuickView(product),
      closeQuickView: () => setQuickView(null),
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      query,
      setQuery,
      results: trimmed
        ? products.filter(
            (p) =>
              p.name.toLowerCase().includes(trimmed) || p.category.toLowerCase().includes(trimmed),
          )
        : [],
    };
  }, [cart, wishlist, quickView, cartOpen, searchOpen, query, addToCart, removeFromCart, toggleWishlist]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside ShopProvider");
  return ctx;
}
