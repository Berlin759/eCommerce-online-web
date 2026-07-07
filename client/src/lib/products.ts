import saree from "@/assets/cat-saree.jpg";
import lehenga from "@/assets/cat-lehenga.jpg";
import kurti from "@/assets/cat-kurti.jpg";
import men from "@/assets/cat-men.jpg";
import kids from "@/assets/cat-kids.jpg";
import accessories from "@/assets/cat-accessories.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  compareAt?: number;
  image: string;
  category: string;
  categorySlug: string;
  gender: "women" | "men" | "kids" | "unisex";
  fabric: string;
  colors: string[];
  sizes: string[];
  rating: number;
  reviews: number;
  badge?: "New" | "Bestseller" | "Trending" | "Sale";
  description: string;
};

const D =
  "Crafted from the finest fabrics, this piece is designed for the modern connoisseur. Hand-finished details, precision tailoring, and a silhouette engineered to move with you.";

export const products: Product[] = [
  { id: "tv-001", name: "Kanchipuram Silk Saree — Emerald & Gold", price: 12499, compareAt: 15999, image: saree, category: "Sarees", categorySlug: "sarees", gender: "women", fabric: "Pure Silk", colors: ["#0f5132", "#D4AF37"], sizes: ["Free Size"], rating: 4.9, reviews: 214, badge: "Bestseller", description: D },
  { id: "tv-002", name: "Bridal Lehenga — Crimson Zardozi", price: 24999, compareAt: 32999, image: lehenga, category: "Lehengas", categorySlug: "lehengas", gender: "women", fabric: "Raw Silk", colors: ["#8B0000", "#D4AF37"], sizes: ["XS","S","M","L","XL"], rating: 5.0, reviews: 128, badge: "Trending", description: D },
  { id: "tv-003", name: "Ivory Chikankari Kurti", price: 2999, compareAt: 3999, image: kurti, category: "Kurtis", categorySlug: "kurtis", gender: "women", fabric: "Cotton", colors: ["#F5EEDC","#D4AF37"], sizes: ["XS","S","M","L","XL","XXL"], rating: 4.7, reviews: 542, badge: "New", description: D },
  { id: "tv-004", name: "Onyx Sherwani with Gold Embroidery", price: 18999, image: men, category: "Ethnic Wear", categorySlug: "ethnic-wear", gender: "men", fabric: "Silk Blend", colors: ["#000000","#D4AF37"], sizes: ["S","M","L","XL","XXL"], rating: 4.8, reviews: 96, badge: "Bestseller", description: D },
  { id: "tv-005", name: "Regal Kids Anarkali Set", price: 3499, compareAt: 4499, image: kids, category: "Kids", categorySlug: "kids", gender: "kids", fabric: "Cotton Silk", colors: ["#D64545","#D4AF37"], sizes: ["2-3Y","4-5Y","6-7Y","8-9Y"], rating: 4.6, reviews: 74, badge: "New", description: D },
  { id: "tv-006", name: "Kundan Statement Jewellery Set", price: 8999, compareAt: 11999, image: accessories, category: "Accessories", categorySlug: "accessories", gender: "women", fabric: "Gold Plated", colors: ["#D4AF37"], sizes: ["One Size"], rating: 4.9, reviews: 311, badge: "Sale", description: D },
  { id: "tv-007", name: "Banarasi Silk Saree — Midnight Bloom", price: 9999, image: saree, category: "Sarees", categorySlug: "sarees", gender: "women", fabric: "Banarasi Silk", colors: ["#0b1030","#D4AF37"], sizes: ["Free Size"], rating: 4.8, reviews: 187, badge: "Trending", description: D },
  { id: "tv-008", name: "Champagne Reception Lehenga", price: 21999, compareAt: 26999, image: lehenga, category: "Lehengas", categorySlug: "lehengas", gender: "women", fabric: "Georgette", colors: ["#D4AF37","#F5EEDC"], sizes: ["XS","S","M","L","XL"], rating: 4.9, reviews: 63, description: D },
  { id: "tv-009", name: "Classic Black Kurta — Men", price: 3499, image: men, category: "Ethnic Wear", categorySlug: "ethnic-wear", gender: "men", fabric: "Cotton Silk", colors: ["#000000"], sizes: ["S","M","L","XL","XXL"], rating: 4.7, reviews: 220, description: D },
  { id: "tv-010", name: "Pastel A-Line Kurti", price: 2299, image: kurti, category: "Kurtis", categorySlug: "kurtis", gender: "women", fabric: "Rayon", colors: ["#F5EEDC","#c9b6a5"], sizes: ["XS","S","M","L","XL"], rating: 4.5, reviews: 402, description: D },
  { id: "tv-011", name: "Temple Jewellery Necklace", price: 6499, image: accessories, category: "Accessories", categorySlug: "accessories", gender: "women", fabric: "Gold Plated", colors: ["#D4AF37","#0f5132"], sizes: ["One Size"], rating: 4.8, reviews: 158, badge: "Bestseller", description: D },
  { id: "tv-012", name: "Festive Boys Kurta Pyjama", price: 2499, image: kids, category: "Kids", categorySlug: "kids", gender: "kids", fabric: "Cotton", colors: ["#F5EEDC","#D4AF37"], sizes: ["2-3Y","4-5Y","6-7Y","8-9Y","10-11Y"], rating: 4.6, reviews: 51, description: D },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getByCategory = (slug: string) =>
  products.filter((p) => p.categorySlug === slug);
export const getByGender = (g: Product["gender"]) =>
  products.filter((p) => p.gender === g);
export const getByBadge = (b: NonNullable<Product["badge"]>) =>
  products.filter((p) => p.badge === b);

export const categories = [
  { slug: "sarees", label: "Sarees", image: saree },
  { slug: "lehengas", label: "Lehengas", image: lehenga },
  { slug: "kurtis", label: "Kurtis", image: kurti },
  { slug: "ethnic-wear", label: "Men's Ethnic", image: men },
  { slug: "kids", label: "Kids", image: kids },
  { slug: "accessories", label: "Accessories", image: accessories },
];

export const inr = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
