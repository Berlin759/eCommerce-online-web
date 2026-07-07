import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { api } from "@/lib/api";
import { inr } from "@/lib/products";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Package, MapPin, CreditCard } from "lucide-react";

export const Route = createFileRoute("/orders/$orderId")({
  loader: async ({ params }) => {
    try {
      const order = await api.getOrder(params.orderId);
      if (!order) throw notFound();
      return { order };
    } catch {
      throw notFound();
    }
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `Order — TrendVastra` }],
  }),
  component: OrderDetail,
});

type Address = {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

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
  paymentId?: string;
  address?: Address;
  createdAt: string;
};

const statusColor: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-800 border-blue-200",
  shipped: "bg-purple-100 text-purple-800 border-purple-200",
  delivered: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-red-100 text-red-800 border-red-200",
};

function OrderDetail() {
  const { order } = Route.useLoaderData() as { order: Order };

  return (
    <div className="container-luxe py-12 md:py-16">
      <Link
        to="/orders"
        className="inline-flex items-center gap-1 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-gold transition mb-8"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back to Orders
      </Link>

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <p className="eyebrow">Order Details</p>
          <h1 className="font-display text-3xl md:text-4xl mt-2">Order #{order._id.slice(-8).toUpperCase()}</h1>
          <div className="gold-divider w-24 mx-auto mt-6" />
        </div>

        {/* Status */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <Badge className={(statusColor[order.status] || "bg-gray-100 text-gray-800") + " text-sm px-4 py-1.5"}>
            {order.status}
          </Badge>
          {order.paymentStatus && (
            <Badge variant="outline" className="text-sm px-4 py-1.5">
              {order.paymentStatus === "paid" ? "Paid" : order.paymentStatus}
            </Badge>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Items */}
          <div className="space-y-4">
            <h2 className="font-display text-xl flex items-center gap-2">
              <Package className="h-5 w-5 text-gold" /> Items
            </h2>
            <div className="space-y-3">
              {order.items?.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 pb-3 border-b border-border/60">
                  {item.image && (
                    <div className="w-16 aspect-[4/5] overflow-hidden shrink-0 bg-muted">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{item.name || `Item #${idx + 1}`}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.qty}</p>
                  </div>
                  <p className="text-sm font-semibold whitespace-nowrap">{inr(item.price * item.qty)}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-2 font-display text-xl">
              <span>Total</span>
              <span>{inr(order.total)}</span>
            </div>
          </div>

          {/* Shipping Address */}
          {order.address && (
            <div className="space-y-4">
              <h2 className="font-display text-xl flex items-center gap-2">
                <MapPin className="h-5 w-5 text-gold" /> Shipping Address
              </h2>
              <div className="bg-card p-5 border border-border/60 space-y-1.5 text-sm">
                <p className="font-semibold">{order.address.fullName}</p>
                <p>{order.address.street}</p>
                <p>{order.address.city}, {order.address.state} — {order.address.zip}</p>
                <p>{order.address.country}</p>
                <p className="text-muted-foreground">{order.address.phone}</p>
              </div>
            </div>
          )}
        </div>

        {/* Payment */}
        {order.paymentId && (
          <div className="mt-8 pt-8 border-t border-border">
            <h2 className="font-display text-xl flex items-center gap-2 mb-3">
              <CreditCard className="h-5 w-5 text-gold" /> Payment
            </h2>
            <div className="text-sm text-muted-foreground">
              <p>Payment ID: <span className="font-mono">{order.paymentId}</span></p>
              <p>Status: {order.paymentStatus === "paid" ? "Paid" : order.paymentStatus}</p>
            </div>
          </div>
        )}

        <div className="mt-8 text-center text-xs text-muted-foreground">
          Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", {
            year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  );
}
