import { useState, useEffect } from 'react'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Shield, Lock, Truck, Tag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { calculateShipping } from '../api/shippingService'

export default function Cart() {
  const navigate = useNavigate()
  const {
    cartItems,
    cartTotal,
    cartCount,
    updateQuantity,
    removeFromCart
  } = useCart()
  const [shippingData, setShippingData] = useState({ shipping: 0, freeShipping: true, method: "Free Shipping" })
  const [shippingLoading, setShippingLoading] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponDiscount, setCouponDiscount] = useState(0)

  useEffect(() => {
    if (cartItems.length === 0) {
      setShippingData({ shipping: 0, freeShipping: true, method: "Free Shipping" })
      return
    }
    setShippingLoading(true)
    calculateShipping(cartItems)
      .then(data => {
        if (data?.success) {
          setShippingData({ shipping: data.shipping || 0, freeShipping: data.freeShipping, method: data.method || "Standard Shipping" })
        }
      })
      .finally(() => setShippingLoading(false))
  }, [cartItems])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price)
  }

  const getProductImage = (item) => item.image || (item.images && item.images[0]) || ''
  const totalWithShipping = cartTotal + shippingData.shipping - couponDiscount

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'STYLE50') {
      setCouponApplied(true)
      setCouponDiscount(Math.min(cartTotal * 0.5, 500))
    } else if (couponCode.toUpperCase() === 'WELCOME') {
      setCouponApplied(true)
      setCouponDiscount(200)
    } else {
      alert('Invalid coupon code')
    }
  }

  const handleCheckout = () => {
    navigate('/checkout')
  }

  const FREE_SHIPPING_THRESHOLD = 999
  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - cartTotal

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/shop" className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="text-gray-500">{cartCount > 0 ? `${cartCount} item${cartCount > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}</p>
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <ShoppingBag className="w-20 h-20 mx-auto text-gray-300 mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Cart is Empty</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Looks like you haven't added any items yet. Browse our collection to find your style.
            </p>
            <Link to="/shop" className="btn-primary inline-flex items-center gap-2 px-8 py-3">
              <ShoppingBag className="w-5 h-5" />
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Free shipping bar */}
            {remainingForFreeShipping > 0 && (
              <div className="bg-brand-50 border border-brand-200 rounded-xl p-4 mb-6 flex items-center gap-3">
                <Truck className="w-5 h-5 text-brand-600 flex-shrink-0" />
                <p className="text-sm text-brand-800">
                  Add items worth <span className="font-bold">{formatPrice(remainingForFreeShipping)}</span> more for <span className="font-bold">FREE Shipping</span>!
                </p>
              </div>
            )}

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                    className="bg-white rounded-xl p-4 shadow-sm flex gap-4"
                  >
                    <img
                      src={getProductImage(item)}
                      alt={item.name}
                      className="w-24 h-28 object-cover rounded-lg flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-medium text-gray-900 line-clamp-1">{item.name}</h3>
                          <p className="text-xs text-gray-500 mt-1">
                            {item.selectedColor && <span className="mr-3">Color: {item.selectedColor}</span>}
                            {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                          </p>
                        </div>
                        <p className="font-semibold text-brand-600 text-base whitespace-nowrap">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2 border border-gray-200 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                            className="p-2 hover:bg-gray-100 rounded-l-lg"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-medium text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                            className="p-2 hover:bg-gray-100 rounded-r-lg"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="text-sm text-gray-500">
                            Subtotal: <span className="font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                          </p>
                          <button
                            onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24 space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>Items ({cartCount})</span>
                        <span>{formatPrice(cartTotal)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600">
                        <span className="flex items-center gap-1.5">
                          <Truck className="w-4 h-4" />
                          Shipping
                        </span>
                        {shippingLoading ? (
                          <span className="text-gray-400">Calculating...</span>
                        ) : shippingData.freeShipping ? (
                          <span className="text-green-600 font-medium">Free</span>
                        ) : (
                          <span className="text-gray-900">{formatPrice(shippingData.shipping)}</span>
                        )}
                      </div>
                      {couponApplied && (
                        <div className="flex justify-between text-sm text-green-600">
                          <span>Discount (COUPON)</span>
                          <span>-{formatPrice(couponDiscount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-base font-bold text-gray-900 border-t pt-3">
                        <span>Total</span>
                        <span>{formatPrice(totalWithShipping)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Coupon */}
                  <div className="border-t pt-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter coupon"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-brand-500"
                        disabled={couponApplied}
                      />
                      <button
                        onClick={handleApplyCoupon}
                        disabled={couponApplied || !couponCode}
                        className="px-4 py-2 bg-dark text-white text-sm rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {couponApplied ? 'Applied' : 'Apply'}
                      </button>
                    </div>
                    {!couponApplied && (
                      <p className="text-xs text-gray-400 mt-2">Try: STYLE50, WELCOME</p>
                    )}
                  </div>

                  <button
                    onClick={handleCheckout}
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                  >
                    <Lock className="w-5 h-5" />
                    Proceed to Checkout
                  </button>
                  <Link
                    to="/shop"
                    className="w-full btn-secondary text-center block py-3"
                  >
                    Continue Shopping
                  </Link>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-green-500 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">Secure Checkout</p>
                        <p className="text-xs text-gray-500">Your payment information is encrypted and secure.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
