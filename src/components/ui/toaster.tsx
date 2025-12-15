"use client"

import { useToast } from "@/hooks/use-toast"
import { X } from "lucide-react"

export function Toaster() {
  const { toasts, dismiss } = useToast()

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`relative flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-sm animate-in slide-in-from-right-full duration-300 ${
            toast.variant === "destructive"
              ? "bg-red-500/90 border-red-400 text-white"
              : "bg-[#1a1f3d]/95 border-[#cca666]/30 text-[#efdfab]"
          }`}
        >
          <div className="flex-1">
            {toast.title && (
              <h4 className="font-semibold text-sm">{toast.title}</h4>
            )}
            {toast.description && (
              <p className="text-sm opacity-80 mt-1">{toast.description}</p>
            )}
          </div>
          <button
            onClick={() => dismiss(toast.id)}
            className="h-6 w-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
