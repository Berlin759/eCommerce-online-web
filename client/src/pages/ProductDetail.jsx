import { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { Star, Heart, Share2, Truck, RotateCcw, Shield, CheckCircle, ShoppingBag } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { fetchProductById, fetchProducts, toggleProductLike } from '../api/productService'
import { getPages } from '../api/pageService'
import StaticFAQ from '../components/StaticFAQ'

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL']

const colorOptions = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#ffffff' },
  { name: 'Red', hex: '#ef4444' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Navy', hex: '#1e3a5f' },
  { name: 'Gray', hex: '#6b7280' },
  { name: 'Pink', hex: '#ec4899' },
]

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [likeLoading, setLikeLoading] = useState(false)
  const [relatedFaqs, setRelatedFaqs] = useState([])
  const [activeTab, setActiveTab] = useState('description')

  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()
  const { requireAuth, isLoggedIn } = useAuth()

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true)
        const data = await fetchProductById(id)
        if (data?.success) {
          setProduct(data.product)
          setIsLiked(data.product.isLiked || false)
          setLikeCount(data.product.likeCount || 0)
        }
      } catch (err) {
        console.error('Error loading product:', err)
      } finally {
        setLoading(false)
      }
    }
    loadProduct()
  }, [id])

  useEffect(() => {
    if (!product?.category) return
    getPages().then((data) => {
      if (data?.success) {
        const allPages = data.pages || []
        const faqPages = allPages.filter((p) => p.type === 'faq' && p.isActive)
        const faqs = faqPages.flatMap((page) =>
          (page.faqs || []).map((faq) => ({
            ...faq,
            category: page.title,
            _key: `${page._id}_${faq._id || faq.order || Math.random()}`,
          }))
        )
        setRelatedFaqs(faqs.slice(0, 5))
      }
    }).catch(() => {})
  }, [product?.category])

  useEffect(() => {
    if (!product) return
    fetchProducts({ category: product.category, _perPage: 5 }).then((data) => {
      if (data?.success) {
        setRelatedProducts(
          (data.products || []).filter((p) => p._id !== product._id).slice(0, 4)
        )
      }
    }).catch(() => {})
  }, [product])

  const inWishlist = product ? isInWishlist(product._id) : false

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleAddToCart = () => {
    if (!product) return
    requireAuth(() => {
      addToCart({ ...product, price: productPrice }, quantity, selectedSize, selectedColor)
      setAddedToCart(true)
      setTimeout(() => setAddedToCart(false), 2000)
    })
  }

  const handleLike = useCallback(() => {
    if (!product) return
    requireAuth(async () => {
      if (likeLoading) return
      setLikeLoading(true)
      try {
        const res = await toggleProductLike(product._id)
        if (res?.success) {
          setIsLiked(res.data.isLiked)
          setLikeCount(res.data.likeCount)
        }
      } catch (err) {
        console.error('Like error:', err)
      } finally {
        setLikeLoading(false)
      }
      toggleWishlist(product)
    })
  }, [product, likeLoading, requireAuth, toggleWishlist])

  const handleShare = async () => {
    if (!product) return
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href
        })
      } catch (err) {
        console.log('Share cancelled')
      }
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-8 p-8 animate-pulse">
              <div className="aspect-[3/4] bg-gray-200 rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-6 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="bg-gray-50 min-h-screen py-8">
        <div className="container mx-auto px-4 text-center py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <p className="text-gray-600">The product you're looking for doesn't exist or has been removed.</p>
        </div>
      </div>
    )
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.image || '']
  const productRating = product.averageRating || product.rating || 0
  const productReviews = product.totalRatings || product.reviews || 0
  const productPrice = product.price
  const productMrp = product.mrp || product.originalPrice || 0
  const discountPercent = productMrp > productPrice ? Math.round(((productMrp - productPrice) / productMrp) * 100) : 0

  const productColors = product.colors || colorOptions
  const productSizes = product.sizes || sizes

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 p-4 md:p-8">
            {/* Images */}
            <div>
              <div className="relative mb-4">
                <img
                  src={images[selectedImage] || images[0]}
                  alt={product.name}
                  className="w-full aspect-[3/4] object-cover rounded-xl"
                />
                {discountPercent > 0 && (
                  <span className="absolute top-4 left-4 px-3 py-1.5 bg-red-500 text-white text-sm font-bold rounded-full">
                    -{discountPercent}%
                  </span>
                )}
                {product.badge && !discountPercent && (
                  <span className={`absolute top-4 left-4 px-3 py-1.5 text-sm font-semibold rounded-full ${
                    product.badge === 'NEW' ? 'bg-brand-600 text-white' :
                    'bg-dark text-white'
                  }`}>
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`aspect-[3/4] rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-brand-600' : 'border-gray-200 hover:border-brand-300'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < productRating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-sm text-gray-500">({productReviews} reviews)</span>
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <p className="text-gray-600 mb-4">{product.description}</p>

              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-3xl font-bold text-gray-900">{formatPrice(productPrice)}</span>
                {productMrp > productPrice && (
                  <span className="text-lg text-gray-400 line-through">{formatPrice(productMrp)}</span>
                )}
                {discountPercent > 0 && (
                  <span className="text-sm text-green-600 font-medium">{discountPercent}% off</span>
                )}
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-gray-700">Size</label>
                  <button className="text-xs text-brand-600 hover:text-brand-700">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {productSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] px-4 py-2.5 rounded-lg border-2 text-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'border-dark bg-dark text-white'
                          : 'border-gray-300 hover:border-dark text-gray-700'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Color</label>
                <div className="flex flex-wrap gap-3">
                  {productColors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 text-sm transition-all ${
                        selectedColor === color.name
                          ? 'border-dark bg-dark text-white'
                          : 'border-gray-300 hover:border-dark'
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full border border-gray-300" style={{ backgroundColor: color.hex }} />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2.5 hover:bg-gray-100 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-2.5 font-medium min-w-[40px] text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2.5 hover:bg-gray-100 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  className={`flex-1 py-3.5 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                    addedToCart
                      ? 'bg-green-500 text-white'
                      : 'bg-dark text-white hover:bg-brand-700'
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      Add to Cart
                    </>
                  )}
                </button>
                <button
                  onClick={handleLike}
                  disabled={likeLoading}
                  className={`relative p-3.5 border-2 rounded-lg transition-colors ${
                    isLiked
                      ? 'border-red-500 bg-red-50 text-red-500'
                      : 'border-gray-300 hover:border-red-500 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  {likeCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-brand-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {likeCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={handleShare}
                  className="p-3.5 border-2 border-gray-300 rounded-lg hover:border-brand-500 hover:text-brand-600 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Features */}
              <div className="space-y-3 border-t pt-6 mt-auto">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="w-5 h-5 text-brand-600" />
                  <span>Free Delivery on orders ₹999+</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <RotateCcw className="w-5 h-5 text-accent-600" />
                  <span>15 Days Easy Returns</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-5 h-5 text-green-600" />
                  <span>100% Authentic Products</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: Description / Reviews */}
        <div className="mt-10 bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="border-b">
            <div className="flex">
              {['description', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 text-sm font-medium transition-colors relative ${
                    activeTab === tab
                      ? 'text-brand-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab === 'description' ? 'Product Details' : 'Reviews'}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-600" />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="p-6 md:p-8">
            {activeTab === 'description' ? (
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
                {product.details && (
                  <ul className="mt-4 space-y-2">
                    {product.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600 mt-2 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl text-center">
                    <p className="text-xs text-gray-500">Fabric</p>
                    <p className="font-medium text-sm mt-1">{product.fabric || 'Cotton'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl text-center">
                    <p className="text-xs text-gray-500">Fit</p>
                    <p className="font-medium text-sm mt-1">{product.fit || 'Regular'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl text-center">
                    <p className="text-xs text-gray-500">Neck</p>
                    <p className="font-medium text-sm mt-1">{product.neck || 'Round'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl text-center">
                    <p className="text-xs text-gray-500">Care</p>
                    <p className="font-medium text-sm mt-1">Machine Wash</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No reviews yet. Be the first to review this product!</p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h2 className="section-title mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>

        {relatedFaqs.length > 0 && (
          <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-sm">
            <StaticFAQ
              faqs={relatedFaqs}
              title="Related FAQs"
              description="Find answers to common questions about this product"
              showSearch={false}
            />
          </div>
        )}
      </div>
    </div>
  )
}
