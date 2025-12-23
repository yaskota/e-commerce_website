"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { categories, products } from "@/lib/data"

export default function CategoriesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* FIX: Changed 'container' to 'max-w-6xl' and increased horizontal padding */}
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
          
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
              Shop by <span className="gradient-text">Category</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Explore our diverse range of premium collections. Find exactly what you need with our curated categories.
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => {
              const categoryProducts = products.filter((p) => p.category === category.id)
              const topProducts = categoryProducts.slice(0, 3)

              return (
                <Link key={category.id} href={`/products?category=${category.id}`} className="group">
                  <div className="glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:glow-cyan border border-border/40 shadow-sm">
                    {/* Category Image */}
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={category.image || "/placeholder.svg"}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <div className="bg-background/80 backdrop-blur-md p-2 rounded-xl shadow-lg border border-white/10">
                          <span className="text-3xl">{category.icon}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                          {category.name}
                        </h3>
                        <ArrowRight className="w-5 h-5 text-primary transition-transform group-hover:translate-x-2" />
                      </div>
                      <p className="text-sm text-muted-foreground mb-6">
                        {category.productCount.toLocaleString()} products available
                      </p>

                      {/* Preview Product Avatars */}
                      {topProducts.length > 0 && (
                        <div className="flex items-center gap-3">
                           <div className="flex -space-x-3">
                            {topProducts.map((product) => (
                              <div
                                key={product.id}
                                className="w-10 h-10 rounded-full border-2 border-background overflow-hidden shadow-md"
                              >
                                <Image
                                  src={product.image || "/placeholder.svg"}
                                  alt={product.name}
                                  width={40}
                                  height={40}
                                  className="object-cover w-full h-full"
                                />
                              </div>
                            ))}
                            {categoryProducts.length > 3 && (
                              <div className="w-10 h-10 rounded-full border-2 border-background bg-secondary/80 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold">
                                +{categoryProducts.length - 3}
                              </div>
                            )}
                          </div>
                          <span className="text-xs font-medium text-muted-foreground italic">Trending Now</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* Featured Banner */}
          <div className="mt-20 glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden border border-border/50">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-[80px]" />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Can't find what you're looking for?</h2>
              <p className="text-muted-foreground mb-8 text-balance">
                Our inventory is updated daily. Browse all our collections or reach out to our support team for assistance.
              </p>
              <Link href="/products">
                <button className="px-10 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-bold hover:opacity-90 transition-all hover:shadow-lg glow-cyan">
                  View All Products
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}