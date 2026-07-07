import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export const Route = createFileRoute("/categories")({
  head: () => ({ meta: [{ title: "Categories — TrendVastra" }] }),
  component: Categories,
});

type Category = { _id: string; name: string; slug: string; image: string };

function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.listCategories().then((cats) => {
      setCategories(cats);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="min-h-screen bg-background" />;

  return (
    <div className="container-luxe py-16 md:py-24">
      <div className="text-center mb-14">
        <p className="eyebrow">Collections</p>
        <h1 className="font-display text-4xl md:text-6xl mt-2">Our Categories</h1>
        <div className="gold-divider w-24 mx-auto mt-6" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {categories.map((cat) => (
          <Link key={cat._id} to="/category/$slug" params={{ slug: cat.slug }} className="group">
            <div className="aspect-[4/5] overflow-hidden zoom-img bg-muted">
              <img src={cat.image} alt={cat.name} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="pt-4 text-center">
              <h3 className="font-display text-xl group-hover:text-gold transition">{cat.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
