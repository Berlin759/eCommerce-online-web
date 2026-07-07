const BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:9000";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Request failed");
  return data;
}

function toProduct(p: any) {
  return {
    id: p._id,
    name: p.name,
    price: p.price || p.mrp,
    compareAt: p.mrp > p.price ? p.mrp : undefined,
    image: p.images?.[0] || p.image || "",
    images: p.images || [],
    category: p.category,
    categorySlug: (p.category || "").toLowerCase().replace(/\s+/g, "-"),
    gender: deriveGender(p.category, p.tags),
    fabric: p.tags?.find((t: string) => t && typeof t === "string" && ["silk", "cotton", "georgette", "rayon", "linen", "polyester", "wool", "chiffon", "velvet", "lace"].includes(t.toLowerCase())) || "Premium Fabric",
    colors: p.tags?.filter((t: string) => t?.startsWith("#")) || ["#D4AF37", "#000000"],
    sizes: p.tags?.filter((t: string) => ["XS", "S", "M", "L", "XL", "XXL", "Free Size", "One Size"].includes(t)) || ["S", "M", "L", "XL"],
    rating: p.averageRating || 4.5,
    reviews: p.totalRatings || 0,
    badge: p.badge || undefined,
    description: p.description || "",
    stock: p.stock ?? 0,
    tags: p.tags || [],
    _type: p._type || "",
    discountedPercentage: p.discountedPercentage || 0,
    isAvailable: p.isAvailable !== false,
    freeShipping: p.freeShipping || false,
    weight: p.weight || 0,
    goldKarat: p.goldKarat || "",
    likeCount: p.likeCount || 0,
    isLiked: p.isLiked || false,
  };
}

function deriveGender(category: string, tags: string[]): string {
  const cat = (category || "").toLowerCase();
  if (["men", "men's ethnic", "menswear", "sherwani", "kurta"].some(k => cat.includes(k))) return "men";
  if (["kids", "children"].some(k => cat.includes(k))) return "kids";
  if (tags?.includes("men") || tags?.includes("male")) return "men";
  if (tags?.includes("kids") || tags?.includes("children")) return "kids";
  return "women";
}

export type Product = ReturnType<typeof toProduct>;

export const api = {
  // Products
  async listProducts(params?: Record<string, string>) {
    const qs = params ? "?" + new URLSearchParams(params).toString() : "";
    const data: any = await request(`/api/product/list${qs}`);
    return { products: (data.products || []).map(toProduct), total: data.totalItems || data.total || 0, totalItems: data.totalItems || data.total || 0, currentPage: data.currentPage, totalPages: data.totalPages };
  },

  async getProduct(id: string) {
    const data: any = await request(`/api/product/single/${id}`);
    return toProduct(data.product);
  },

  async getProductsByType(type: string) {
    const data: any = await request(`/api/products/${type}`);
    return (data.products || []).map(toProduct);
  },

  async toggleLike(productId: string) {
    return request(`/api/product/like`, { method: "POST", body: JSON.stringify({ productId }) });
  },

  // Categories
  async listCategories() {
    const data: any = await request(`/api/category`);
    return (data.categories || []).map((c: any) => ({
      _id: c._id,
      name: c.name,
      slug: c.slug,
      image: c.image || "",
      description: c.description || "",
      isActive: c.isActive,
    }));
  },

  // Banners
  async listBanners() {
    const data: any = await request(`/api/banner`);
    return (data.banners || []).map((b: any) => ({
      _id: b._id,
      title: b.title || "",
      subtitle: b.subtitle || "",
      description: b.description || "",
      discount: b.discount || "",
      from: b.from || "",
      sale: b.sale || "",
      image: b.image || "",
      isActive: b.isActive,
    }));
  },

  // Settings
  async getSettings() {
    const data: any = await request(`/api/setting/single-details`);
    return data.setting || data.settings || null;
  },

  // Videos
  async getVideoBlocks() {
    const data: any = await request(`/api/video/blocks`);
    return data.blocks || [];
  },

  // Auth
  async login(email: string, password: string) {
    const data: any = await request(`/api/user/login`, { method: "POST", body: JSON.stringify({ email, password }) });
    if (data.token) localStorage.setItem("token", data.token);
    return { token: data.token, user: data.user || data.data };
  },

  async register(name: string, email: string, password: string) {
    const data: any = await request(`/api/user/register`, { method: "POST", body: JSON.stringify({ name, email, password }) });
    if (data.token) localStorage.setItem("token", data.token);
    return { token: data.token, user: data.user || data.data };
  },

  async getProfile() {
    const data: any = await request(`/api/user/profile`);
    return data.user || data.data;
  },

  async updateProfile(data: any) {
    return request(`/api/user/profile`, { method: "PUT", body: JSON.stringify(data) });
  },

  // Cart
  async getCart() {
    const data: any = await request(`/api/user/cart`);
    return data.cart || data.data || [];
  },

  async addToCart(productId: string, quantity: number = 1) {
    return request(`/api/user/cart/add`, { method: "POST", body: JSON.stringify({ productId, quantity }) });
  },

  async updateCart(productId: string, quantity: number) {
    return request(`/api/user/cart/update`, { method: "PUT", body: JSON.stringify({ productId, quantity }) });
  },

  async clearCart() {
    return request(`/api/user/cart/clear`, { method: "DELETE" });
  },

  // Orders
  async createOrder(data: any) {
    return request(`/api/order/create`, { method: "POST", body: JSON.stringify(data) });
  },

  async getMyOrders() {
    const data: any = await request(`/api/order/my-orders`);
    return data.orders || data.data || [];
  },

  async getOrder(orderId: string) {
    const data: any = await request(`/api/order/user/${orderId}`);
    return data.order || data.data;
  },

  async cancelOrder(orderId: string) {
    return request(`/api/order/cancel-order`, { method: "POST", body: JSON.stringify({ orderId }) });
  },

  // Payment
  async createPaymentOrder(data: any) {
    const res: any = await request(`/api/payment/razorpay/create-order`, { method: "POST", body: JSON.stringify(data) });
    return res.order || res.data;
  },

  async verifyPayment(data: any) {
    return request(`/api/payment/razorpay/verify-payment`, { method: "POST", body: JSON.stringify(data) });
  },

  // Addresses
  async getAddresses() {
    const data: any = await request(`/api/user/addresses`);
    return data.addresses || data.data || [];
  },

  async addAddress(address: any) {
    return request(`/api/user/addresses`, { method: "POST", body: JSON.stringify(address) });
  },

  async updateAddress(addressId: string, address: any) {
    return request(`/api/user/addresses/${addressId}`, { method: "PUT", body: JSON.stringify(address) });
  },

  async deleteAddress(addressId: string) {
    return request(`/api/user/addresses/${addressId}`, { method: "DELETE" });
  },

  async setDefaultAddress(addressId: string) {
    return request(`/api/user/addresses/${addressId}/default`, { method: "PUT" });
  },
};
