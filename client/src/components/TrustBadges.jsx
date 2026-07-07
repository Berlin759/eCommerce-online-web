import { Truck, RotateCcw, Shield, CreditCard, Headphones } from 'lucide-react'

const badges = [
  { icon: <Truck className="w-6 h-6" />, title: "Free Shipping", desc: "On orders ₹999+" },
  { icon: <RotateCcw className="w-6 h-6" />, title: "Easy Returns", desc: "15-day return policy" },
  { icon: <Shield className="w-6 h-6" />, title: "Secure Checkout", desc: "100% secure payments" },
  { icon: <CreditCard className="w-6 h-6" />, title: "Pay Later", desc: "0% EMI available" },
  { icon: <Headphones className="w-6 h-6" />, title: "24/7 Support", desc: "Dedicated support" },
]

export default function TrustBadges() {
  return (
    <section className="bg-gray-50 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-white hover:shadow-soft transition-all duration-300"
            >
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-3">
                {badge.icon}
              </div>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">{badge.title}</h4>
              <p className="text-xs text-gray-500">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
