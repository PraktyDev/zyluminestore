"use client"
import { useState } from "react"
import { 
  SlidersHorizontal, 
  ChevronDown, 
  X,
  Zap,
  Sparkles
} from "lucide-react"
const CATEGORIES = ["T-Shirts", "Jackets", "Pants", "Dresses", "Sweaters", "Accessories"]
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"]
const COLORS = [
  { name: "Black", hex: "#000000" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Navy", hex: "#1e3a5f" },
  { name: "Grey", hex: "#6b7280" },
  { name: "Beige", hex: "#d4c4a8" },
  { name: "Red", hex: "#dc2626" },
]
interface ProductFiltersProps {
  onFilterChange?: (filters: any) => void
}
export function ProductFilters({ onFilterChange }: ProductFiltersProps) {
  const [priceRange, setPriceRange] = useState([0, 150000])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    size: true,
    color: true
  })
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(price)
  }
  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }
  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    )
  }
  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size) 
        : [...prev, size]
    )
  }
  const toggleColor = (color: string) => {
    setSelectedColors(prev => 
      prev.includes(color) 
        ? prev.filter(c => c !== color) 
        : [...prev, color]
    )
  }
  const clearAllFilters = () => {
    setSelectedCategories([])
    setSelectedSizes([])
    setSelectedColors([])
    setPriceRange([0, 150000])
  }
  const activeFiltersCount = 
    selectedCategories.length + 
    selectedSizes.length + 
    selectedColors.length +
    (priceRange[0] > 0 || priceRange[1] < 150000 ? 1 : 0)
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[#efdfab] flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-[#cca666]" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="h-5 w-5 rounded-full bg-[#cca666] text-[#0C0f25] text-xs font-bold flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </h3>
        {activeFiltersCount > 0 && (
          <button 
            onClick={clearAllFilters}
            className="text-sm text-[#cca666] hover:text-[#efdfab] transition-colors flex items-center gap-1"
          >
            <X className="h-3 w-3" />
            Clear
          </button>
        )}
      </div>
      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#2a2f4d] to-transparent" />
      {/* Category Filter */}
      <div className="space-y-3">
        <button 
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between text-sm font-medium text-[#efdfab]"
        >
          Category
          <ChevronDown className={`h-4 w-4 text-[#efdfab]/50 transition-transform duration-300 ${
            expandedSections.category ? 'rotate-180' : ''
          }`} />
        </button>
        
        <div className={`space-y-1 overflow-hidden transition-all duration-300 ${
          expandedSections.category ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => toggleCategory(category)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-all duration-300 ${
                selectedCategories.includes(category) 
                  ? 'bg-[#cca666]/20 text-[#cca666] border border-[#cca666]/30' 
                  : 'text-[#efdfab]/60 hover:bg-[#141833] hover:text-[#efdfab]'
              }`}
            >
              <span className={`h-4 w-4 rounded border-2 flex items-center justify-center transition-all ${
                selectedCategories.includes(category)
                  ? 'bg-[#cca666] border-[#cca666]'
                  : 'border-[#2a2f4d]'
              }`}>
                {selectedCategories.includes(category) && (
                  <svg className="h-3 w-3 text-[#0C0f25]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
              {category}
            </button>
          ))}
        </div>
      </div>
      {/* Divider */}
      <div className="h-px bg-[#2a2f4d]" />
      {/* Price Filter */}
      <div className="space-y-3">
        <button 
          onClick={() => toggleSection('price')}
          className="w-full flex items-center justify-between text-sm font-medium text-[#efdfab]"
        >
          Price Range
          <ChevronDown className={`h-4 w-4 text-[#efdfab]/50 transition-transform duration-300 ${
            expandedSections.price ? 'rotate-180' : ''
          }`} />
        </button>
        
        <div className={`space-y-4 overflow-hidden transition-all duration-300 ${
          expandedSections.price ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          {/* Range Slider */}
          <div className="pt-2">
            <input
              type="range"
              min="0"
              max="150000"
              step="5000"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #cca666 0%, #cca666 ${(priceRange[1] / 150000) * 100}%, #2a2f4d ${(priceRange[1] / 150000) * 100}%, #2a2f4d 100%)`
              }}
            />
          </div>
          
          {/* Price Labels */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 px-3 py-2 rounded-lg bg-[#141833] border border-[#2a2f4d] text-center">
              <span className="text-xs text-[#efdfab]/50">Min</span>
              <p className="text-sm font-medium text-[#efdfab]">{formatPrice(priceRange[0])}</p>
            </div>
            <span className="text-[#efdfab]/30">—</span>
            <div className="flex-1 px-3 py-2 rounded-lg bg-[#141833] border border-[#2a2f4d] text-center">
              <span className="text-xs text-[#efdfab]/50">Max</span>
              <p className="text-sm font-medium text-[#efdfab]">{formatPrice(priceRange[1])}</p>
            </div>
          </div>
        </div>
      </div>
      {/* Divider */}
      <div className="h-px bg-[#2a2f4d]" />
      {/* Size Filter */}
      <div className="space-y-3">
        <button 
          onClick={() => toggleSection('size')}
          className="w-full flex items-center justify-between text-sm font-medium text-[#efdfab]"
        >
          Size
          <ChevronDown className={`h-4 w-4 text-[#efdfab]/50 transition-transform duration-300 ${
            expandedSections.size ? 'rotate-180' : ''
          }`} />
        </button>
        
        <div className={`overflow-hidden transition-all duration-300 ${
          expandedSections.size ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="grid grid-cols-3 gap-2">
            {SIZES.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className={`h-10 rounded-xl text-sm font-medium transition-all duration-300 ${
                  selectedSizes.includes(size) 
                    ? 'bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] shadow-lg shadow-[#cca666]/20' 
                    : 'bg-[#141833] text-[#efdfab]/60 border border-[#2a2f4d] hover:border-[#cca666]/30 hover:text-[#efdfab]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Divider */}
      <div className="h-px bg-[#2a2f4d]" />
      {/* Color Filter */}
      <div className="space-y-3">
        <button 
          onClick={() => toggleSection('color')}
          className="w-full flex items-center justify-between text-sm font-medium text-[#efdfab]"
        >
          Color
          <ChevronDown className={`h-4 w-4 text-[#efdfab]/50 transition-transform duration-300 ${
            expandedSections.color ? 'rotate-180' : ''
          }`} />
        </button>
        
        <div className={`overflow-hidden transition-all duration-300 ${
          expandedSections.color ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="flex flex-wrap gap-3">
            {COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => toggleColor(color.name)}
                className={`group relative h-9 w-9 rounded-full transition-all duration-300 ${
                  selectedColors.includes(color.name) 
                    ? 'ring-2 ring-[#cca666] ring-offset-2 ring-offset-[#1a1f3d] scale-110' 
                    : 'hover:scale-110'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              >
                {color.hex === "#FFFFFF" && (
                  <span className="absolute inset-0 rounded-full border border-[#2a2f4d]" />
                )}
                {selectedColors.includes(color.name) && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <svg 
                      className={`h-4 w-4 ${color.hex === "#FFFFFF" || color.hex === "#d4c4a8" ? 'text-[#0C0f25]' : 'text-white'}`} 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* AI Recommendation Card */}
      <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-[#cca666]/10 to-[#efdfab]/5 border border-[#cca666]/20 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-[#cca666]/10 rounded-full blur-2xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#cca666] to-[#efdfab] flex items-center justify-center shadow-lg shadow-[#cca666]/30">
              <Sparkles className="h-5 w-5 text-[#0C0f25]" />
            </div>
            <div>
              <span className="text-sm font-semibold text-[#efdfab]">AI Stylist</span>
              <p className="text-xs text-[#efdfab]/50">Powered by Zylumine</p>
            </div>
          </div>
          <p className="text-xs text-[#efdfab]/60 mb-4 leading-relaxed">
            Get personalized recommendations based on your unique style preferences.
          </p>
          <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-[#cca666]/30 flex items-center justify-center gap-2">
            <Zap className="h-4 w-4" />
            Try AI Styling
          </button>
        </div>
      </div>
    </div>
  )
}
