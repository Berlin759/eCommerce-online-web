import { Link, useNavigate } from 'react-router-dom'
import { Star, Heart, Eye, ShoppingBag } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function ProductCard({ product }) {
  const navigate = useNavigate()

  const productId = product._id || product.id
  const productImage = product.image || (product.images && product.images[0]) || ''
  const productRating = product.averageRating || product.rating || 0
  const productReviews = product.totalRatings || product.reviews || 0
  const productPrice = product.price
  const productMrp = product.mrp || product.originalPrice || 0

  const { isInWishlist, toggleWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { requireAuth } = useAuth()
  const inWishlist = isInWishlist(productId)

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    requireAuth(() => {
      addToCart({ ...product, price: productPrice })
    })
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    requireAuth(() => {
      toggleWishlist(product)
    })
  }

  const discountPercent = productMrp > productPrice
    ? Math.round(((productMrp - productPrice) / productMrp) * 100)
    : 0

  return (
    <div className="group bg-white rounded-xl overflow-hidden card-hover border border-gray-100">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
        <Link to={`/product/${productId}`}>
          <img
            src={productImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-full bg-red-500 text-white">
            -{discountPercent}%
          </span>
        )}

        {product.badge && !discountPercent && (
          <span className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold rounded-full ${product.badge === 'NEW' ? 'bg-brand-600 text-white' :
            product.badge === 'TRENDING' ? 'bg-accent-600 text-white' :
              'bg-dark text-white'
            }`}>
            {product.badge}
          </span>
        )}

        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 z-10 ${inWishlist
            ? 'bg-red-500 text-white shadow-md'
            : 'bg-white/90 hover:bg-red-500 hover:text-white shadow-sm'
            }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link
            to={`/product/${productId}`}
            className="p-2.5 bg-white rounded-full hover:bg-brand-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-300 shadow-lg"
          >
            <Eye className="w-5 h-5" />
          </Link>
        </div>

        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 py-3 bg-dark text-white text-sm font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-brand-700 flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4" />
          Add to Cart
        </button>
      </div>

      <div className="p-4">
        <Link to={`/product/${productId}`}>
          <h3 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2 min-h-[40px] hover:text-brand-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-gray-500 mb-2 line-clamp-1">{product.description}</p>

        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${i < productRating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">({productReviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-gray-900">{formatPrice(productPrice)}</span>
            {productMrp > productPrice && (
              <span className="text-xs text-gray-400 line-through">{formatPrice(productMrp)}</span>
            )}
          </div>
        </div>

        {product.sizes && (
          <div className="flex flex-wrap gap-1 mt-3">
            {product.sizes.slice(0, 5).map((size) => (
              <span key={size} className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-600">{size}</span>
            ))}
            {product.sizes.length > 5 && (
              <span className="text-xs px-2 py-0.5 bg-gray-100 rounded text-gray-500">+{product.sizes.length - 5}</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
