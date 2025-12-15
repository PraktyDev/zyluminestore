"use client"
import { useState } from "react"
import { Ruler, X, Info } from "lucide-react"
interface SizeChartProps {
  category?: "tops" | "bottoms" | "dresses" | "shoes"
}
const SIZE_DATA = {
  tops: {
    title: "Tops & Jackets",
    headers: ["Size", "Chest", "Waist", "Length"],
    rows: [
      { size: "XS", chest: "32-34", waist: "26-28", length: "26" },
      { size: "S", chest: "35-37", waist: "29-31", length: "27" },
      { size: "M", chest: "38-40", waist: "32-34", length: "28" },
      { size: "L", chest: "41-43", waist: "35-37", length: "29" },
      { size: "XL", chest: "44-46", waist: "38-40", length: "30" },
      { size: "XXL", chest: "47-49", waist: "41-43", length: "31" },
    ]
  },
  bottoms: {
    title: "Pants & Shorts",
    headers: ["Size", "Waist", "Hips", "Inseam"],
    rows: [
      { size: "28", waist: "28", hips: "34", inseam: "30" },
      { size: "30", waist: "30", hips: "36", inseam: "30" },
      { size: "32", waist: "32", hips: "38", inseam: "32" },
      { size: "34", waist: "34", hips: "40", inseam: "32" },
      { size: "36", waist: "36", hips: "42", inseam: "32" },
      { size: "38", waist: "38", hips: "44", inseam: "32" },
    ]
  },
  dresses: {
    title: "Dresses",
    headers: ["Size", "Bust", "Waist", "Hips"],
    rows: [
      { size: "XS", bust: "32-33", waist: "24-25", hips: "34-35" },
      { size: "S", bust: "34-35", waist: "26-27", hips: "36-37" },
      { size: "M", bust: "36-37", waist: "28-29", hips: "38-39" },
      { size: "L", bust: "38-40", waist: "30-32", hips: "40-42" },
      { size: "XL", bust: "41-43", waist: "33-35", hips: "43-45" },
    ]
  },
  shoes: {
    title: "Shoes",
    headers: ["US", "EU", "UK", "CM"],
    rows: [
      { us: "6", eu: "36", uk: "3.5", cm: "22.5" },
      { us: "7", eu: "37", uk: "4.5", cm: "23.5" },
      { us: "8", eu: "38", uk: "5.5", cm: "24" },
      { us: "9", eu: "39", uk: "6.5", cm: "25" },
      { us: "10", eu: "40", uk: "7.5", cm: "26" },
      { us: "11", eu: "41", uk: "8.5", cm: "27" },
    ]
  }
}
export function SizeChart({ category = "tops" }: SizeChartProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<keyof typeof SIZE_DATA>(category)
  const data = SIZE_DATA[activeCategory]
  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1.5 text-sm text-[#efdfab]/60 hover:text-[#cca666] transition-colors"
      >
        <Ruler className="h-4 w-4" />
        Size Guide
      </button>
      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-[#0C0f25]/90 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          {/* Content */}
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-auto rounded-2xl bg-[#1a1f3d] border border-[#2a2f4d] shadow-2xl animate-fade-in">
            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between p-6 bg-[#1a1f3d] border-b border-[#2a2f4d]">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-[#cca666]/20 flex items-center justify-center">
                  <Ruler className="h-5 w-5 text-[#cca666]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#efdfab]">Size Guide</h2>
                  <p className="text-sm text-[#efdfab]/50">All measurements in inches</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="h-10 w-10 rounded-xl bg-[#141833] border border-[#2a2f4d] flex items-center justify-center text-[#efdfab]/60 hover:text-[#efdfab] hover:border-[#cca666]/30 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {/* Category Tabs */}
            <div className="flex gap-2 p-4 border-b border-[#2a2f4d] overflow-x-auto">
              {Object.keys(SIZE_DATA).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as keyof typeof SIZE_DATA)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat 
                      ? 'bg-[#cca666] text-[#0C0f25]' 
                      : 'bg-[#141833] text-[#efdfab]/60 hover:text-[#efdfab]'
                  }`}
                >
                  {SIZE_DATA[cat as keyof typeof SIZE_DATA].title}
                </button>
              ))}
            </div>
            {/* Table */}
            <div className="p-6">
              <div className="overflow-x-auto rounded-xl border border-[#2a2f4d]">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#141833]">
                      {data.headers.map((header, index) => (
                        <th 
                          key={index}
                          className="px-4 py-3 text-left text-sm font-semibold text-[#efdfab] first:rounded-tl-xl last:rounded-tr-xl"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.rows.map((row, rowIndex) => (
                      <tr 
                        key={rowIndex}
                        className="border-t border-[#2a2f4d] hover:bg-[#141833]/50 transition-colors"
                      >
                        {Object.values(row).map((value, colIndex) => (
                          <td 
                            key={colIndex}
                            className={`px-4 py-3 text-sm ${
                              colIndex === 0 
                                ? 'font-semibold text-[#cca666]' 
                                : 'text-[#efdfab]/70'
                            }`}
                          >
                            {value}{colIndex > 0 && activeCategory !== 'shoes' ? '"' : ''}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* How to Measure */}
              <div className="mt-6 p-4 rounded-xl bg-[#141833]/50 border border-[#2a2f4d]">
                <h3 className="flex items-center gap-2 font-semibold text-[#efdfab] mb-3">
                  <Info className="h-4 w-4 text-[#cca666]" />
                  How to Measure
                </h3>
                <ul className="space-y-2 text-sm text-[#efdfab]/60">
                  <li className="flex items-start gap-2">
                    <span className="text-[#cca666]">•</span>
                    <span><strong className="text-[#efdfab]">Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#cca666]">•</span>
                    <span><strong className="text-[#efdfab]">Waist:</strong> Measure around your natural waistline, keeping the tape comfortably loose.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#cca666]">•</span>
                    <span><strong className="text-[#efdfab]">Hips:</strong> Measure around the fullest part of your hips, about 8" below your waist.</span>
                  </li>
                </ul>
              </div>
              {/* Note */}
              <p className="mt-4 text-xs text-[#efdfab]/40 text-center">
                These measurements are a general guide. Fit may vary depending on style and fabric.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
