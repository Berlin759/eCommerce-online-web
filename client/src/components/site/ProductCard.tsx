import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/api";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, wishlist, addToCart } = useStore();
  const wished = wishlist.includes(product.id);

  return (
    <div className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-muted zoom-img">
        <Link to="/product/$id" params={{ id: product.id }} className="block h-full w-full">
          <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
        </Link>
        {product.badge && (
          <span className={cn(
            "absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-[0.2em] uppercase font-medium",
            product.badge === "Sale" ? "bg-destructive text-destructive-foreground"
              : product.badge === "New" ? "bg-ink text-primary-foreground"
              : "bg-gold text-ink"
          )}>
            {product.badge}
          </span>
        )}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label="Wishlist"
          className={cn(
            "absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-background/85 backdrop-blur transition",
            "opacity-0 group-hover:opacity-100 hover:bg-gold hover:text-ink",
            wished && "opacity-100 text-gold"
          )}
        >
          <Heart className={cn("h-4 w-4", wished && "fill-current")} />
        </button>
        <button
          onClick={() => addToCart(product.id)}
          className="absolute bottom-0 inset-x-0 bg-ink text-primary-foreground py-3 text-[11px] tracking-[0.25em] uppercase font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-center gap-2"
        >
          <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag
        </button>
      </div>
      <div className="pt-4 space-y-1">
        <p className="eyebrow text-muted-foreground">{product.category}</p>
        <Link to="/product/$id" params={{ id: product.id }} className="block text-sm font-medium leading-snug hover:text-gold transition line-clamp-2">
          {product.name}
        </Link>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-sm font-semibold">{inr(product.price)}</span>
          {product.compareAt && (
            <>
              <span className="text-xs text-muted-foreground line-through">{inr(product.compareAt)}</span>
              <span className="text-xs text-gold font-medium">
                {Math.round(((product.compareAt - product.price) / product.compareAt) * 100)}% off
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export { inr };
