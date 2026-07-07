import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-primary-foreground">
      <div className="container-luxe py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-baseline gap-1">
            <span className="font-display text-3xl">Trend</span>
            <span className="font-display text-3xl text-gold">Vastra</span>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
            Modern Indian couture — where heritage craftsmanship meets contemporary silhouettes.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube, Mail].map((Icon, i) => (
              <a key={i} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/20 hover:border-gold hover:text-gold transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {[
          { title: "Shop", links: [["/category/sarees","Sarees"],["/category/lehengas","Lehengas"],["/category/kurtis","Kurtis"],["/category/ethnic-wear","Menswear"],["/category/kids","Kids"],["/category/accessories","Accessories"]] },
          { title: "Assistance", links: [["/contact","Contact"],["/faqs","FAQs"],["/shipping","Shipping"],["/returns","Returns"],["/size-guide","Size Guide"]] },
          { title: "House", links: [["/about","Our Story"],["/journal","Journal"],["/press","Press"],["/careers","Careers"],["/terms","Terms"],["/privacy","Privacy"]] },
        ].map((c) => (
          <div key={c.title}>
            <h4 className="eyebrow text-gold mb-4">{c.title}</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/70">
              {c.links.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-gold transition">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-luxe py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} TrendVastra Couture. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase">Handcrafted with <span className="text-gold">♦</span> in India</p>
        </div>
      </div>
    </footer>
  );
}
