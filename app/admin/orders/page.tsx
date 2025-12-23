"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/context/auth-context"
import { Search, Eye, Package, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Order {
  id: string
  customer: string
  email: string
  total: number
  items: number
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled"
  date: string
}

const mockOrders: Order[] = [
  { id: "NX001", customer: "John Doe", email: "john@example.com", total: 299.99, items: 3, status: "Delivered", date: "2025-01-20" },
  { id: "NX002", customer: "Sarah Smith", email: "sarah@example.com", total: 149.5, items: 2, status: "Shipped", date: "2025-01-19" },
  { id: "NX003", customer: "Mike Johnson", email: "mike@example.com", total: 599.0, items: 5, status: "Processing", date: "2025-01-19" },
  { id: "NX004", customer: "Emily Brown", email: "emily@example.com", total: 89.99, items: 1, status: "Pending", date: "2025-01-18" },
  { id: "NX005", customer: "Alex Wilson", email: "alex@example.com", total: 449.0, items: 4, status: "Delivered", date: "2025-01-18" },
  { id: "NX006", customer: "Lisa Chen", email: "lisa@example.com", total: 199.99, items: 2, status: "Cancelled", date: "2025-01-17" },
]

const statusColors: Record<Order["status"], string> = {
  Pending: "bg-secondary/50 text-secondary-foreground border-secondary",
  Processing: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  Shipped: "bg-primary/10 text-primary border-primary/20",
  Delivered: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  Cancelled: "bg-destructive/10 text-destructive border-destructive/20",
}

function AdminOrdersContent() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<Order["status"] | null>(null)

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.email.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = !statusFilter || o.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const updateStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)))
  }

  if (isLoading || !user || user.role !== "admin") return null

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar />

      {/* Increased outer padding (p-8 lg:p-12) to create breathing room */}
      <main className="flex-1 p-8 lg:p-12 ml-0 lg:ml-64 transition-all">
        {/* FIX: Changed max-w-7xl to max-w-6xl to keep elements away from browser edges */}
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Orders Management</h1>
            <p className="text-muted-foreground text-lg">
              Monitor, update status, and manage customer purchases ({filteredOrders.length} found)
            </p>
          </div>

          {/* Filters Bar */}
          <div className="glass-card rounded-2xl p-5 mb-8 border border-border/40 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by Order ID, customer name or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-secondary/30 border-border/50 focus:bg-secondary/50 h-11"
                />
              </div>
              <div className="flex gap-2 flex-wrap items-center">
                <Button
                  variant={statusFilter === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setStatusFilter(null)}
                  className={`h-10 rounded-xl px-5 transition-all ${
                    statusFilter === null 
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-md" 
                      : "border-border/50 bg-transparent hover:bg-secondary/50"
                  }`}
                >
                  All Orders
                </Button>
                {(["Pending", "Processing", "Shipped", "Delivered", "Cancelled"] as const).map((status) => (
                  <Button
                    key={status}
                    variant={statusFilter === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setStatusFilter(status)}
                    className={`h-10 rounded-xl px-5 transition-all ${
                      statusFilter === status 
                        ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-md" 
                        : "border-border/50 bg-transparent hover:bg-secondary/50"
                    }`}
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Orders Table Container */}
          <div className="glass-card rounded-3xl overflow-hidden border border-border/40 shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border/50 bg-secondary/10">
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Order ID</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Customer</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden md:table-cell">Details</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Status</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden sm:table-cell">Date</th>
                    <th className="text-right p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-secondary/20 transition-colors group">
                      <td className="p-5">
                        <span className="font-mono font-bold text-primary group-hover:underline cursor-pointer">{order.id}</span>
                      </td>
                      <td className="p-5">
                        <div className="min-w-0">
                          <p className="font-bold text-sm">{order.customer}</p>
                          <p className="text-xs text-muted-foreground truncate">{order.email}</p>
                        </div>
                      </td>
                      <td className="p-5 hidden md:table-cell">
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold">${order.total.toFixed(2)}</span>
                          <span className="text-[10px] text-muted-foreground font-medium">{order.items} items</span>
                        </div>
                      </td>
                      <td className="p-5">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border flex items-center gap-2 transition-all hover:scale-105 ${statusColors[order.status]}`}
                            >
                              {order.status}
                              <ChevronDown className="w-3 h-3" />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="glass-card border-border/50 min-w-[140px]">
                            {(["Pending", "Processing", "Shipped", "Delivered", "Cancelled"] as const).map(
                              (status) => (
                                <DropdownMenuItem 
                                  key={status} 
                                  onClick={() => updateStatus(order.id, status)}
                                  className="text-xs font-semibold focus:bg-primary/10 cursor-pointer"
                                >
                                  {status}
                                </DropdownMenuItem>
                              ),
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                      <td className="p-5 hidden sm:table-cell">
                        <span className="text-xs font-medium text-muted-foreground">{order.date}</span>
                      </td>
                      <td className="p-5 text-right">
                        <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-secondary/50">
                          <Eye className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredOrders.length === 0 && (
              <div className="p-24 text-center">
                <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-muted-foreground/40" />
                </div>
                <h3 className="text-xl font-bold mb-2">No orders found</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">Try clearing your search or changing the status filter.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={null}>
      <AdminOrdersContent />
    </Suspense>
  )
}