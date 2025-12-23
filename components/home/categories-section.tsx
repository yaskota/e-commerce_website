import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { categories } from "@/lib/data"

export function CategoriesSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Shop by Category</h2>
            <p className="text-muted-foreground">Explore our wide range of categories</p>
          </div>
          <Link href="/categories" className="hidden sm:flex items-center gap-2 text-primary hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.id}`} className="group">
              <div className="glass-card rounded-2xl p-4 transition-all duration-300 hover:scale-105 hover:glow-cyan">
                <div className="aspect-square relative mb-3 rounded-xl overflow-hidden">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-2xl">{category.icon}</span>
                </div>
                <h3 className="font-medium text-sm mb-1">{category.name}</h3>
                <p className="text-xs text-muted-foreground">{category.productCount.toLocaleString()} items</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
