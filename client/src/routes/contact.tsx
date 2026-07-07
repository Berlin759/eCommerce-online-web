import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — TrendVastra" }] }),
  component: Contact,
});

function Contact() {
  return (
    <div className="container-luxe py-16 md:py-24">
      <div className="text-center mb-14">
        <p className="eyebrow">We're Listening</p>
        <h1 className="font-display text-4xl md:text-6xl mt-2">Contact The Atelier</h1>
        <div className="gold-divider w-24 mx-auto mt-6" />
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
        <div className="space-y-8">
          {[
            [Phone, "Call Us", "+91 98765 43210", "Mon–Sat · 10am–8pm IST"],
            [Mail, "Write", "care@trendvastra.com", "Response within 24 hrs"],
            [MapPin, "Visit", "The Atelier, DLF Emporio", "New Delhi, India"],
          ].map(([Icon, t, l1, l2]: any) => (
            <div key={t} className="flex gap-4">
              <div className="shrink-0 grid h-12 w-12 place-items-center border border-gold text-gold">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="eyebrow text-foreground">{t}</p>
                <p className="mt-1 font-medium">{l1}</p>
                <p className="text-sm text-muted-foreground">{l2}</p>
              </div>
            </div>
          ))}
        </div>

        <form className="space-y-5 bg-card p-8 md:p-10 border border-border">
          <div className="grid md:grid-cols-2 gap-5">
            <input placeholder="First name" className="border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none" />
            <input placeholder="Last name" className="border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none" />
          </div>
          <input type="email" placeholder="Email address" className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none" />
          <input placeholder="Subject" className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none" />
          <textarea placeholder="Your message" rows={6} className="w-full border border-border bg-transparent px-4 py-3 text-sm focus:border-gold focus:outline-none resize-none" />
          <button type="button" className="w-full bg-ink text-primary-foreground py-4 text-xs tracking-[0.28em] uppercase font-semibold hover:bg-gold hover:text-ink transition">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
