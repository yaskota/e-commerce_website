"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/context/auth-context"
import { Search, MoreHorizontal, Mail, Ban, Users } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Customer {
  id: string
  name: string
  email: string
  orders: number
  spent: number
  joined: string
  status: "Active" | "Inactive"
}

const mockCustomers: Customer[] = [
  { id: "1", name: "John Doe", email: "john@example.com", orders: 12, spent: 2499.99, joined: "2024-06-15", status: "Active" },
  { id: "2", name: "Sarah Smith", email: "sarah@example.com", orders: 8, spent: 1299.5, joined: "2024-07-20", status: "Active" },
  { id: "3", name: "Mike Johnson", email: "mike@example.com", orders: 5, spent: 899.0, joined: "2024-08-10", status: "Active" },
  { id: "4", name: "Emily Brown", email: "emily@example.com", orders: 3, spent: 449.99, joined: "2024-09-05", status: "Active" },
  { id: "5", name: "Alex Wilson", email: "alex@example.com", orders: 15, spent: 3299.0, joined: "2024-05-01", status: "Active" },
  { id: "6", name: "Lisa Chen", email: "lisa@example.com", orders: 0, spent: 0, joined: "2025-01-10", status: "Inactive" },
]

function AdminCustomersContent() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [customers] = useState<Customer[]>(mockCustomers)
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const filteredCustomers = customers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()),
  )

  if (isLoading || !user || user.role !== "admin") return null

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar />

      {/* FIX: Increased padding (p-8 lg:p-12) to create a generous margin around the content */}
      <main className="flex-1 p-8 lg:p-12 ml-0 lg:ml-64 transition-all">
        {/* FIX: Changed max-w-7xl to max-w-6xl for a more focused, professional layout */}
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Customer Management</h1>
            <p className="text-muted-foreground text-lg">View and manage your store's customer base and their activity.</p>
          </div>

          {/* Search Bar */}
          <div className="glass-card rounded-2xl p-5 mb-8 border border-border/40 shadow-sm">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search customers by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-secondary/30 border-border/50 focus:bg-secondary/50 h-11"
              />
            </div>
          </div>

          {/* Customers Table Container */}
          <div className="glass-card rounded-3xl overflow-hidden border border-border/40 shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border/50 bg-secondary/10">
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">User</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden md:table-cell">Engagement</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden sm:table-cell">Revenue</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden lg:table-cell">Join Date</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Status</th>
                    <th className="text-right p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="hover:bg-secondary/20 transition-colors group">
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0 shadow-md">
                            <span className="text-primary-foreground font-bold text-lg">{customer.name.charAt(0)}</span>
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-sm group-hover:text-primary transition-colors">{customer.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{customer.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-5 hidden md:table-cell">
                        <span className="text-sm font-medium">{customer.orders} orders</span>
                      </td>
                      <td className="p-5 hidden sm:table-cell">
                        <span className="font-bold text-sm text-foreground">${customer.spent.toFixed(2)}</span>
                      </td>
                      <td className="p-5 hidden lg:table-cell">
                        <span className="text-xs font-medium text-muted-foreground">{customer.joined}</span>
                      </td>
                      <td className="p-5">
                        <span
                          className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                            customer.status === "Active"
                              ? "bg-chart-3/10 text-chart-3 border border-chart-3/20"
                              : "bg-secondary text-muted-foreground border border-border"
                          }`}
                        >
                          {customer.status}
                        </span>
                      </td>
                      <td className="p-5 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-secondary/50">
                              <MoreHorizontal className="w-5 h-5 text-muted-foreground" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="glass-card border-border/50 min-w-[160px]">
                            <DropdownMenuItem className="cursor-pointer font-medium focus:bg-primary/10">
                              <Mail className="w-4 h-4 mr-2 text-primary" />
                              Send Email
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive cursor-pointer font-medium focus:bg-destructive/10">
                              <Ban className="w-4 h-4 mr-2" />
                              Ban User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredCustomers.length === 0 && (
              <div className="p-24 text-center">
                <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-10 h-10 text-muted-foreground/40" />
                </div>
                <h3 className="text-xl font-bold mb-2">No customers found</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">Try refining your search terms or clearing the filter.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default function AdminCustomersPage() {
  return (
    <Suspense fallback={null}>
      <AdminCustomersContent />
    </Suspense>
  )
}