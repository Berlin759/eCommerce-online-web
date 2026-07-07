import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Menu, X, Search, ShoppingBag, User, Heart, LogOut, ChevronDown } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useAuth } from '../context/AuthContext'
import { logo } from '../assets/images'
import { siteName, clothingCategories } from '../data/siteConfig'

const navCategories = [
  {
    name: 'Men',
    slug: 'men',
    subcategories: ['T-Shirts', 'Shirts', 'Jeans', 'Pants', 'Suits & Blazers', 'Jackets', 'Activewear', 'Innerwear'],
  },
  {
    name: 'Women',
    slug: 'women',
    subcategories: ['Dresses', 'Tops', 'Jeans', 'Skirts', 'Shrugs', 'Kurtas', 'Sarees', 'Activewear'],
  },
  {
    name: 'Kids',
    slug: 'kids',
    subcategories: ['Boys Clothing', 'Girls Clothing', 'Infants', 'School Wear', 'Party Wear'],
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    subcategories: ['Bags', 'Watches', 'Belts', 'Sunglasses', 'Jewelry', 'Wallets', 'Caps & Hats'],
  },
  {
    name: 'Footwear',
    slug: 'footwear',
    subcategories: ['Sneakers', 'Sandals', 'Formal Shoes', 'Boots', 'Slippers', 'Sports Shoes'],
  },
]

const NavLink = ({ to, children, onClick }) => {
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`transition-colors duration-300 font-medium text-sm ${isActive
        ? 'text-brand-600'
        : 'text-gray-700 hover:text-brand-600'
        }`}
    >
      {children}
    </Link>
  )
}

const CategoryDropdown = ({ category, onClose }) => {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-full w-[80vw] max-w-4xl bg-white shadow-strong border-t-2 border-brand-600 z-50 rounded-b-xl">
      <div className="px-8 py-6">
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <h3 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wider">
              Shop by Category
            </h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
              {category.subcategories.map((sub) => (
                <Link
                  key={sub}
                  to={`/shop?category=${category.slug}&sub=${sub.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={onClose}
                  className="text-gray-600 hover:text-brand-600 transition-colors text-sm py-1"
                >
                  {sub}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <img
              src={clothingCategories.find(c => c.slug === category.slug)?.image || "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=300&h=400&fit=crop"}
              alt={category.name}
              className="rounded-xl w-full h-48 object-cover"
            />
            <Link
              to={`/shop?category=${category.slug}`}
              onClick={onClose}
              className="mt-3 inline-block text-brand-600 hover:text-brand-700 font-medium text-sm"
            >
              View All {category.name} Wear →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const { cartCount } = useCart()
  const { wishlistCount, setIsWishlistOpen } = useWishlist()
  const { user, isLoggedIn, logout, setIsAuthModalOpen } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    setIsUserMenuOpen(false)
    toast.success('Logged out successfully')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setIsSearchOpen(false)
      setSearchQuery('')
    }
  }

  const handleDropdownClose = () => {
    setActiveDropdown(null)
  }

  const handleNavClick = () => {
    setIsMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="bg-dark text-white text-center py-2 text-xs sm:text-sm">
        <div className="container mx-auto px-4 flex items-center justify-center gap-4 sm:gap-6 flex-wrap">
          <span className="flex items-center gap-1">🚚 FREE SHIPPING ON ORDERS ₹999+</span>
          <span className="hidden xs:inline text-gray-400">|</span>
          <span className="hidden sm:inline">15 DAYS EASY RETURNS</span>
          <span className="hidden lg:inline text-gray-400">|</span>
          <span className="hidden lg:inline">FLAT 50% OFF ON FIRST ORDER</span>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3 sm:py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-dark rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg sm:text-xl">S</span>
            </div>
            <div>
              <h1 className="font-bold text-lg sm:text-xl md:text-2xl text-dark">
                STYLE<span className="text-accent-600">HUB</span>
              </h1>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {navCategories.map((category) => (
              <div
                key={category.name}
                className="relative"
                onMouseEnter={() => setActiveDropdown(category.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={`px-3 py-2 flex items-center gap-1 transition-colors duration-300 font-medium text-sm whitespace-nowrap uppercase tracking-wide ${activeDropdown === category.name
                    ? 'text-brand-600'
                    : 'text-gray-700 hover:text-brand-600'
                    }`}
                >
                  {category.name}
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${activeDropdown === category.name ? 'rotate-180' : ''}`} />
                </button>
                {activeDropdown === category.name && (
                  <CategoryDropdown category={category} onClose={handleDropdownClose} />
                )}
              </div>
            ))}
            <NavLink to="/shop">ALL</NavLink>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
            </button>

            <div className="relative">
              <button
                onClick={() => isLoggedIn() ? setIsUserMenuOpen(!isUserMenuOpen) : setIsAuthModalOpen(true)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block"
              >
                {user?.avatar ? (
                  <img src={user.avatar} alt="" className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover" />
                ) : (
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                )}
              </button>

              {isUserMenuOpen && isLoggedIn() && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-medium border py-2 z-50">
                  <div className="px-4 py-2 border-b">
                    <p className="font-medium text-gray-900">Hello, {user?.name}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>
                  <Link
                    to="/account"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    My Account
                  </Link>
                  <Link
                    to="/my-orders"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsUserMenuOpen(false)}
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative hidden sm:block"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] sm:text-xs w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={() => navigate('/cart')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-600 text-white text-[10px] sm:text-xs w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {isSearchOpen && (
          <form onSubmit={handleSearch} className="pb-4">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for clothes, accessories, shoes..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                autoFocus
              />
              <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2">
                <Search className="w-5 h-5 text-gray-400 hover:text-brand-600" />
              </button>
            </div>
          </form>
        )}
      </div>

      {isMenuOpen && (
        <nav className="xl:hidden bg-white border-t max-h-[80vh] overflow-y-auto">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navCategories.map((category) => (
              <div key={category.name} className="border-b border-gray-100 pb-4">
                <Link
                  to={`/shop?category=${category.slug}`}
                  onClick={handleNavClick}
                  className="font-semibold text-gray-900 text-sm mb-2 block uppercase tracking-wide"
                >
                  {category.name}
                </Link>
                <div className="pl-4 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {category.subcategories.map((sub) => (
                      <Link
                        key={sub}
                        to={`/shop?category=${category.slug}&sub=${sub.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={handleNavClick}
                        className="text-xs text-gray-600 hover:text-brand-600"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-4 pt-2">
              <NavLink to="/about" onClick={handleNavClick}>About</NavLink>
              <NavLink to="/contact" onClick={handleNavClick}>Contact</NavLink>
              <NavLink to="/faq" onClick={handleNavClick}>FAQ</NavLink>
            </div>

            {isLoggedIn() && (
              <div className="pt-4 border-t space-y-2">
                <div className="flex items-center gap-3 mb-3">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                      <User className="w-5 h-5 text-brand-600" />
                    </div>
                  )}
                  <div>
                    <p className="font-medium text-gray-900">{user?.name}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>
                </div>
                <Link to="/account" onClick={handleNavClick} className="block text-sm text-brand-600 font-medium">
                  My Account
                </Link>
                <button onClick={handleLogout} className="text-red-600 font-medium text-sm">
                  Logout
                </button>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
