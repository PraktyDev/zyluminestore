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
import { Plus, Search, Trash } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const DISCOUNTS = [
  { code: "SUMMER20", discount: "20%", status: "Active", usage: 45 },
  { code: "WELCOME10", discount: "10%", status: "Active", usage: 120 },
  { code: "BLACKFRIDAY", discount: "50%", status: "Expired", usage: 500 },
]

export default function DiscountsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Discount Codes</h1>
        <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create Discount
        </Button>
      </div>

      <div className="flex items-center space-x-2">
        <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search codes..."
                className="pl-8"
            />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Discount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Usage Count</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {DISCOUNTS.map((item) => (
              <TableRow key={item.code}>
                <TableCell className="font-medium font-mono">{item.code}</TableCell>
                <TableCell>{item.discount}</TableCell>
                <TableCell>
                    <Badge variant={item.status === 'Active' ? 'default' : 'secondary'}>
                        {item.status}
                    </Badge>
                </TableCell>
                <TableCell>{item.usage}</TableCell>
                <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600">
                        <Trash className="h-4 w-4" />
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
