
// Orders Tab Component
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const MOCK_ORDERS = [
  {
    id: "ORD-1234",
    date: "Dec 10, 2024",
    total: 45000,
    status: "Delivered",
    items: 2,
  },
  {
    id: "ORD-1235",
    date: "Dec 12, 2024",
    total: 35000,
    status: "Processing",
    items: 1,
  },
  {
    id: "ORD-1236",
    date: "Dec 14, 2024",
    total: 12000,
    status: "Cancelled",
    items: 3,
  },
]

export function OrdersTab() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Total</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {MOCK_ORDERS.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.id}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell>
                <Badge variant={order.status === 'Delivered' ? 'default' : order.status === 'Processing' ? 'secondary' : 'destructive'}>
                    {order.status}
                </Badge>
              </TableCell>
              <TableCell>₦{order.total.toLocaleString()}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm">
                  View Details
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
