import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, User, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/category/sarees", label: "Sarees" },
  { to: "/category/lehengas", label: "Lehengas" },
  { to: "/category/ethnic-wear", label: "Men" },
  { to: "/category/kids", label: "Kids" },
  { to: "/about", label: "About" },
];

export function Header() {
  const { cartCount, wishlistCount, isAuth, user, logout } = useStore();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-xl">
      <div className="bg-ink text-primary-foreground text-[11px] tracking-[0.25em] uppercase">
        <div className="container-luxe flex items-center justify-center gap-6 py-2 overflow-hidden">
          <span>Free Shipping over ₹1,999</span>
          <span className="hidden sm:inline text-gold">✦</span>
          <span className="hidden sm:inline">Festive Edit — Up to 40% Off</span>
          <span className="hidden md:inline text-gold">✦</span>
          <span className="hidden md:inline">Handcrafted in India</span>
        </div>
      </div>
      <div className="container-luxe grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4 md:py-5">
        <button className="md:hidden -ml-2 p-2" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <Link to="/" className="justify-self-center md:justify-self-start">
          <div className="flex items-baseline gap-1">
            <span className="font-display text-2xl md:text-3xl tracking-tight">Trend</span>
            <span className="font-display text-2xl md:text-3xl text-gold tracking-tight">Vastra</span>
          </div>
          <div className="hidden md:block text-[9px] tracking-[0.4em] text-muted-foreground uppercase mt-0.5">Couture · India</div>
        </Link>
        <nav className="hidden md:flex items-center justify-center gap-7 text-[13px] font-medium uppercase tracking-[0.18em]">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="gold-underline text-foreground/80 hover:text-foreground transition" activeProps={{ className: "text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 md:gap-2 justify-self-end">
          <button className="p-2 hover:text-gold transition" aria-label="Search"><Search className="h-5 w-5" /></button>
          <div className="relative">
            <button onClick={() => setProfileOpen((o) => !o)} className="p-2 hover:text-gold transition" aria-label="Account">
              <User className="h-5 w-5" />
            </button>
            {profileOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border/60 shadow-lg rounded-sm z-50">
                {isAuth ? (
                  <div className="py-2">
                    <div className="px-4 py-2 border-b border-border/60">
                      <p className="text-sm font-medium truncate">{user?.name || user?.email}</p>
                      <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                    </div>
                    <Link to="/orders" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-secondary/50 transition">My Orders</Link>
                    <button onClick={() => { handleLogout(); setProfileOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-secondary/50 transition flex items-center gap-2">
                      <LogOut className="h-3.5 w-3.5" /> Logout
                    </button>
                  </div>
                ) : (
                  <div className="py-2">
                    <Link to="/login" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-secondary/50 transition">Sign In</Link>
                    <Link to="/login" onClick={() => setProfileOpen(false)} className="block px-4 py-2 text-sm hover:bg-secondary/50 transition">Create Account</Link>
                  </div>
                )}
              </div>
            )}
          </div>
          <Link to="/wishlist" className="relative p-2 hover:text-gold transition" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && <span className="absolute top-0 right-0 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-semibold text-ink">{wishlistCount}</span>}
          </Link>
          <Link to="/cart" className="relative p-2 hover:text-gold transition" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && <span className="absolute top-0 right-0 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-semibold text-ink">{cartCount}</span>}
          </Link>
        </div>
      </div>
      <div className={cn("md:hidden overflow-hidden border-t border-border/60 transition-[max-height] duration-300", open ? "max-h-[500px]" : "max-h-0")}>
        <nav className="container-luxe flex flex-col py-4 gap-1">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 border-b border-border/50 text-sm uppercase tracking-[0.18em]">{n.label}</Link>
          ))}
          {isAuth ? (
            <>
              <Link to="/orders" onClick={() => setOpen(false)} className="py-3 border-b border-border/50 text-sm uppercase tracking-[0.18em]">My Orders</Link>
              <button onClick={() => { handleLogout(); setOpen(false); }} className="py-3 text-left text-sm uppercase tracking-[0.18em] text-destructive">Logout</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="py-3 border-b border-border/50 text-sm uppercase tracking-[0.18em]">Sign In</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
