import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

const CART_STORAGE_KEY = 'stylehub_cart'

const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCartFromStorage)
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
  }, [cartItems])

  const getProductId = (product) => product._id || product.id

  const addToCart = (product, quantity = 1, selectedSize = '', selectedColor = '') => {
    const pid = getProductId(product)
    setCartItems(prevItems => {
      const existingItem = prevItems.find(
        item => getProductId(item) === pid && 
               item.selectedSize === selectedSize && 
               item.selectedColor === selectedColor
      )

      if (existingItem) {
        return prevItems.map(item =>
          getProductId(item) === pid && 
          item.selectedSize === selectedSize && 
          item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [...prevItems, {
        ...product,
        id: pid,
        quantity,
        selectedSize: selectedSize || '',
        selectedColor: selectedColor || '',
      }]
    })
    setIsCartOpen(true)
  }

  const removeFromCart = (productId, selectedSize = '', selectedColor = '') => {
    setCartItems(prevItems => prevItems.filter(
      item => !(getProductId(item) === productId && 
               item.selectedSize === selectedSize && 
               item.selectedColor === selectedColor)
    ))
  }

  const updateQuantity = (productId, quantity, selectedSize = '', selectedColor = '') => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize, selectedColor)
      return
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        getProductId(item) === productId && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
          ? { ...item, quantity }
          : item
      )
    )
  }

  const clearCart = () => setCartItems([])

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 
    0
  )

  const cartCount = cartItems.reduce(
    (count, item) => count + item.quantity, 
    0
  )

  return (
    <CartContext.Provider value={{
      cartItems,
      cartCount,
      cartTotal,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
