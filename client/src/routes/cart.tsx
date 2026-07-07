import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { inr } from "@/components/site/ProductCard";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Shopping Bag — TrendVastra" }] }),
  component: Cart,
});

function Cart() {
  const { cartItems, updateQty, removeFromCart, cartSubtotal, cartCount } = useStore();
  const shipping = cartSubtotal > 1999 || cartSubtotal === 0 ? 0 : 149;
  const total = cartSubtotal + shipping;

  if (cartCount === 0) {
    return (
      <div className="container-luxe py-24 text-center">
        <ShoppingBag className="h-12 w-12 mx-auto text-gold" />
        <h1 className="font-display text-4xl mt-6">Your bag is empty</h1>
        <p className="text-muted-foreground mt-2">Begin your journey through our collections.</p>
        <Link to="/shop" className="inline-flex mt-8 bg-ink text-primary-foreground px-8 py-4 text-xs tracking-[0.28em] uppercase hover:bg-gold hover:text-ink transition">
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      <div className="text-center mb-12">
        <p className="eyebrow">Your Selection</p>
        <h1 className="font-display text-4xl md:text-5xl mt-2">Shopping Bag</h1>
      </div>
      <div className="grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="grid grid-cols-[100px_1fr_auto] md:grid-cols-[140px_1fr_auto] gap-4 md:gap-6 pb-6 border-b border-border">
              <Link to="/product/$id" params={{ id: item.product.id }} className="aspect-[4/5] overflow-hidden bg-muted">
                <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
              </Link>
              <div className="min-w-0 flex flex-col justify-between py-1">
                <div>
                  <p className="eyebrow text-muted-foreground">{item.product.category}</p>
                  <Link to="/product/$id" params={{ id: item.product.id }} className="font-medium hover:text-gold transition line-clamp-2">
                    {item.product.name}
                  </Link>
                </div>
                <div className="flex items-center border border-border w-fit mt-3">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="p-2 hover:text-gold"><Minus className="h-3.5 w-3.5" /></button>
                  <span className="w-8 text-center text-sm tabular-nums">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="p-2 hover:text-gold"><Plus className="h-3.5 w-3.5" /></button>
                </div>
              </div>
              <div className="text-right flex flex-col justify-between">
                <button onClick={() => removeFromCart(item.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive ml-auto">
                  <X className="h-4 w-4" />
                </button>
                <p className="font-semibold">{inr(item.product.price * item.qty)}</p>
              </div>
            </div>
          ))}
        </div>
        <aside className="bg-secondary/50 p-8 h-fit space-y-5 lg:sticky lg:top-32">
          <h2 className="font-display text-2xl">Order Summary</h2>
          <div className="gold-divider" />
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{inr(cartSubtotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : inr(shipping)}</span></div>
          </div>
          <div className="gold-divider" />
          <div className="flex justify-between items-baseline">
            <span className="text-sm uppercase tracking-widest">Total</span>
            <span className="font-display text-2xl">{inr(total)}</span>
          </div>
          <Link to="/checkout" className="w-full bg-ink text-primary-foreground py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-gold hover:text-ink transition flex items-center justify-center gap-2">
            Proceed to Checkout <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/shop" className="block text-center text-xs tracking-[0.25em] uppercase gold-underline">Continue Shopping</Link>
        </aside>
      </div>
    </div>
  );
}
