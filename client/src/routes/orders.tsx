import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { inr } from "@/lib/products";
import { Package, ChevronRight, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/orders")({
  head: () => ({ meta: [{ title: "My Orders — TrendVastra" }] }),
  component: Orders,
});

type OrderItem = {
  productId: string;
  name: string;
  image?: string;
  qty: number;
  price: number;
};

type Order = {
  _id: string;
  items: OrderItem[];
  total: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

const statusColor: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  shipped: "bg-purple-100 text-purple-800 border-purple-200",
  delivered: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
};

function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getMyOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="container-luxe py-24 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gold" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container-luxe py-24 text-center">
        <Package className="h-12 w-12 mx-auto text-gold" />
        <h1 className="font-display text-4xl mt-6">No orders yet</h1>
        <p className="text-muted-foreground mt-2">Your journey begins here.</p>
        <Link to="/shop" className="inline-flex mt-8 bg-ink text-primary-foreground px-8 py-4 text-xs tracking-[0.28em] uppercase hover:bg-gold hover:text-ink transition">
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      <div className="text-center mb-12">
        <p className="eyebrow">Your Atelier</p>
        <h1 className="font-display text-4xl md:text-5xl mt-2">My Orders</h1>
        <div className="gold-divider w-24 mx-auto mt-6" />
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        {orders.map((order) => (
          <Link
            key={order._id}
            to="/orders/$orderId"
            params={{ orderId: order._id }}
            className="block border border-border hover:border-gold transition p-6 group"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-muted-foreground font-mono">#{order._id.slice(-8).toUpperCase()}</span>
                  <Badge className={statusColor[order.status] || "bg-gray-100 text-gray-800"}>{order.status}</Badge>
                  {order.paymentStatus && (
                    <Badge variant="outline" className="text-xs">
                      {order.paymentStatus === "paid" ? "Paid" : order.paymentStatus}
                    </Badge>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  {order.items?.slice(0, 3).map((item, idx) => (
                    <span key={idx} className="text-sm text-muted-foreground truncate max-w-[200px]">
                      {item.name || `Item #${idx + 1}`}{item.qty > 1 ? ` (×${item.qty})` : ""}
                    </span>
                  ))}
                  {(order.items?.length || 0) > 3 && (
                    <span className="text-sm text-muted-foreground">+{order.items!.length - 3} more</span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-display text-xl">{inr(order.total)}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric", month: "short", day: "numeric",
                    })}
                  </span>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-gold transition shrink-0 mt-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
