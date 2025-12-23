"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/context/auth-context"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { products, categories } from "@/lib/data"
import {
  Package,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  BarChart3,
} from "lucide-react"

// ... (stats, recentOrders, and topProducts mock data remain the same)
const stats = [
  { label: "Total Revenue", value: "$124,592", change: "+12.5%", trend: "up", icon: DollarSign },
  { label: "Total Orders", value: "1,429", change: "+8.2%", trend: "up", icon: ShoppingCart },
  { label: "Total Products", value: products.length.toString(), change: "+3", trend: "up", icon: Package },
  { label: "Total Customers", value: "3,847", change: "+15.3%", trend: "up", icon: Users },
]

const recentOrders = [
  { id: "NX001", customer: "John Doe", total: 299.99, status: "Delivered", date: "2025-01-20" },
  { id: "NX002", customer: "Sarah Smith", total: 149.5, status: "Shipped", date: "2025-01-19" },
  { id: "NX003", customer: "Mike Johnson", total: 599.0, status: "Processing", date: "2025-01-19" },
  { id: "NX004", customer: "Emily Brown", total: 89.99, status: "Pending", date: "2025-01-18" },
  { id: "NX005", customer: "Alex Wilson", total: 449.0, status: "Delivered", date: "2025-01-18" },
]

const topProducts = products.slice(0, 5).map((p, i) => ({
  ...p,
  sales: Math.floor(Math.random() * 500) + 100,
  revenue: p.price * (Math.floor(Math.random() * 500) + 100),
}))

export default function AdminDashboard() {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar />

      {/* Increased horizontal padding to p-8 and lg:p-12 */}
      <main className="flex-1 p-8 lg:p-12 ml-0 lg:ml-64 transition-all">
        {/* FIX: Changed max-width from 7xl to 6xl to bring elements away from the edges */}
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user.name}! Here's your store overview.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-6 border border-border/40 hover:border-primary/50 transition-colors shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm font-medium ${stat.trend === "up" ? "text-chart-3" : "text-destructive"}`}
                  >
                    {stat.trend === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {stat.change}
                  </div>
                </div>
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider text-[10px]">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            {/* Recent Orders */}
            <div className="glass-card rounded-2xl p-6 border border-border/40 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Recent Orders</h2>
                <Link href="/admin/orders" className="text-sm font-semibold text-primary hover:text-accent flex items-center gap-1 transition-colors">
                  View All <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 bg-secondary/20 hover:bg-secondary/40 border border-border/30 rounded-xl transition-colors">
                    <div>
                      <p className="font-bold text-sm">{order.id}</p>
                      <p className="text-xs text-muted-foreground">{order.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm mb-1">${order.total.toFixed(2)}</p>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md shadow-sm ${
                          order.status === "Delivered"
                            ? "bg-chart-3/20 text-chart-3"
                            : order.status === "Shipped"
                              ? "bg-primary/20 text-primary"
                              : order.status === "Processing"
                                ? "bg-chart-4/20 text-chart-4"
                                : "bg-secondary text-secondary-foreground"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className="glass-card rounded-2xl p-6 border border-border/40 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Top Products</h2>
                <Link href="/admin/products" className="text-sm font-semibold text-primary hover:text-accent flex items-center gap-1 transition-colors">
                  View All <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center gap-4 p-4 bg-secondary/20 hover:bg-secondary/40 border border-border/30 rounded-xl transition-colors">
                    <span className="text-sm font-black text-primary/40 w-6">0{index + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm line-clamp-1">{product.name}</p>
                      <p className="text-xs text-muted-foreground">{product.sales} units sold</p>
                    </div>
                    <p className="font-bold text-sm gradient-text">${product.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Categories Overview */}
          <div className="glass-card rounded-2xl p-8 border border-border/40 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-bold">Categories Overview</h2>
                <p className="text-xs text-muted-foreground">Distribution of products across store categories</p>
              </div>
              <div className="p-2 bg-secondary/50 rounded-lg">
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((category) => (
                <div key={category.id} className="glass-card border border-border/30 rounded-2xl p-5 text-center hover:scale-105 transition-transform">
                  <span className="text-3xl mb-3 block">{category.icon}</span>
                  <p className="font-bold text-xs mb-1">{category.name}</p>
                  <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">{category.productCount} items</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}