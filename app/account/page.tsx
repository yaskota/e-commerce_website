"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/auth-context"
import { Package, Heart, MapPin, CreditCard, Settings, ChevronRight, LogOut } from "lucide-react"

const menuItems = [
  { icon: Package, label: "My Orders", href: "/orders", description: "Track and manage your orders" },
  { icon: Heart, label: "Wishlist", href: "/wishlist", description: "Products you've saved" },
  { icon: MapPin, label: "Addresses", href: "/account/addresses", description: "Manage delivery addresses" },
  { icon: CreditCard, label: "Payment Methods", href: "/account/payments", description: "Saved payment options" },
  { icon: Settings, label: "Settings", href: "/account/settings", description: "Account preferences" },
]

export default function AccountPage() {
  const router = useRouter()
  const { user, isLoading, logout } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="glass-card rounded-2xl p-10 text-center border border-border/40">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground font-medium tracking-wide">Loading your account...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* FIX: Changed 'container' to 'max-w-6xl' and increased horizontal padding */}
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
          
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">My Account</h1>
            <p className="text-muted-foreground mt-2">Manage your profile, orders, and preferences.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="glass-card rounded-3xl p-8 text-center border border-border/40 shadow-xl sticky top-24">
                <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                  <span className="text-primary-foreground text-4xl font-black">{user.name.charAt(0)}</span>
                </div>
                <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                <p className="text-muted-foreground mb-4">{user.email}</p>
                
                <span
                  className={`inline-flex px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    user.role === "admin" 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "bg-secondary text-secondary-foreground border border-border/50"
                  }`}
                >
                  {user.role === "admin" ? "Administrator" : "Customer"}
                </span>

                <div className="mt-8 space-y-3">
                  {user.role === "admin" && (
                    <Link href="/admin" className="block w-full">
                      <Button className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground h-11 font-bold glow-cyan">
                        Admin Dashboard
                      </Button>
                    </Link>
                  )}

                  <Button
                    variant="outline"
                    className="w-full border-border/50 bg-transparent h-11 hover:bg-destructive/5 hover:text-destructive hover:border-destructive/30 transition-all"
                    onClick={() => {
                      logout()
                      router.push("/")
                    }}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </div>
            </div>

            {/* Navigation Menu Items */}
            <div className="lg:col-span-2 space-y-4">
              {menuItems.map((item) => (
                <Link key={item.href} href={item.href} className="block">
                  <div className="glass-card rounded-2xl p-5 flex items-center gap-5 border border-border/40 hover:border-primary/40 hover:bg-secondary/20 transition-all duration-300 group cursor-pointer shadow-sm">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center shrink-0 transition-transform group-hover:scale-110">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.label}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
                    </div>
                    <ChevronRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}

              {/* Recent Orders Section moved inside the same width flow */}
              <div className="mt-12 pt-8 border-t border-border/30">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Recent Orders</h2>
                  <Link href="/orders" className="text-primary font-bold hover:underline text-sm flex items-center gap-1">
                    View All <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                
                <div className="glass-card rounded-3xl p-12 text-center border border-dashed border-border/60">
                  <div className="w-16 h-16 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="w-8 h-8 text-muted-foreground/50" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">No orders yet</h3>
                  <p className="text-muted-foreground mb-8 max-w-xs mx-auto text-balance">
                    When you purchase items, your order history and tracking details will appear here.
                  </p>
                  <Link href="/products">
                    <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 font-bold h-11 glow-cyan">
                      Browse Products
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}