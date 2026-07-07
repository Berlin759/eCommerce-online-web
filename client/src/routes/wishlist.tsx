import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { api, type Product } from "@/lib/api";
import { ProductCard } from "@/components/site/ProductCard";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "Wishlist — TrendVastra" }] }),
  component: Wishlist,
});

function Wishlist() {
  const { wishlist } = useStore();
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (wishlist.length === 0) {
      setLoading(false);
      return;
    }
    api.listProducts({ _perPage: "100" }).then((data) => {
      setItems(data.products.filter((p: Product) => wishlist.includes(p.id)));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [wishlist]);

  if (loading) return <div className="min-h-screen bg-background" />;

  return (
    <div className="container-luxe py-12 md:py-16">
      <div className="text-center mb-12">
        <p className="eyebrow">Saved For Later</p>
        <h1 className="font-display text-4xl md:text-5xl mt-2">Your Wishlist</h1>
        <div className="gold-divider w-24 mx-auto mt-6" />
      </div>
      {items.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="h-12 w-12 mx-auto text-gold" />
          <p className="mt-6 text-muted-foreground">Your wishlist is empty.</p>
          <Link to="/shop" className="inline-flex mt-6 bg-ink text-primary-foreground px-6 py-3 text-xs tracking-[0.28em] uppercase hover:bg-gold hover:text-ink transition">
            Discover Pieces
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
