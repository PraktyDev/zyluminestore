"use client"
import { useState } from "react"
import { Ruler, Sparkles, Check, Info } from "lucide-react"
interface VariantSelectorProps {
  sizes: string[]
  colors: string[]
  selectedSize?: string
  selectedColor?: string
  onSelectSize?: (size: string) => void
  onSelectColor?: (color: string) => void
}
const COLOR_MAP: Record<string, string> = {
  "Black": "#000000",
  "White": "#FFFFFF",
  "Navy": "#1e3a5f",
  "Grey": "#6b7280",
  "Beige": "#d4c4a8",
  "Red": "#dc2626",
  "Blue": "#3b82f6",
  "Gold": "#cca666",
  "Cream": "#f5f5dc",
  "Brown": "#8b4513",
  "Olive": "#808000",
  "Khaki": "#c3b091",
  "Green": "#22c55e",
  "Pink": "#ec4899",
  "Purple": "#a855f7",
}
export function VariantSelector({ 
  sizes, 
  colors, 
  selectedSize, 
  selectedColor, 
  onSelectSize, 
  onSelectColor 
}: VariantSelectorProps) {
  const [showSizeChart, setShowSizeChart] = useState(false)
  const [showAISizing, setShowAISizing] = useState(false)
  return (
    <div className="space-y-6">
      {/* Color Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-[#efdfab]">
            Color: <span className="text-[#cca666]">{selectedColor || 'Select'}</span>
          </label>
        </div>
        <div className="flex flex-wrap gap-3">
          {colors.map((color) => {
            const colorHex = COLOR_MAP[color] || color.toLowerCase()
            const isSelected = selectedColor === color
            const isLight = colorHex === "#FFFFFF" || colorHex === "#f5f5dc" || colorHex === "#d4c4a8"
            
            return (
              <button
                key={color}
                onClick={() => onSelectColor?.(color)}
                className={`group relative h-10 w-10 rounded-full transition-all duration-300 ${
                  isSelected 
                    ? 'ring-2 ring-[#cca666] ring-offset-2 ring-offset-[#0C0f25] scale-110' 
                    : 'hover:scale-110'
                }`}
                style={{ backgroundColor: colorHex }}
                title={color}
              >
                {isLight && (
                  <span className="absolute inset-0 rounded-full border border-[#2a2f4d]" />
                )}
                {isSelected && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <Check className={`h-5 w-5 ${isLight ? 'text-[#0C0f25]' : 'text-white'}`} />
                  </span>
                )}
                
                {/* Tooltip */}
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-[#1a1f3d] border border-[#2a2f4d] text-xs text-[#efdfab] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {color}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      
      {/* Size Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-[#efdfab]">
            Size: <span className="text-[#cca666]">{selectedSize || 'Select'}</span>
          </label>
          <div className="flex items-center gap-3">
            {/* AI Size Recommender */}
            <button 
              onClick={() => setShowAISizing(!showAISizing)}
              className="inline-flex items-center gap-1.5 text-xs text-[#cca666] hover:text-[#efdfab] transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI Size
            </button>
            {/* Size Chart */}
            <button 
              onClick={() => setShowSizeChart(!showSizeChart)}
              className="inline-flex items-center gap-1.5 text-xs text-[#efdfab]/60 hover:text-[#efdfab] transition-colors"
            >
              <Ruler className="h-3.5 w-3.5" />
              Size Guide
            </button>
          </div>
        </div>
        {/* Size Buttons */}
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => {
            const isSelected = selectedSize === size
            return (
              <button
                key={size}
                onClick={() => onSelectSize?.(size)}
                className={`relative h-12 min-w-[3rem] px-4 rounded-xl font-medium text-sm transition-all duration-300 ${
                  isSelected 
                    ? 'bg-gradient-to-r from-[#cca666] to-[#efdfab] text-[#0C0f25] shadow-lg shadow-[#cca666]/20' 
                    : 'bg-[#141833] text-[#efdfab]/70 border border-[#2a2f4d] hover:border-[#cca666]/50 hover:text-[#efdfab]'
                }`}
              >
                {size}
                {isSelected && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#0C0f25] flex items-center justify-center">
                    <Check className="h-2.5 w-2.5 text-[#cca666]" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
        {/* Low Stock Warning */}
        {selectedSize && (
          <div className="flex items-center gap-2 text-xs text-amber-400">
            <Info className="h-3.5 w-3.5" />
            Only 3 left in {selectedSize}
          </div>
        )}
      </div>
      {/* AI Sizing Panel */}
      {showAISizing && (
        <div className="p-4 rounded-xl bg-gradient-to-br from-[#cca666]/10 to-[#efdfab]/5 border border-[#cca666]/20 animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#cca666]/20 flex items-center justify-center flex-shrink-0">
              <Sparkles className="h-5 w-5 text-[#cca666]" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-[#efdfab] mb-1">AI Size Recommendation</h4>
              <p className="text-xs text-[#efdfab]/60 mb-3">
                Based on your measurements and purchase history, we recommend size <span className="text-[#cca666] font-semibold">M</span> for the best fit.
              </p>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    onSelectSize?.("M")
                    setShowAISizing(false)
                  }}
                  className="px-4 py-2 rounded-lg bg-[#cca666] text-[#0C0f25] text-xs font-semibold"
                >
                  Select M
                </button>
                <button 
                  onClick={() => setShowAISizing(false)}
                  className="px-4 py-2 rounded-lg border border-[#2a2f4d] text-[#efdfab]/70 text-xs"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Size Chart Panel */}
      {showSizeChart && (
        <div className="p-4 rounded-xl bg-[#141833] border border-[#2a2f4d] animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-[#efdfab] flex items-center gap-2">
              <Ruler className="h-4 w-4 text-[#cca666]" />
              Size Guide
            </h4>
            <button 
              onClick={() => setShowSizeChart(false)}
              className="text-xs text-[#efdfab]/50 hover:text-[#efdfab]"
            >
              Close
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#2a2f4d]">
                  <th className="text-left py-2 pr-4 text-[#efdfab]/50 font-medium">Size</th>
                  <th className="text-center py-2 px-4 text-[#efdfab]/50 font-medium">Chest</th>
                  <th className="text-center py-2 px-4 text-[#efdfab]/50 font-medium">Waist</th>
                  <th className="text-center py-2 pl-4 text-[#efdfab]/50 font-medium">Hips</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { size: "XS", chest: "32-34", waist: "26-28", hips: "32-34" },
                  { size: "S", chest: "35-37", waist: "29-31", hips: "35-37" },
                  { size: "M", chest: "38-40", waist: "32-34", hips: "38-40" },
                  { size: "L", chest: "41-43", waist: "35-37", hips: "41-43" },
                  { size: "XL", chest: "44-46", waist: "38-40", hips: "44-46" },
                  { size: "XXL", chest: "47-49", waist: "41-43", hips: "47-49" },
                ].map((row) => (
                  <tr key={row.size} className="border-b border-[#2a2f4d]/50 last:border-0">
                    <td className="py-2 pr-4 font-medium text-[#efdfab]">{row.size}</td>
                    <td className="py-2 px-4 text-center text-[#efdfab]/70">{row.chest}"</td>
                    <td className="py-2 px-4 text-center text-[#efdfab]/70">{row.waist}"</td>
                    <td className="py-2 pl-4 text-center text-[#efdfab]/70">{row.hips}"</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <p className="text-xs text-[#efdfab]/40 mt-3">
            All measurements are in inches. For best results, measure yourself and compare to the chart.
          </p>
        </div>
      )}
    </div>
  )
}
