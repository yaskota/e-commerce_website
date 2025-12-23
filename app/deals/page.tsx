"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ProductCard } from "@/components/products/product-card"
import { products } from "@/lib/data"
import { Timer, Percent, Zap } from "lucide-react"

export default function DealsPage() {
  const dealsProducts = products.filter((p) => p.originalPrice && p.originalPrice > p.price)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* FIX: Changed 'container' to 'max-w-7xl' and increased horizontal padding */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          
          {/* Hero Banner */}
          <div className="glass-card rounded-3xl p-8 md:p-12 mb-12 relative overflow-hidden gradient-border">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-[80px]" />

            <div className="relative z-10 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/20 text-destructive mb-6">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">Limited Time Only</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="gradient-text">Hot Deals</span> & Discounts
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Discover incredible savings on premium products. Don't miss out on these exclusive offers!
              </p>

              {/* Stats */}
              <div className="flex flex-wrap justify-center gap-8">
                <div className="glass rounded-xl px-6 py-4 text-center border border-white/10">
                  <Timer className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold gradient-text">48:00</p>
                  <p className="text-xs text-muted-foreground">Hours Left</p>
                </div>
                <div className="glass rounded-xl px-6 py-4 text-center border border-white/10">
                  <Percent className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold gradient-text">50%</p>
                  <p className="text-xs text-muted-foreground">Max Discount</p>
                </div>
                <div className="glass rounded-xl px-6 py-4 text-center border border-white/10">
                  <Zap className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-bold gradient-text">{dealsProducts.length}</p>
                  <p className="text-xs text-muted-foreground">Products</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Today's Best Deals</h2>
            <p className="text-muted-foreground">{dealsProducts.length} products on sale</p>
          </div>

          {/* Deals Products Grid */}
          {dealsProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {dealsProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="glass-card inline-flex flex-col items-center p-8 rounded-2xl border border-border/50">
                <Percent className="w-12 h-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No active deals</h3>
                <p className="text-muted-foreground">Check back soon for new discounts!</p>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}