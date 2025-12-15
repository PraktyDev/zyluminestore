"use client"
import * as React from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ZoomIn, Expand } from "lucide-react"
interface ImageGalleryProps {
  images: string[]
  productName?: string
}
export function ImageGallery({ images, productName = "Product" }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0)
  const [isZoomed, setIsZoomed] = React.useState(false)
  const [showFullscreen, setShowFullscreen] = React.useState(false)
  const [imageLoaded, setImageLoaded] = React.useState(false)
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 })
  const handlePrevious = () => {
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length)
    setImageLoaded(false)
  }
  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % images.length)
    setImageLoaded(false)
  }
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setMousePosition({ x, y })
  }
  return (
    <>
      <div className="flex flex-col-reverse gap-4 md:flex-row">
        {/* Thumbnail List */}
        <div className="flex gap-3 p-3 overflow-x-auto md:flex-col md:overflow-y-auto md:w-24 md:max-h-[600px] scrollbar-hide">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => {
                setSelectedIndex(index)
                setImageLoaded(false)
              }}
              className={`relative flex-shrink-0 w-20 h-20 md:w-full md:h-24 overflow-hidden rounded-xl transition-all duration-300 ${
                selectedIndex === index 
                  ? 'ring-2 ring-[#cca666] ring-offset-2 ring-offset-[#0C0f25]' 
                  : 'opacity-50 hover:opacity-100 border border-[#2a2f4d] hover:border-[#cca666]/30'
              }`}
            >
              <Image
                src={image}
                alt={`${productName} Thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
        {/* Main Image */}
        <div className="relative flex-1">
          <div 
            className="relative aspect-[3/4] md:aspect-auto md:h-[600px] rounded-2xl overflow-hidden bg-[#1a1f3d] border border-[#2a2f4d] group cursor-zoom-in"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            {/* Loading Skeleton */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-[#141833] animate-pulse flex items-center justify-center">
                <div className="h-12 w-12 rounded-xl bg-[#1a1f3d]" />
              </div>
            )}
            {/* Main Image */}
            <div 
              className="relative w-full h-full transition-transform duration-300"
              style={{
                transform: isZoomed ? 'scale(1.5)' : 'scale(1)',
                transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`
              }}
            >
              <Image
                src={images[selectedIndex]}
                alt={`${productName} Image ${selectedIndex + 1}`}
                fill
                className={`object-cover transition-opacity duration-500 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                priority
              />
            </div>
            {/* Zoom Indicator */}
            <div className={`absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] flex items-center gap-2 text-xs text-[#efdfab]/70 transition-opacity duration-300 ${
              isZoomed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}>
              <ZoomIn className="h-3.5 w-3.5" />
              {isZoomed ? 'Zoomed' : 'Hover to zoom'}
            </div>
            {/* Fullscreen Button */}
            <button 
              onClick={() => setShowFullscreen(true)}
              className="absolute bottom-4 right-4 h-10 w-10 rounded-xl bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] flex items-center justify-center text-[#efdfab]/70 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#cca666] hover:text-[#0C0f25] hover:border-[#cca666]"
            >
              <Expand className="h-4 w-4" />
            </button>
            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button 
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePrevious()
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#cca666] hover:text-[#0C0f25] hover:border-[#cca666]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNext()
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#cca666] hover:text-[#0C0f25] hover:border-[#cca666]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            {/* Image Counter */}
            {images.length > 1 && (
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-[#0C0f25]/80 backdrop-blur-sm border border-[#2a2f4d] text-xs text-[#efdfab]/70">
                {selectedIndex + 1} / {images.length}
              </div>
            )}
          </div>
          {/* Dots Indicator (Mobile) */}
          {images.length > 1 && (
            <div className="flex justify-center gap-2 mt-4 md:hidden">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedIndex(index)
                    setImageLoaded(false)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    selectedIndex === index 
                      ? 'w-6 bg-[#cca666]' 
                      : 'w-2 bg-[#2a2f4d] hover:bg-[#cca666]/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {/* Fullscreen Modal */}
      {showFullscreen && (
        <div 
          className="fixed inset-0 z-99 bg-[#0C0f25]/98 backdrop-blur-xl flex items-center justify-center"
          onClick={() => setShowFullscreen(false)}
        >
          <button 
            className="absolute top-4 right-4 h-12 w-12 rounded-xl bg-[#1a1f3d] border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] hover:bg-[#cca666] hover:text-[#0C0f25] transition-all"
            onClick={() => setShowFullscreen(false)}
          >
            ✕
          </button>
          <div className="relative w-full max-w-5xl aspect-[3/4] mx-4">
            <Image
              src={images[selectedIndex]}
              alt={`${productName} Fullscreen`}
              fill
              className="object-contain"
            />
          </div>
          {/* Navigation */}
          {images.length > 1 && (
            <>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrevious()
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-[#1a1f3d] border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] hover:bg-[#cca666] hover:text-[#0C0f25] transition-all"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-[#1a1f3d] border border-[#2a2f4d] flex items-center justify-center text-[#efdfab] hover:bg-[#cca666] hover:text-[#0C0f25] transition-all"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          {/* Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedIndex(index)
                }}
                className={`relative h-16 w-16 rounded-lg overflow-hidden transition-all ${
                  selectedIndex === index 
                    ? 'ring-2 ring-[#cca666]' 
                    : 'opacity-50 hover:opacity-100'
                }`}
              >
                <Image src={image} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
