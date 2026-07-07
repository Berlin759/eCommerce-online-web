import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect, useCallback } from "react";
import { api, type Product } from "@/lib/api";
import { ProductCard, inr } from "@/components/site/ProductCard";
import { setAllProducts } from "@/lib/store";
import { SlidersHorizontal, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({ meta: [{ title: "Shop — TrendVastra" }, { name: "description", content: "Shop the full TrendVastra collection." }] }),
  component: Shop,
});

const sortOptions = [
  ["new", "Newest"],
  ["popular", "Popularity"],
  ["price-asc", "Price: Low to High"],
  ["price-desc", "Price: High to Low"],
  ["rating", "Highest Rated"],
] as const;

const PER_PAGE = 12;

function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<(typeof sortOptions)[number][0]>("new");
  const [category, setCategory] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [cats, setCats] = useState<string[]>([]);

  const fetchProducts = useCallback(async (p: number, s: string, c: string) => {
    setLoading(true);
    try {
      const params: Record<string, string> = { _page: String(p), _perPage: String(PER_PAGE), _sort: s };
      if (c !== "all") params.category = c;
      const data = await api.listProducts(params);
      setProducts(data.products);
      setTotalPages(data.totalPages || 1);
      setTotalItems(data.totalItems || 0);
      setAllProducts(data.products);
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  }, []);

  // Fetch categories once on mount
  useEffect(() => {
    api.listProducts({ _perPage: "200" }).then((d) => {
      const cc = Array.from(new Set(d.products.map((p: Product) => p.category))).filter(Boolean) as string[];
      setCats(cc);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    fetchProducts(page, sort, category);
  }, [page, sort, category, fetchProducts]);

  const filtered = useMemo(() => {
    if (maxPrice >= 100000) return products;
    return products.filter((p) => p.price <= maxPrice);
  }, [products, maxPrice]);

  function handleCategory(c: string) {
    setCategory(c);
    setPage(1);
  }

  function handleSort(s: (typeof sortOptions)[number][0]) {
    setSort(s);
    setPage(1);
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      <div className="text-center mb-12">
        <p className="eyebrow">Collection</p>
        <h1 className="font-display text-4xl md:text-6xl mt-2">The Complete Edit</h1>
        <div className="gold-divider w-24 mx-auto mt-6" />
      </div>
      <div className="grid lg:grid-cols-[260px_1fr] gap-10">
        <aside className="space-y-8 lg:sticky lg:top-32 lg:self-start">
          <div className="flex items-center gap-2 pb-4 border-b border-border">
            <SlidersHorizontal className="h-4 w-4" />
            <span className="eyebrow text-foreground">Refine</span>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider">Category</h4>
            <div className="space-y-2 text-sm">
              <label className="flex items-center gap-2 cursor-pointer hover:text-gold">
                <input type="radio" name="c" checked={category==="all"} onChange={() => handleCategory("all")} className="accent-[color:var(--gold)]" /> All
              </label>
              {cats.map((c) => (
                <label key={c} className="flex items-center gap-2 cursor-pointer hover:text-gold">
                  <input type="radio" name="c" checked={category===c} onChange={() => handleCategory(c)} className="accent-[color:var(--gold)]" /> {c}
                </label>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3 uppercase tracking-wider">Max Price</h4>
            <input type="range" min={500} max={100000} step={500} value={maxPrice} onChange={(e) => setMaxPrice(+e.target.value)} className="w-full accent-[color:var(--gold)]" />
            <p className="text-sm mt-2 text-muted-foreground">Up to {inr(maxPrice)}</p>
          </div>
        </aside>
        <div>
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
            <p className="text-sm text-muted-foreground">{totalItems} piece{totalItems !== 1 ? "s" : ""}</p>
            <select value={sort} onChange={(e) => handleSort(e.target.value as any)} className="bg-transparent border border-border px-4 py-2 text-sm focus:border-gold focus:outline-none">
              {sortOptions.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-8 w-8 animate-spin text-gold" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="p-2 border border-border hover:border-gold disabled:opacity-30 disabled:cursor-not-allowed transition"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 text-sm border transition ${
                        p === page
                          ? "border-gold bg-gold text-ink"
                          : "border-border hover:border-gold"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                    className="p-2 border border-border hover:border-gold disabled:opacity-30 disabled:cursor-not-allowed transition"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
