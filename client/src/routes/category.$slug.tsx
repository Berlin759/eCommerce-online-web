import { createFileRoute, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api, type Product } from "@/lib/api";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => ({ slug: params.slug }),
  head: ({ loaderData }) => ({
    meta: [{ title: `${((loaderData as any)?.slug || "Category").replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase())} — TrendVastra` }],
  }),
  component: Category,
});

function Category() {
  const { slug } = Route.useLoaderData();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.listProducts({ _perPage: "100" }).then((data) => {
      const catName = slug.replace(/-/g, " ");
      const filtered = data.products.filter((p: Product) =>
        p.categorySlug === slug || p.category.toLowerCase() === catName
      );
      setProducts(filtered);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-background" />;

  const catName = slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());

  if (products.length === 0) {
    return (
      <div className="container-luxe py-24 text-center">
        <h1 className="font-display text-4xl">{catName}</h1>
        <p className="text-muted-foreground mt-4">No products found in this category.</p>
      </div>
    );
  }

  return (
    <div>
      <section className="relative h-[45vh] min-h-[320px] overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="container-luxe relative h-full flex flex-col justify-end pb-12 text-primary-foreground">
          <p className="eyebrow">Collection</p>
          <h1 className="font-display text-5xl md:text-7xl mt-2">{catName}</h1>
        </div>
      </section>
      <div className="container-luxe py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
