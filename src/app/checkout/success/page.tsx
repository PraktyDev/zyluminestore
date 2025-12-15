import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export default function CheckoutSuccessPage() {
  return (
    <div className="flex h-[80vh] flex-col items-center justify-center p-4 text-center">
      <div className="mb-6 rounded-full bg-green-100 p-6 dark:bg-green-900/30">
         <CheckCircle2 className="h-16 w-16 text-green-600 dark:text-green-400" />
      </div>
      <h1 className="text-3xl font-bold tracking-tight">Order Confirmed!</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Thank you for your purchase. We have received your order and will send you a confirmation email shortly.
      </p>
      <div className="mt-8">
        <Link href="/products">
          <Button size="lg">Continue Shopping</Button>
        </Link>
      </div>
    </div>
  )
}
