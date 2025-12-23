"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/auth-context"
import { Package, ArrowLeft } from "lucide-react"

export default function OrdersPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* FIX: Changed 'container' to 'max-w-5xl' and increased horizontal padding */}
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
          
          {/* Header Section */}
          <div className="flex items-center gap-4 mb-8">
            <Link href="/account">
              <Button variant="ghost" size="icon" className="hover:bg-accent/10">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-3xl font-bold">My Orders</h1>
          </div>

          {/* Empty State */}
          {/* Note: Added a slight max-width here as well to keep the 'glass-card' from being too wide if empty */}
          <div className="glass-card rounded-2xl p-12 text-center border border-border/50">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              When you place orders, they will appear here for you to track and manage.
            </p>
            <Link href="/products">
              <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground glow-cyan px-8">
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}