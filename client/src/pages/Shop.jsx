import { useState, useEffect } from 'react'
import { Filter, Grid, List, ChevronDown, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { fetchProducts } from '../api/productService'
import { getPages } from '../api/pageService'
import StaticFAQ from '../components/StaticFAQ'

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL']
const colors = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#ffffff' },
  { name: 'Red', hex: '#ef4444' },
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Green', hex: '#22c55e' },
  { name: 'Yellow', hex: '#eab308' },
  { name: 'Pink', hex: '#ec4899' },
  { name: 'Purple', hex: '#a855f7' },
  { name: 'Orange', hex: '#f97316' },
  { name: 'Gray', hex: '#6b7280' },
]

const categories = [
  { name: 'All', slug: 'all' },
  { name: 'Men', slug: 'men' },
  { name: 'Women', slug: 'women' },
  { name: 'Kids', slug: 'kids' },
  { name: 'Footwear', slug: 'footwear' },
  { name: 'Accessories', slug: 'accessories' },
]

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'discount', label: 'Biggest Discount' },
]

export default function Shop() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSize, setSelectedSize] = useState('all')
  const [selectedColor, setSelectedColor] = useState('all')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)
  const [shopFaqs, setShopFaqs] = useState([])

  const priceRanges = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under ₹499', value: '0-499' },
    { label: '₹500 - ₹999', value: '500-999' },
    { label: '₹1,000 - ₹1,999', value: '1000-1999' },
    { label: '₹2,000 - ₹4,999', value: '2000-4999' },
    { label: '₹5,000+', value: '5000+' },
  ]

  useEffect(() => {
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
        setShopFaqs(faqs)
      }
    }).catch(() => {})
  }, [])

  useEffect(() => {
    let cancelled = false
    const loadProducts = async () => {
      try {
        setLoading(true)
        const params = { _page: currentPage, _perPage: 12 }
        if (selectedCategory !== 'all') params.category = selectedCategory
        if (selectedSize !== 'all') params.size = selectedSize
        if (selectedColor !== 'all') params.color = selectedColor
        if (selectedPriceRange !== 'all') {
          const [min, max] = selectedPriceRange.split('-')
          params.minPrice = min
          if (max) params.maxPrice = max
        }
        if (sortBy === 'price-low') params._sort = 'price'
        else if (sortBy === 'price-high') params._sort = '-price'
        else if (sortBy === 'discount') params._sort = '-discountedPercentage'
        else if (sortBy === 'rating') params._sort = '-averageRating'

        const data = await fetchProducts(params)
        if (cancelled) return
        if (data?.success) {
          setProducts(data.products || [])
          setTotalPages(data.totalPages || 1)
          setTotalItems(data.totalItems || 0)
        }
      } catch (err) {
        if (cancelled) return
        console.error('Error loading products:', err)
        setProducts([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    loadProducts()
    return () => { cancelled = true }
  }, [selectedCategory, selectedSize, selectedColor, selectedPriceRange, sortBy, currentPage])

  const clearFilters = () => {
    setSelectedCategory('all')
    setSelectedSize('all')
    setSelectedColor('all')
    setSelectedPriceRange('all')
    setCurrentPage(1)
  }

  const hasActiveFilters = selectedCategory !== 'all' || selectedSize !== 'all' ||
    selectedColor !== 'all' || selectedPriceRange !== 'all'

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-dark text-white py-14">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-3">Shop Collection</h1>
          <p className="text-gray-400 text-lg">Discover the latest trends in fashion</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-64 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-accent-600 hover:text-accent-700 font-medium flex items-center gap-1"
                  >
                    <X className="w-3 h-3" /> Clear All
                  </button>
                )}
              </div>

              {/* Category */}
              <div className="mb-6">
                <h4 className="font-medium text-sm mb-3 text-gray-900 uppercase tracking-wide">Category</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat.slug} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        checked={selectedCategory === cat.slug}
                        onChange={() => { setSelectedCategory(cat.slug); setCurrentPage(1) }}
                        className="accent-brand-600"
                      />
                      <span className="text-gray-600 text-sm">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div className="mb-6">
                <h4 className="font-medium text-sm mb-3 text-gray-900 uppercase tracking-wide">Size</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => { setSelectedSize('all'); setCurrentPage(1) }}
                    className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${selectedSize === 'all' ? 'bg-dark text-white border-dark' : 'border-gray-300 hover:border-dark'}`}
                  >
                    All
                  </button>
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => { setSelectedSize(size); setCurrentPage(1) }}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${selectedSize === size ? 'bg-dark text-white border-dark' : 'border-gray-300 hover:border-dark'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="mb-6">
                <h4 className="font-medium text-sm mb-3 text-gray-900 uppercase tracking-wide">Color</h4>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => { setSelectedColor('all'); setCurrentPage(1) }}
                    className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${selectedColor === 'all' ? 'bg-dark text-white border-dark' : 'border-gray-300 hover:border-dark'}`}
                  >
                    All
                  </button>
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => { setSelectedColor(color.name.toLowerCase()); setCurrentPage(1) }}
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${selectedColor === color.name.toLowerCase() ? 'bg-dark text-white border-dark' : 'border-gray-300 hover:border-dark'}`}
                      title={color.name}
                    >
                      <span className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: color.hex }} />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <h4 className="font-medium text-sm mb-3 text-gray-900 uppercase tracking-wide">Price Range</h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label key={range.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        checked={selectedPriceRange === range.value}
                        onChange={() => { setSelectedPriceRange(range.value); setCurrentPage(1) }}
                        className="accent-brand-600"
                      />
                      <span className="text-gray-600 text-sm">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-xl p-4 shadow-sm mb-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                  >
                    <Filter className="w-4 h-4" /> Filters
                    {hasActiveFilters && (
                      <span className="w-2 h-2 bg-accent-600 rounded-full" />
                    )}
                  </button>
                  <p className="text-gray-600 text-sm">
                    Showing <span className="font-medium">{totalItems}</span> products
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600 text-sm">Sort:</span>
                    <div className="relative">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm focus:outline-none focus:border-brand-500 cursor-pointer"
                      >
                        {sortOptions.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-2 border-l pl-4">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-brand-100 text-brand-600' : 'hover:bg-gray-100'}`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-brand-100 text-brand-600' : 'hover:bg-gray-100'}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {loading ? (
              <div className={`grid gap-4 md:gap-6 ${viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100 animate-pulse">
                    <div className="aspect-[3/4] bg-gray-200"></div>
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="bg-white rounded-xl p-16 text-center">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 text-brand-600 hover:text-brand-700 font-medium"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className={`grid gap-4 md:gap-6 ${viewMode === 'grid' ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-10 flex justify-center">
                <div className="flex gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg border text-sm transition-colors ${
                        currentPage === page
                          ? 'bg-dark text-white border-dark'
                          : 'border-gray-300 hover:bg-brand-50 hover:border-brand-500'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {shopFaqs.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 mt-8 mb-12">
          <StaticFAQ
            faqs={shopFaqs}
            title="Shopping FAQs"
            description="Common questions about our products and shopping experience"
            grouped
          />
        </div>
      )}
    </div>
  )
}
