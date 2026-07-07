import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { api, type Product } from "./api";

type CartItem = { id: string; qty: number; size?: string };

type User = {
  _id: string;
  name: string;
  email: string;
  role?: string;
};

type State = {
  cart: CartItem[];
  wishlist: string[];
  user: User | null;
  token: string | null;
  isAuth: boolean;
  addToCart: (id: string, qty?: number, size?: string) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  cartCount: number;
  wishlistCount: number;
  cartItems: (CartItem & { product: Product })[];
  cartSubtotal: number;
};

const Ctx = createContext<State | null>(null);

const KEY = "trendvastra:v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setCart(parsed.cart ?? []);
        setWishlist(parsed.wishlist ?? []);
      }
      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        setToken(savedToken);
      }
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(KEY, JSON.stringify({ cart, wishlist }));
  }, [cart, wishlist, hydrated]);

  useEffect(() => {
    if (token) {
      api.getProfile().then((u: any) => setUser(u)).catch(() => {
        localStorage.removeItem("token");
        setToken(null);
      });
    }
  }, [token]);

  const addToCart = useCallback((id: string, qty = 1, size?: string) =>
    setCart((c) => {
      const existing = c.find((i) => i.id === id);
      if (existing) return c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id, qty, size }];
    }), []);

  const removeFromCart = useCallback((id: string) => setCart((c) => c.filter((i) => i.id !== id)), []);
  const updateQty = useCallback((id: string, qty: number) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((id: string) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])), []);

  const setAuth = useCallback((t: string, u: User) => {
    localStorage.setItem("token", t);
    setToken(t);
    setUser(u);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setCart([]);
    setWishlist([]);
  }, []);

  const cartItems = cart
    .map((i) => {
      const product = allProducts.find((p) => p.id === i.id);
      return product ? { ...i, product } : null;
    })
    .filter(Boolean) as (CartItem & { product: Product })[];

  const cartSubtotal = cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <Ctx.Provider
      value={{
        cart, wishlist, user, token, isAuth: !!token,
        addToCart, removeFromCart, updateQty, clearCart,
        toggleWishlist, setAuth, logout,
        cartCount, wishlistCount: wishlist.length, cartItems, cartSubtotal,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

let allProducts: Product[] = [];

export function setAllProducts(products: Product[]) {
  allProducts = products;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
