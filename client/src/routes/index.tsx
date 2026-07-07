import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Sparkles, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { api, type Product } from "@/lib/api";
import { ProductCard } from "@/components/site/ProductCard";
import { setAllProducts } from "@/lib/store";

const VITE_BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:9000";

export const Route = createFileRoute("/")({
  component: Home,
});

function Countdown() {
  const [t, setT] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const end = new Date();
    end.setHours(end.getHours() + 23, 47, 12);
    const tick = () => {
      const diff = Math.max(0, end.getTime() - Date.now());
      setT({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const box = (n: number, l: string) => (
    <div className="text-center">
      <div className="font-display text-4xl md:text-5xl text-gold tabular-nums">{String(n).padStart(2,"0")}</div>
      <div className="text-[10px] tracking-[0.3em] uppercase text-primary-foreground/60 mt-1">{l}</div>
    </div>
  );
  return (
    <div className="flex items-center justify-center gap-6 md:gap-10">
      {box(t.h,"Hours")}<span className="text-gold text-3xl">:</span>
      {box(t.m,"Minutes")}<span className="text-gold text-3xl">:</span>
      {box(t.s,"Seconds")}
    </div>
  );
}

type VideoBlock = {
  name: string;
  videos: Array<{ _id: string; title: string; videoUrl: string; block: string; order: number }>;
};

type VideoBlockData = { success: boolean; blocks: VideoBlock[] };

function VideoSection({ block }: { block: VideoBlock }) {
  return (
    <section className="w-full overflow-hidden bg-ink">
      <div className="relative">
        {block.videos.length === 1 ? (
          <video src={block.videos[0].videoUrl} autoPlay loop muted playsInline className="w-full h-[50vh] md:h-[70vh] lg:h-[80vh] object-cover" />
        ) : (
          <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {block.videos.map((video) => (
              <video key={video._id} src={video.videoUrl} autoPlay loop muted playsInline className="flex-none w-full md:w-[80vw] lg:w-[70vw] h-[50vh] md:h-[70vh] lg:h-[80vh] object-cover snap-center" />
            ))}
          </div>
        )}
        {block.name && (
          <div className="absolute bottom-6 left-6 z-10">
            <span className="bg-black/50 text-white px-4 py-2 text-xs tracking-widest uppercase backdrop-blur-sm">{block.name}</span>
          </div>
        )}
      </div>
    </section>
  );
}

type Banner = { _id: string; title: string; subtitle: string; description: string; discount: string; from: string; sale: string; image: string };
type Category = { _id: string; name: string; slug: string; image: string };

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [videoBlocks, setVideoBlocks] = useState<VideoBlock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.listProducts({ _perPage: "50" }).catch(() => ({ products: [] as Product[], total: 0 })),
      api.listCategories().catch(() => []),
      api.listBanners().catch(() => []),
      fetch(`${VITE_BACKEND_URL}/api/video/blocks`).then(r => r.json()).then((d: VideoBlockData) => d.blocks || []).catch(() => []),
    ]).then(([pData, cats, banns, vBlocks]) => {
      setProducts(pData.products);
      setAllProducts(pData.products);
      setCategories(cats);
      setBanners(banns);
      setVideoBlocks(vBlocks);
      setLoading(false);
    });
  }, []);

  const bestSellers = products.filter(p => p.badge === "Bestseller").length ? products.filter(p => p.badge === "Bestseller") : products.slice(0, 4);
  const newArrivals = products.filter(p => p.badge === "New").length ? products.filter(p => p.badge === "New") : products.slice(0, 4);
  const trending = products.filter(p => p.badge === "Trending").length ? products.filter(p => p.badge === "Trending") : products.slice(2, 6);

  if (loading) return <div className="min-h-screen bg-background" />;

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-ink text-primary-foreground overflow-hidden">
        <div className="container-luxe grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-16 md:py-24 lg:py-32">
          <div className="animate-fade-up space-y-8 relative z-10">
            {banners.length > 0 ? (
              <>
                <p className="eyebrow">{banners[0].subtitle || "Festive Edit · SS26"}</p>
                <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02]">{banners[0].title || "Where heritage meets the modern muse"}</h1>
                <p className="text-base md:text-lg text-primary-foreground/70 max-w-lg leading-relaxed">{banners[0].description}</p>
                {banners[0].discount && <div className="flex items-center gap-6 pt-6 text-xs text-primary-foreground/50"><span className="bg-gold text-ink px-4 py-2 font-semibold">{banners[0].discount} Off</span></div>}
              </>
            ) : (
              <>
                <p className="eyebrow">Festive Edit · SS26</p>
                <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.02]">Where heritage meets <em className="text-gold not-italic">the modern muse</em>.</h1>
                <p className="text-base md:text-lg text-primary-foreground/70 max-w-lg leading-relaxed">Explore hand-embroidered sarees, sculpted lehengas, and tailored menswear — crafted by master artisans across India.</p>
              </>
            )}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/shop" className="group inline-flex items-center gap-3 bg-gold text-ink px-8 py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-primary-foreground transition">
                Shop Collection <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </Link>
            </div>
          </div>
          <div className="relative animate-fade-up">
            {banners[0]?.image ? (
              <div className="overflow-hidden">
                <img src={banners[0].image} alt={banners[0].title} className="w-full h-[50vh] md:h-[65vh] object-cover" />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 md:gap-5">
                <div className="aspect-[3/4] overflow-hidden bg-muted" />
                <div className="aspect-[3/4] overflow-hidden mt-8 md:mt-12 bg-muted" />
              </div>
            )}
            {banners[0]?.discount && (
              <div className="absolute -bottom-4 -left-4 bg-gold text-ink px-6 py-4 hidden md:block">
                <div className="font-display text-2xl">{banners[0].discount}</div>
                <div className="text-[10px] tracking-[0.25em] uppercase">{banners[0].sale || "Special Offer"}</div>
              </div>
            )}
          </div>
        </div>
        <div className="border-y border-primary-foreground/10 py-4 overflow-hidden">
          <div className="flex gap-16 animate-marquee whitespace-nowrap text-xs tracking-[0.3em] uppercase text-primary-foreground/60">
            {Array(2).fill(0).map((_, i) => (
              <div key={i} className="flex gap-16 shrink-0">
                <span>Free Shipping ₹1,999+</span><span className="text-gold">✦</span>
                <span>Cash on Delivery</span><span className="text-gold">✦</span>
                <span>Easy 7-Day Returns</span><span className="text-gold">✦</span>
                <span>Handcrafted in India</span><span className="text-gold">✦</span>
                <span>Secure Checkout</span><span className="text-gold">✦</span>
                <span>Loyalty Rewards</span><span className="text-gold">✦</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO BLOCK 1 */}
      {videoBlocks[0] && <VideoSection block={videoBlocks[0]} />}

      {/* CATEGORIES */}
      {categories.length > 0 && (
        <section className="container-luxe py-20 md:py-28">
          <div className="flex items-end justify-between mb-12 gap-4">
            <div>
              <p className="eyebrow">Shop by</p>
              <h2 className="font-display text-4xl md:text-5xl mt-2">Signature Categories</h2>
            </div>
            <Link to="/categories" className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase gold-underline">View all <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((c) => (
              <Link key={c._id} to="/category/$slug" params={{ slug: c.slug }} className="group">
                <div className="aspect-[3/4] overflow-hidden zoom-img bg-muted">
                  <img src={c.image} alt={c.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="pt-3 text-center">
                  <p className="text-sm font-medium tracking-wide group-hover:text-gold transition">{c.name}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* VIDEO BLOCK 2 */}
      {videoBlocks[1] && <VideoSection block={videoBlocks[1]} />}

      {/* NEW ARRIVALS */}
      {newArrivals.length > 0 && (
        <section className="container-luxe pb-20 md:pb-28">
          <div className="flex items-end justify-between mb-12 gap-4">
            <div>
              <p className="eyebrow flex items-center gap-2"><Sparkles className="h-3 w-3" /> Just In</p>
              <h2 className="font-display text-4xl md:text-5xl mt-2">New Arrivals</h2>
            </div>
            <Link to="/shop" className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase gold-underline">Shop All <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {newArrivals.slice(0,4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* VIDEO BLOCK 3 */}
      {videoBlocks[2] && <VideoSection block={videoBlocks[2]} />}

      {/* FLASH SALE */}
      <section className="bg-ink text-primary-foreground py-20 md:py-28">
        <div className="container-luxe text-center max-w-3xl mx-auto space-y-8">
          <p className="eyebrow">Limited Time</p>
          <h2 className="font-display text-4xl md:text-6xl">The Festive Flash Sale</h2>
          <p className="text-primary-foreground/70">Up to 40% off on hand-selected pieces from our signature collections.</p>
          <Countdown />
          <Link to="/shop" className="inline-flex items-center gap-3 bg-gold text-ink px-8 py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-primary-foreground transition">
            Shop the Sale <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* VIDEO BLOCK 4 */}
      {videoBlocks[3] && <VideoSection block={videoBlocks[3]} />}

      {/* BESTSELLERS */}
      {bestSellers.length > 0 && (
        <section className="container-luxe py-20 md:py-28">
          <div className="text-center mb-14">
            <p className="eyebrow">Loved by many</p>
            <h2 className="font-display text-4xl md:text-5xl mt-2">Best Sellers</h2>
            <div className="gold-divider w-24 mx-auto mt-6" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* VIDEO BLOCK 5 */}
      {videoBlocks[4] && <VideoSection block={videoBlocks[4]} />}

      {/* TRENDING */}
      {trending.length > 0 && (
        <section className="container-luxe pb-20 md:pb-28">
          <div className="flex items-end justify-between mb-12 gap-4">
            <div>
              <p className="eyebrow">This Week</p>
              <h2 className="font-display text-4xl md:text-5xl mt-2">Trending Now</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {trending.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* VIDEO BLOCK 6 */}
      {videoBlocks[5] && <VideoSection block={videoBlocks[5]} />}

      {/* WHY */}
      <section className="border-y border-border bg-secondary/40">
        <div className="container-luxe py-16 grid md:grid-cols-4 gap-8">
          {[
            [Truck, "Complimentary Shipping", "On orders above ₹1,999"],
            [ShieldCheck, "Authentic Craftsmanship", "Hand-finished by artisans"],
            [RotateCcw, "Easy Returns", "7 days, no questions asked"],
            [Sparkles, "Loyalty Rewards", "Earn points on every order"],
          ].map(([Icon, t, d]: any) => (
            <div key={t} className="text-center md:text-left space-y-3">
              <Icon className="h-6 w-6 text-gold mx-auto md:mx-0" />
              <h4 className="font-display text-lg">{t}</h4>
              <p className="text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-luxe py-20 md:py-28">
        <div className="text-center mb-14">
          <p className="eyebrow">Kind Words</p>
          <h2 className="font-display text-4xl md:text-5xl mt-2">From Our House to Yours</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {[
            ["Aarushi M.", "Mumbai", "The lehenga was breathtaking. Every hand-stitched detail exceeded my expectations."],
            ["Rohan K.", "Delhi", "Tailoring is impeccable. My sherwani felt made for royalty."],
            ["Priya S.", "Bengaluru", "Second time buying — TrendVastra is my go-to for festive occasions."],
          ].map(([n, c, t]) => (
            <div key={n} className="bg-card p-8 border border-border/60 hover-lift">
              <div className="flex gap-0.5 text-gold mb-4">
                {Array(5).fill(0).map((_,i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm leading-relaxed italic">"{t}"</p>
              <div className="mt-6 pt-6 border-t border-border/60">
                <p className="font-medium text-sm">{n}</p>
                <p className="text-xs text-muted-foreground">{c}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="container-luxe pb-24">
        <div className="bg-ink text-primary-foreground p-12 md:p-20 text-center">
          <p className="eyebrow">Join The Atelier</p>
          <h2 className="font-display text-3xl md:text-5xl mt-3 max-w-2xl mx-auto">Early access to new drops, private previews & 10% off your first order.</h2>
          <form className="mt-8 flex flex-col sm:flex-row max-w-xl mx-auto gap-3">
            <input type="email" placeholder="your@email.com" className="flex-1 bg-transparent border border-primary-foreground/25 px-5 py-4 text-sm placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold" />
            <button className="bg-gold text-ink px-8 py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-primary-foreground transition">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}
