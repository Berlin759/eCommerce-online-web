import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Loader } from 'lucide-react'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import TrustBadges from '../components/TrustBadges'
import { fetchProductsByType, fetchProducts } from '../api/productService'
import { fetchSiteSettings } from '../api/settingService'
import { fetchCategories } from '../api/categoryService'
import { fetchBanners } from '../api/bannerService'
import { getPages } from '../api/pageService'
import { siteName } from '../data/siteConfig'

const fallbackBlogPosts = [
  {
    id: 'fb1',
    title: '6 Essential Fashion Tips for Every Season',
    date: 'Mar 15, 2026',
    excerpt: 'Discover how to transition your wardrobe seamlessly between seasons with these essential style tips...',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop',
    slug: null
  },
  {
    id: 'fb2',
    title: 'How to Build a Timeless Capsule Wardrobe',
    date: 'Feb 28, 2026',
    excerpt: 'Learn the art of curating a versatile wardrobe with pieces that never go out of style...',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
    slug: null
  },
  {
    id: 'fb3',
    title: 'Sustainable Fashion: A Beginner\'s Guide',
    date: 'Feb 10, 2026',
    excerpt: 'Make conscious choices with our guide to eco-friendly fashion brands and sustainable materials...',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop',
    slug: null
  }
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' }
  })
}

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
}

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function RevealSection({ children, className = '' }) {
  const ref = useReveal()
  return (
    <section ref={ref} className={`reveal ${className}`}>
      {children}
    </section>
  )
}

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [banners, setBanners] = useState([])
  const [categories, setCategories] = useState([])
  const [bestSellers, setBestSellers] = useState([])
  const [trendingProducts, setTrendingProducts] = useState([])
  const [newArrivals, setNewArrivals] = useState([])
  const [newArrivalsPage, setNewArrivalsPage] = useState(1)
  const [loadingNewArrivals, setLoadingNewArrivals] = useState(false)
  const [hasMoreNewArrivals, setHasMoreNewArrivals] = useState(true)
  const [blogPosts, setBlogPosts] = useState([])
  const [blogLoading, setBlogLoading] = useState(true)
  const [siteSettings, setSiteSettings] = useState(null)
  const [loadingBestSellers, setLoadingBestSellers] = useState(true)
  const loadMoreRef = useRef(null)

  useEffect(() => {
    if (banners.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % banners.length)
      }, 5000)
      return () => clearInterval(timer)
    }
  }, [banners.length])

  const loadNewArrivals = useCallback(async (page = 1) => {
    if (loadingNewArrivals || !hasMoreNewArrivals) return
    setLoadingNewArrivals(true)
    try {
      const data = await fetchProducts({ _page: page, _perPage: 4, sort: '-createdAt' })
      if (data?.success) {
        const products = data.products || data.data || []
        if (products.length === 0) {
          setHasMoreNewArrivals(false)
        } else {
          setNewArrivals((prev) => page === 1 ? products : [...prev, ...products])
          setNewArrivalsPage(page)
        }
      } else {
        setHasMoreNewArrivals(false)
      }
    } catch (err) {
      console.error('Error loading new arrivals:', err)
      setHasMoreNewArrivals(false)
    } finally {
      setLoadingNewArrivals(false)
    }
  }, [loadingNewArrivals, hasMoreNewArrivals])

  useEffect(() => {
    loadNewArrivals(1)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMoreNewArrivals && !loadingNewArrivals) {
          loadNewArrivals(newArrivalsPage + 1)
        }
      },
      { threshold: 0.1 }
    )
    if (loadMoreRef.current) observer.observe(loadMoreRef.current)
    return () => observer.disconnect()
  }, [hasMoreNewArrivals, loadingNewArrivals, newArrivalsPage, loadNewArrivals])

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const data = await fetchBanners()
        if (data?.success) setBanners(data.banners?.filter(b => b.isActive !== false) || [])
      } catch (err) {
        console.error('Error loading banners:', err)
      }
    }
    const loadCategories = async () => {
      try {
        const data = await fetchCategories()
        if (data?.success) setCategories(data.categories?.filter(c => c.isActive !== false) || [])
      } catch (err) {
        console.error('Error loading categories:', err)
      }
    }
    const loadBestSellers = async () => {
      try {
        const data = await fetchProductsByType('best_sellers', { _perPage: 8 })
        if (data?.success) setBestSellers(data.products || [])
      } catch (err) {
        console.error('Error loading best sellers:', err)
      } finally {
        setLoadingBestSellers(false)
      }
    }
    const loadTrending = async () => {
      try {
        const data = await fetchProductsByType('trending', { _perPage: 4 })
        if (data?.success) setTrendingProducts(data.products || [])
      } catch (err) {
        console.error('Error loading trending:', err)
      }
    }
    const loadBlog = async () => {
      try {
        const data = await getPages()
        if (data?.success) {
          const pages = data.pages?.filter(p => p.type !== 'faq') || []
          setBlogPosts(pages.slice(0, 3))
        }
      } catch (err) {
        console.error('Error loading blog posts:', err)
      } finally {
        setBlogLoading(false)
      }
    }
    const loadSiteSettings = async () => {
      try {
        const data = await fetchSiteSettings()
        if (data?.success) setSiteSettings(data.setting)
      } catch (err) {
        console.error('Error loading site settings:', err)
      }
    }
    loadBanners()
    loadCategories()
    loadBestSellers()
    loadTrending()
    loadBlog()
    loadSiteSettings()
  }, [])

  const slides = banners.length > 0
    ? banners.map(b => ({
        title: b.title || '',
        subtitle: b.subtitle || '',
        description: b.description || '',
        image: b.image || '',
        link: b.link || '/shop',
        btnText: b.sale || 'Shop Now'
      }))
    : []

  const dealBanners = banners.length > 0
    ? banners.slice(0, 3).map(b => ({
        title: b.sale || b.title || 'Special Offer',
        subtitle: b.subtitle || 'Limited Time',
        bg: index => ['from-accent-600 to-accent-700', 'from-brand-600 to-brand-800', 'from-dark to-gray-800'][index % 3],
        link: b.link || '/shop',
      }))
    : [
        { title: 'Flat 50% Off', subtitle: 'On First Order', bg: () => 'from-accent-600 to-accent-700', link: '/shop' },
        { title: 'Buy 2 Get 1 Free', subtitle: 'On T-Shirts', bg: () => 'from-brand-600 to-brand-800', link: '/shop' },
        { title: 'Min 40% Off', subtitle: 'Footwear Sale', bg: () => 'from-dark to-gray-800', link: '/shop' },
      ]

  const spotlight = siteSettings?.spotlight?.length > 0
    ? siteSettings.spotlight.slice(0, 4)
    : trendingProducts.length > 0
      ? trendingProducts.map(p => ({
          title: p.name,
          image: p.images?.[0] || p.image || '',
          link: `/product/${p._id}`
        }))
      : []

  const displayBlogPosts = blogPosts.length > 0 ? blogPosts : fallbackBlogPosts

  const stripHtml = (html) => {
    if (!html) return ''
    const div = document.createElement('div')
    div.innerHTML = html
    return div.textContent || div.innerText || ''
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gray-100 overflow-hidden">
        <div className="relative h-[70vh] min-h-[500px] max-h-[700px]">
          {(slides.length > 0 ? slides : [
            { title: "Summer Collection '26", subtitle: "New Arrivals", description: "Refresh your wardrobe with the hottest summer trends.", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=600&fit=crop", link: "/shop", btnText: "Shop Now" },
            { title: "Men's Streetwear", subtitle: "Casual Edit", description: "Elevate your everyday look from classic to tailored.", image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=800&h=600&fit=crop", link: "/shop", btnText: "Shop Men" },
            { title: "Kids Collection", subtitle: "Playful & Trendy", description: "Adorable styles for your little ones.", image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&h=600&fit=crop", link: "/shop", btnText: "Shop Kids" },
          ]).map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent z-10" />
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 z-20 flex items-center">
                <div className="container mx-auto px-4">
                  <motion.div
                    className="max-w-lg"
                    initial={{ opacity: 0, x: -40 }}
                    animate={index === currentSlide ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  >
                    {slide.subtitle && (
                      <span className="inline-block px-4 py-1.5 bg-accent-600 text-white text-xs font-bold rounded-full mb-4 uppercase tracking-wider">
                        {slide.subtitle}
                      </span>
                    )}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                      {slide.title}
                    </h1>
                    {slide.description && (
                      <p className="text-lg text-gray-200 mb-8">{slide.description}</p>
                    )}
                    <Link
                      to={slide.link}
                      className="inline-flex items-center gap-2 bg-white text-dark px-8 py-3.5 rounded-lg font-semibold hover:bg-brand-50 transition-colors"
                    >
                      {slide.btnText} <ArrowRight className="w-5 h-5" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
          {(slides.length > 0 ? slides : [1, 2, 3]).length > 1 && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
              {(slides.length > 0 ? slides : [1, 2, 3]).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50'}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <TrustBadges />

      {/* Categories */}
      {categories.length > 0 && (
        <RevealSection className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div className="text-center mb-10" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="section-title">Shop by Category</h2>
              <p className="text-gray-600 mt-2">Find your perfect style</p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat, i) => (
                <motion.div
                  key={cat._id || cat.slug}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <Link
                    to={`/shop?category=${cat.slug || cat.name?.toLowerCase()}`}
                    className="group relative overflow-hidden rounded-xl aspect-[3/4] block"
                  >
                    <img
                      src={cat.image || `https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=400&fit=crop`}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                      <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </RevealSection>
      )}

      {/* Best Deals */}
      <RevealSection className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-10" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="section-title">Best Deals</h2>
            <p className="text-gray-600 mt-2">Limited time offers you can't miss</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {dealBanners.map((deal, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Link
                  to={deal.link}
                  className={`relative bg-gradient-to-r ${typeof deal.bg === 'function' ? deal.bg(index) : `from-brand-600 to-brand-800`} text-white rounded-2xl p-8 overflow-hidden group block`}
                >
                  <div className="relative z-10">
                    <p className="text-sm text-white/80 mb-2 uppercase tracking-wider">{deal.subtitle}</p>
                    <h3 className="text-3xl font-bold mb-4">{deal.title}</h3>
                    <span className="inline-flex items-center gap-1 text-sm font-medium bg-white/20 px-4 py-2 rounded-lg group-hover:bg-white/30 transition-colors">
                      Shop Now <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full" />
                  <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Best Sellers */}
      <RevealSection className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div className="flex flex-col md:flex-row justify-between items-center mb-10" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div>
              <h2 className="section-title">Best Sellers</h2>
              <p className="text-gray-600 mt-2">Most loved styles this season</p>
            </div>
            <Link
              to="/shop"
              className="mt-4 md:mt-0 text-brand-600 hover:text-brand-700 font-medium flex items-center gap-2"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {loadingBestSellers
              ? [...Array(4)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100 animate-pulse">
                    <div className="aspect-[3/4] bg-gray-200" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-3 bg-gray-200 rounded w-1/2" />
                      <div className="h-4 bg-gray-200 rounded w-1/4" />
                    </div>
                  </div>
                ))
              : bestSellers.length > 0
                ? bestSellers.map((product, i) => (
                    <motion.div
                      key={product._id}
                      custom={i}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                    >
                      <ProductCard product={product} />
                    </motion.div>
                  ))
                : <p className="col-span-full text-center text-gray-500 py-8">No products available</p>
            }
          </div>
        </div>
      </RevealSection>

      {/* Collection Banner */}
      {siteSettings?.collectionBanner?.isActive && (
        <RevealSection>
          <motion.div
            className="bg-gradient-to-r from-brand-600 to-brand-800 text-white py-16"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  {siteSettings.collectionBanner.subtitle && (
                    <span className="inline-block px-4 py-1.5 bg-white/20 rounded-full text-sm font-medium mb-6">
                      {siteSettings.collectionBanner.subtitle}
                    </span>
                  )}
                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                    {siteSettings.collectionBanner.title || 'New Collection'}
                  </h2>
                  {siteSettings.collectionBanner.description && (
                    <p className="text-lg text-white/80 mb-8">{siteSettings.collectionBanner.description}</p>
                  )}
                  <Link
                    to={siteSettings.collectionBanner.link || '/shop'}
                    className="bg-white text-brand-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
                  >
                    {siteSettings.collectionBanner.sale || 'Shop Now'} <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                  <img
                    src={siteSettings.collectionBanner.image || "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500&h=500&fit=crop"}
                    alt={siteSettings.collectionBanner.title || 'Collection'}
                    className="rounded-2xl shadow-2xl"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </RevealSection>
      )}

      {/* New Arrivals — loads more on scroll */}
      <RevealSection className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-10" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="section-title">New Arrivals</h2>
            <p className="text-gray-600 mt-2">Fresh drops added weekly</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {newArrivals.map((product, i) => (
              <motion.div
                key={product._id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
          {hasMoreNewArrivals && (
            <div ref={loadMoreRef} className="flex justify-center py-8">
              {loadingNewArrivals && <Loader className="w-8 h-8 text-brand-600 animate-spin" />}
            </div>
          )}
        </div>
      </RevealSection>

      {/* Trend Spotlight */}
      {spotlight.length > 0 && (
        <RevealSection className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div className="text-center mb-10" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h2 className="section-title">Trending Now</h2>
              <p className="text-gray-600 mt-2">What everyone's talking about</p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {spotlight.map((item, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <Link to={item.link || '/shop'} className="group relative overflow-hidden rounded-xl aspect-[3/4] block">
                    <img
                      src={item.image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=400&fit=crop'}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-white text-lg font-semibold mb-1">{item.title}</h3>
                      <span className="text-white/80 text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </RevealSection>
      )}

      {/* Newsletter */}
      <RevealSection className="py-16 bg-dark">
        <div className="container mx-auto px-4">
          <motion.div className="max-w-2xl mx-auto text-center text-white" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Stay in Style</h2>
            <p className="text-gray-400 mb-8">
              Subscribe to get special offers, free giveaways, and exclusive deals.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3.5 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button
                type="submit"
                className="bg-accent-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-accent-700 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </RevealSection>

      {/* Blog — always visible with fallback content */}
      <RevealSection className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-10" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 className="section-title">From Our Blog</h2>
            <p className="text-gray-600 mt-2">Style tips, trends, and more</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {blogLoading
              ? [...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-56 bg-gray-200 rounded-xl mb-4" />
                    <div className="h-4 bg-gray-200 rounded w-24 mb-3" />
                    <div className="h-5 bg-gray-200 rounded w-3/4 mb-3" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                  </div>
                ))
              : displayBlogPosts.map((post, i) => (
                  <motion.article
                    key={post._id || post.id || post.slug || i}
                    custom={i}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="overflow-hidden rounded-xl mb-4">
                      <img
                        src={post.image || `https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=300&fit=crop`}
                        alt={post.title}
                        className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <span className="text-sm text-gray-500">
                      {post.createdAt
                        ? new Date(post.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
                        : post.date || ''}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-3 group-hover:text-brand-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {post.metaDescription || post.excerpt || stripHtml(post.content).slice(0, 120)}
                    </p>
                    <Link
                      to={post.slug ? `/page/${post.slug}` : '/blog'}
                      className="text-brand-600 font-medium flex items-center gap-2 hover:gap-3 transition-all text-sm"
                    >
                      Read More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.article>
                ))}
          </div>
        </div>
      </RevealSection>
    </div>
  )
}
