import { createFileRoute } from "@tanstack/react-router";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "Our Story — TrendVastra" }, { name: "description", content: "The story behind TrendVastra — modern Indian couture crafted by master artisans." }] }),
  component: About,
});

function About() {
  return (
    <div>
      <section className="container-luxe py-20 md:py-28 text-center max-w-3xl mx-auto">
        <p className="eyebrow">Our Story</p>
        <h1 className="font-display text-5xl md:text-7xl mt-4 leading-tight">
          A house of <em className="text-gold not-italic">modern heritage</em>.
        </h1>
        <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
          Founded in the ateliers of Varanasi and Jaipur, TrendVastra brings together generations of textile mastery with the language of contemporary design.
        </p>
      </section>

      <section className="container-luxe grid md:grid-cols-2 gap-8 md:gap-16 items-center pb-20 md:pb-28">
        <img src={hero1} alt="Craft" className="aspect-[4/5] object-cover" />
        <div className="space-y-6">
          <p className="eyebrow">The Craft</p>
          <h2 className="font-display text-3xl md:text-5xl">Hand-finished. Heirloom-worthy.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Every piece is created in small batches by artisans whose families have practiced their craft for centuries — zardozi, chikankari, banarasi weaving, and mirror work.
          </p>
        </div>
      </section>

      <section className="container-luxe grid md:grid-cols-2 gap-8 md:gap-16 items-center pb-20 md:pb-28">
        <div className="space-y-6 md:order-2">
          <p className="eyebrow">The Vision</p>
          <h2 className="font-display text-3xl md:text-5xl">For the modern muse.</h2>
          <p className="text-muted-foreground leading-relaxed">
            We design for the woman and man who honour tradition without being confined by it — pieces that move seamlessly from ceremonies to city streets.
          </p>
        </div>
        <img src={hero2} alt="Vision" className="aspect-[4/5] object-cover md:order-1" />
      </section>

      <section className="bg-ink text-primary-foreground py-20 md:py-28">
        <div className="container-luxe grid md:grid-cols-4 gap-8 text-center">
          {[["120+","Artisan partners"],["48","Cities served"],["10k+","Happy patrons"],["4.9★","Customer rating"]].map(([n,l]) => (
            <div key={l}>
              <div className="font-display text-5xl md:text-6xl text-gold">{n}</div>
              <p className="mt-3 text-xs tracking-[0.28em] uppercase text-primary-foreground/60">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
