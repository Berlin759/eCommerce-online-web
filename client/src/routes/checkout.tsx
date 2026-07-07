import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { useStore } from "@/lib/store";
import { inr } from "@/components/site/ProductCard";
import { Loader2, CreditCard, ChevronLeft } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — TrendVastra" }] }),
  component: Checkout,
});

const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_placeholder";

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

type Address = {
  _id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault?: boolean;
};

const emptyAddress = { fullName: "", phone: "", street: "", city: "", state: "", zip: "", country: "India" };

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartSubtotal, cartCount, clearCart, user } = useStore();
  const [step, setStep] = useState<"address" | "payment">("address");
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [address, setAddress] = useState(emptyAddress);
  const [loading, setLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  const shipping = cartSubtotal > 1999 || cartSubtotal === 0 ? 0 : 149;
  const tax = Math.round(cartSubtotal * 0.05);
  const total = cartSubtotal + shipping + tax;

  useEffect(() => {
    if (user) {
      api.getAddresses().then((addrs: Address[]) => {
        setSavedAddresses(addrs);
        const def = addrs.find((a) => a.isDefault);
        if (def) {
          setSelectedAddressId(def._id);
          setAddress(def);
        }
      }).catch(() => {});
    }
    loadRazorpayScript().then(setScriptLoaded);
  }, [user]);

  function selectAddress(addr: Address) {
    setSelectedAddressId(addr._id);
    setAddress(addr);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!address.fullName || !address.phone || !address.street || !address.city || !address.state || !address.zip) {
      return toast.error("Please fill in all address fields");
    }
    if (!scriptLoaded) {
      return toast.error("Payment gateway is loading. Please try again.");
    }
    setLoading(true);
    setStep("payment");
    try {
      const orderData = await api.createPaymentOrder({ amount: Math.round(total * 100) });
      const options = {
        key: RAZORPAY_KEY,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "TrendVastra",
        description: `Order of ${cartCount} item(s)`,
        order_id: orderData.id,
        prefill: {
          name: address.fullName,
          email: user?.email || "",
          contact: address.phone,
        },
        theme: { color: "#D4AF37" },
        handler: async function (response: any) {
          try {
            await api.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            await api.createOrder({
              items: cartItems.map((i) => ({ productId: i.id, qty: i.qty, size: i.size })),
              address,
              total,
              paymentId: response.razorpay_payment_id,
            });
            clearCart();
            toast.success("Order placed successfully!");
            navigate({ to: "/orders" });
          } catch (err: any) {
            toast.error(err.message || "Payment verification failed");
            setStep("address");
          }
        },
        modal: {
          ondismiss: function () {
            setStep("address");
            setLoading(false);
          },
        },
      };
      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        toast.error(response.error?.description || "Payment failed");
        setStep("address");
        setLoading(false);
      });
      rzp.open();
    } catch (err: any) {
      toast.error(err.message || "Failed to initiate payment");
      setStep("address");
      setLoading(false);
    }
  }

  if (cartCount === 0) {
    return (
      <div className="container-luxe py-24 text-center">
        <CreditCard className="h-12 w-12 mx-auto text-gold" />
        <h1 className="font-display text-4xl mt-6">Nothing to check out</h1>
        <p className="text-muted-foreground mt-2">Your bag is empty.</p>
        <Link to="/shop" className="inline-flex mt-8 bg-ink text-primary-foreground px-8 py-4 text-xs tracking-[0.28em] uppercase hover:bg-gold hover:text-ink transition">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container-luxe py-12 md:py-16">
      <div className="text-center mb-12">
        <p className="eyebrow">Secure Checkout</p>
        <h1 className="font-display text-4xl md:text-5xl mt-2">Complete Your Order</h1>
        <div className="gold-divider w-24 mx-auto mt-6" />
      </div>

      <div className="grid lg:grid-cols-[1fr_420px] gap-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Saved Addresses */}
          {savedAddresses.length > 0 && (
            <div>
              <h2 className="font-display text-xl mb-4">Saved Addresses</h2>
              <div className="space-y-3">
                {savedAddresses.map((addr) => (
                  <label
                    key={addr._id}
                    className={`block p-4 border cursor-pointer transition ${
                      selectedAddressId === addr._id ? "border-gold bg-gold/5" : "border-border hover:border-gold"
                    }`}
                  >
                    <input
                      type="radio"
                      name="savedAddress"
                      checked={selectedAddressId === addr._id}
                      onChange={() => selectAddress(addr)}
                      className="sr-only"
                    />
                    <p className="font-semibold text-sm">{addr.fullName}</p>
                    <p className="text-sm text-muted-foreground">{addr.street}, {addr.city}, {addr.state} — {addr.zip}</p>
                    <p className="text-xs text-muted-foreground">{addr.phone}</p>
                    {addr.isDefault && <span className="text-[10px] tracking-widest uppercase text-gold">Default</span>}
                  </label>
                ))}
                <button
                  type="button"
                  onClick={() => { setSelectedAddressId(""); setAddress(emptyAddress); }}
                  className="text-xs tracking-[0.2em] uppercase gold-underline"
                >
                  + Add New Address
                </button>
              </div>
            </div>
          )}

          {/* Address Form */}
          <div>
            <h2 className="font-display text-xl mb-4">Shipping Address</h2>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="eyebrow text-foreground block mb-1.5">Full Name</label>
                  <input
                    required
                    value={address.fullName}
                    onChange={(e) => setAddress((a) => ({ ...a, fullName: e.target.value }))}
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                    placeholder="Name"
                  />
                </div>
                <div>
                  <label className="eyebrow text-foreground block mb-1.5">Phone</label>
                  <input
                    required
                    value={address.phone}
                    onChange={(e) => setAddress((a) => ({ ...a, phone: e.target.value }))}
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div>
                <label className="eyebrow text-foreground block mb-1.5">Street Address</label>
                <input
                  required
                  value={address.street}
                  onChange={(e) => setAddress((a) => ({ ...a, street: e.target.value }))}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  placeholder="House / Flat / Street"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="eyebrow text-foreground block mb-1.5">City</label>
                  <input
                    required
                    value={address.city}
                    onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="eyebrow text-foreground block mb-1.5">State</label>
                  <input
                    required
                    value={address.state}
                    onChange={(e) => setAddress((a) => ({ ...a, state: e.target.value }))}
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="eyebrow text-foreground block mb-1.5">ZIP Code</label>
                  <input
                    required
                    value={address.zip}
                    onChange={(e) => setAddress((a) => ({ ...a, zip: e.target.value }))}
                    className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="eyebrow text-foreground block mb-1.5">Country</label>
                <input
                  value={address.country}
                  onChange={(e) => setAddress((a) => ({ ...a, country: e.target.value }))}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Cart Items Review */}
          <div>
            <h2 className="font-display text-xl mb-4">Items ({cartCount})</h2>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 pb-3 border-b border-border/60">
                  <div className="w-16 aspect-[4/5] overflow-hidden shrink-0 bg-muted">
                    <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.qty}{item.size ? ` · Size: ${item.size}` : ""}</p>
                  </div>
                  <p className="text-sm font-semibold whitespace-nowrap">{inr(item.product.price * item.qty)}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-primary-foreground py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-gold hover:text-ink transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Processing…</> : <><CreditCard className="h-4 w-4" /> Pay {inr(total)}</>}
          </button>

          <Link to="/cart" className="flex items-center justify-center gap-1 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-gold transition">
            <ChevronLeft className="h-3.5 w-3.5" /> Back to Cart
          </Link>
        </form>

        {/* Order Summary Sidebar */}
        <aside className="bg-secondary/50 p-8 h-fit space-y-5 lg:sticky lg:top-32">
          <h2 className="font-display text-2xl">Order Summary</h2>
          <div className="gold-divider" />
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal ({cartCount} items)</span>
              <span>{inr(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span>{shipping === 0 ? "Free" : inr(shipping)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Tax</span>
              <span>{inr(tax)}</span>
            </div>
          </div>
          <div className="gold-divider" />
          <div className="flex justify-between items-baseline">
            <span className="text-sm uppercase tracking-widest">Total</span>
            <span className="font-display text-2xl">{inr(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
