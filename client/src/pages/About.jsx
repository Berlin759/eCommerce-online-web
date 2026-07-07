import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Leaf, Award, Users, Heart, ShoppingBag } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Quality First',
      description: 'Every product is carefully selected for its quality, fit, and durability. We never compromise on what we offer.'
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: 'Sustainable Fashion',
      description: 'We are committed to sustainable practices, ethical sourcing, and reducing our environmental footprint.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Trend Forward',
      description: 'Our team of fashion experts scours the globe to bring you the latest trends before they hit the mainstream.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Customer Love',
      description: 'Your satisfaction drives everything we do. From easy returns to 24/7 support, we put you first.'
    }
  ]

  const stats = [
    { number: '50,000+', label: 'Happy Customers' },
    { number: '10,000+', label: 'Products Delivered' },
    { number: '500+', label: 'Brands' },
    { number: '99%', label: 'Satisfaction Rate' }
  ]

  return (
    <div className="bg-gray-50 min-h-screen">
      <section className="relative bg-dark text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <ShoppingBag className="w-14 h-14 mx-auto mb-6 text-brand-400" />
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4">About StyleHub</h1>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Where fashion meets passion. We curate the finest styles to help you express your unique personality through what you wear.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-brand-100 text-brand-700 rounded-full text-sm font-medium mb-6">
                Our Story
              </span>
              <h2 className="section-title mb-6">Redefining Fashion Since 2020</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                StyleHub was born from a simple idea: fashion should be accessible, exciting, and 
                sustainable. Founded in Mumbai, India's fashion capital, we set out to create a 
                shopping experience that brings the latest trends directly to your doorstep.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our journey began with a small collection of carefully curated pieces. Today, we 
                partner with hundreds of brands and designers to offer thousands of styles across 
                men's, women's, and kids' fashion, accessories, and footwear.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Every order we ship carries our commitment to quality, style, and sustainability. 
                We believe that great fashion shouldn't cost the earth — which is why we're constantly 
                innovating to make our business more sustainable.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=700&fit=crop"
                alt="Our Store"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-medium">
                <p className="text-4xl font-bold text-brand-600">5+</p>
                <p className="text-gray-600">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-bold text-brand-600 mb-2">{stat.number}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Values</h2>
            <p className="text-gray-600 mt-2">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-soft transition-shadow">
                <div className="w-16 h-16 mx-auto mb-4 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                  {value.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-dark text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">Our Promise to You</h2>
              <p className="text-lg text-gray-400 mb-6">
                We're not just selling clothes — we're building a community of fashion lovers who 
                care about quality, style, and the planet.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-600/20 flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4 text-brand-400" />
                  </div>
                  <span>Curated collections from top brands</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-600/20 flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4 text-brand-400" />
                  </div>
                  <span>Free shipping on orders over ₹999</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-600/20 flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4 text-brand-400" />
                  </div>
                  <span>15-day easy return policy</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-600/20 flex items-center justify-center">
                    <ShoppingBag className="w-4 h-4 text-brand-400" />
                  </div>
                  <span>24/7 customer support</span>
                </li>
              </ul>
              <Link to="/shop" className="inline-flex items-center gap-2 bg-white text-dark px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Start Shopping <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=300&fit=crop" alt="Fashion" className="rounded-xl" />
              <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=300&fit=crop" alt="Shopping" className="rounded-xl mt-8" />
              <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop" alt="Style" className="rounded-xl" />
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=300&fit=crop" alt="Fashion" className="rounded-xl mt-8" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="text-gray-600 mt-2">The passionate people behind StyleHub</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Priya Sharma', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop' },
              { name: 'Rahul Verma', role: 'Head of Design', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
              { name: 'Ananya Patel', role: 'Marketing Director', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop' },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <img src={member.image} alt={member.name} className="w-40 h-40 mx-auto rounded-full object-cover mb-4 shadow-soft" />
                <h3 className="text-lg font-semibold">{member.name}</h3>
                <p className="text-brand-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
