"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Search, Eye, Filter } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const ORDERS = [
  {
    id: "ORD-9281",
    customer: "Olivia Martin",
    email: "olivia.martin@email.com",
    date: "Dec 12, 2024",
    total: 45000,
    status: "Processing",
    payment: "Paid",
  },
  {
    id: "ORD-9280",
    customer: "Jackson Lee",
    email: "jackson.lee@email.com",
    date: "Dec 12, 2024",
    total: 12500,
    status: "Shipped",
    payment: "Paid",
  },
  {
    id: "ORD-9279",
    customer: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    date: "Dec 11, 2024",
    total: 82000,
    status: "Delivered",
    payment: "Paid",
  },
  {
      id: "ORD-9278",
      customer: "William Kim",
      email: "will@email.com",
      date: "Dec 10, 2024",
      total: 3500,
      status: "Cancelled",
      payment: "Refunded",
  }
]

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => alert("Exporting CSV...")}>
                Export CSV
            </Button>
            <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
            </Button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search orders..."
                className="pl-8"
            />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Total</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ORDERS.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>
                    <div className="flex flex-col">
                        <span className="font-medium">{order.customer}</span>
                        <span className="text-xs text-muted-foreground">{order.email}</span>
                    </div>
                </TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>
                    <Badge variant={
                        order.status === 'Delivered' ? 'default' : 
                        order.status === 'Shipped' ? 'secondary' :
                        order.status === 'Cancelled' ? 'destructive' : 'outline'
                    }>
                        {order.status}
                    </Badge>
                </TableCell>
                <TableCell>{order.payment}</TableCell>
                <TableCell>₦{order.total.toLocaleString()}</TableCell>
                <TableCell className="text-right">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Eye className="h-4 w-4" />
                                <span className="sr-only">View</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                            <DropdownMenuItem>Mark as Processing</DropdownMenuItem>
                            <DropdownMenuItem>Mark as Shipped</DropdownMenuItem>
                            <DropdownMenuItem>Mark as Delivered</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">Cancel Order</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
