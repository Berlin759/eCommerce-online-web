import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { api, type Product } from "@/lib/api";
import { useStore } from "@/lib/store";
import { ProductCard, inr } from "@/components/site/ProductCard";
import { Heart, ShoppingBag, Truck, RotateCcw, ShieldCheck, Star, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$id")({
  loader: async ({ params }) => {
    const product = await api.getProduct(params.id).catch(() => null);
    if (!product) throw notFound();
    const all = await api.listProducts({ _perPage: "50" }).catch(() => ({ products: [] as Product[] }));
    return { product, related: all.products.filter((p: Product) => p.id !== product.id && p.category === product.category).slice(0, 4) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${((loaderData as any)?.product?.name || "Product")} — TrendVastra` },
      { name: "description", content: (loaderData as any)?.product?.description || "" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { product, related } = Route.useLoaderData();
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const wished = wishlist.includes(product.id);
  const gallery = product.images?.length ? product.images : [product.image];

  return (
    <div>
      <div className="container-luxe py-8 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-gold">Home</Link> / <Link to="/shop" className="hover:text-gold">Shop</Link> / <Link to={"/category/" + product.categorySlug} className="hover:text-gold">{product.category}</Link> / <span>{product.name}</span>
      </div>

      <div className="container-luxe grid lg:grid-cols-2 gap-10 lg:gap-16 pb-16">
        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-[80px_1fr] gap-4">
          <div className="hidden md:flex flex-col gap-3 order-1">
            {gallery.map((src: string, i: number) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={cn(
                  "aspect-[4/5] overflow-hidden border transition",
                  selectedImage === i ? "border-gold" : "border-border hover:border-gold"
                )}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="aspect-[4/5] overflow-hidden bg-muted order-2 zoom-img">
            <img src={gallery[selectedImage]} alt={product.name} className="h-full w-full object-cover" />
          </div>
        </div>

        {/* Details */}
        <div className="space-y-6">
          <div>
            <p className="eyebrow">{product.category}</p>
            <h1 className="font-display text-3xl md:text-5xl mt-2 leading-tight">{product.name}</h1>
            <div className="flex items-center gap-3 mt-4">
              <div className="flex gap-0.5 text-gold">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} className={cn("h-4 w-4", i < Math.round(product.rating) && "fill-current")} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating} · {product.reviews} reviews</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl">{inr(product.price)}</span>
            {product.compareAt && (
              <>
                <span className="text-muted-foreground line-through">{inr(product.compareAt)}</span>
                <span className="text-gold text-sm font-medium">
                  Save {inr(product.compareAt - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-muted-foreground">Inclusive of all taxes</p>

          <div className="gold-divider" />

          <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="eyebrow text-foreground">Size</p>
              <button className="text-xs underline text-muted-foreground">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s: string) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-w-14 px-4 py-2.5 text-sm border transition",
                    size === s ? "border-ink bg-ink text-primary-foreground" : "border-border hover:border-gold"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-foreground mb-3">Colour</p>
            <div className="flex gap-2">
              {product.colors.map((c: string) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    "h-8 w-8 rounded-full border transition",
                    color === c ? "border-gold ring-2 ring-gold ring-offset-2" : "border-border"
                  )}
                  style={{ backgroundColor: c }}
                  aria-label={c}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:text-gold"><Minus className="h-4 w-4" /></button>
              <span className="w-10 text-center text-sm tabular-nums">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3 hover:text-gold"><Plus className="h-4 w-4" /></button>
            </div>
            <button
              onClick={() => addToCart(product.id, qty, size)}
              className="flex-1 bg-ink text-primary-foreground px-6 py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-gold hover:text-ink transition flex items-center justify-center gap-2"
            >
              <ShoppingBag className="h-4 w-4" /> Add to Bag
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={cn("p-4 border border-border hover:border-gold transition", wished && "border-gold text-gold")}
              aria-label="Wishlist"
            >
              <Heart className={cn("h-5 w-5", wished && "fill-current")} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 text-xs text-muted-foreground">
            <div className="flex flex-col items-center gap-2 text-center p-4 border border-border/60">
              <Truck className="h-5 w-5 text-gold" /> Free Shipping
            </div>
            <div className="flex flex-col items-center gap-2 text-center p-4 border border-border/60">
              <RotateCcw className="h-5 w-5 text-gold" /> Easy Returns
            </div>
            <div className="flex flex-col items-center gap-2 text-center p-4 border border-border/60">
              <ShieldCheck className="h-5 w-5 text-gold" /> Authentic
            </div>
          </div>

          <div className="pt-6 border-t border-border space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <span className="text-muted-foreground">Fabric</span><span>{product.fabric}</span>
              <span className="text-muted-foreground">SKU</span><span className="font-mono">{product.id.toUpperCase()}</span>
              <span className="text-muted-foreground">Care</span><span>Dry clean only</span>
              <span className="text-muted-foreground">Origin</span><span>Handcrafted in India</span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-luxe py-16 border-t border-border">
          <h2 className="font-display text-3xl md:text-4xl mb-10 text-center">You May Also Love</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {related.map((p: Product) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
