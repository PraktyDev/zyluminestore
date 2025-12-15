"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Ruler, Sparkles } from "lucide-react"
import { useState } from "react"

export function SizeRecommender() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [recommendation, setRecommendation] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleRecommend = () => {
    setIsLoading(true)
    // Simulate AI calculation
    setTimeout(() => {
        setIsLoading(false)
        setRecommendation("Medium (M)")
    }, 1500)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm" className="gap-2 w-full">
            <Sparkles className="h-3.5 w-3.5" />
            AI Size Fit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Size Recommender
          </DialogTitle>
          <DialogDescription>
            Enter your measurements and let our AI suggest the perfect fit for you.
          </DialogDescription>
        </DialogHeader>
        {!recommendation ? (
            <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="height">Height (cm)</Label>
                    <Input id="height" placeholder="175" value={height} onChange={(e) => setHeight(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input id="weight" placeholder="70" value={weight} onChange={(e) => setWeight(e.target.value)} />
                </div>
            </div>
            </div>
        ) : (
            <div className="py-6 text-center space-y-4 animate-in fade-in zoom-in-95">
                <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
                    <Ruler className="h-8 w-8 text-primary" />
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">We recommend size</p>
                    <p className="text-3xl font-bold text-foreground mt-1">{recommendation}</p>
                </div>
                <p className="text-xs text-muted-foreground">Based on your measurements and this product's cut.</p>
                <Button variant="ghost" size="sm" onClick={() => setRecommendation(null)}>Recalculate</Button>
            </div>
        )}
        <DialogFooter>
          {!recommendation && (
              <Button onClick={handleRecommend} disabled={isLoading || !height || !weight}>
                {isLoading ? "Calculating..." : "Get Recommendation"}
              </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
