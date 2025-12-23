"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/context/auth-context"
import { products as initialProducts, categories, type Product } from "@/lib/data"
import { Search, Plus, Pencil, Trash2, MoreHorizontal, Package, Star } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

function AdminProductsContent() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = !categoryFilter || p.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  if (isLoading || !user || user.role !== "admin") {
    return null
  }

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar />

      {/* FIX: Increased padding p-8 lg:p-12 to move content away from sidebar and screen edges */}
      <main className="flex-1 p-8 lg:p-12 ml-0 lg:ml-64 transition-all">
        {/* FIX: Reduced max-width from 7xl to 6xl for a more centered, professional feel */}
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight mb-2">Product Inventory</h1>
              <p className="text-muted-foreground text-lg">Manage your catalog, stock levels, and pricing ({filteredProducts.length} total)</p>
            </div>
            <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground h-12 px-6 rounded-xl font-bold shadow-lg shadow-primary/20 glow-cyan">
              <Plus className="w-5 h-5 mr-2" />
              Add New Product
            </Button>
          </div>

          {/* Filters Bar */}
          <div className="glass-card rounded-2xl p-5 mb-8 border border-border/40 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or description..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-secondary/30 border-border/50 focus:bg-secondary/50 h-11"
                />
              </div>
              <div className="flex gap-2 flex-wrap items-center">
                <Button
                  variant={categoryFilter === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCategoryFilter(null)}
                  className={`h-10 rounded-xl px-5 transition-all ${
                    categoryFilter === null
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-md"
                      : "border-border/50 bg-transparent hover:bg-secondary/50"
                  }`}
                >
                  All Categories
                </Button>
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={categoryFilter === cat.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`h-10 rounded-xl px-5 transition-all ${
                      categoryFilter === cat.id
                        ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-md"
                        : "border-border/50 bg-transparent hover:bg-secondary/50"
                    }`}
                  >
                    {cat.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Table */}
          <div className="glass-card rounded-3xl overflow-hidden border border-border/40 shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border/50 bg-secondary/10">
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Product</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden md:table-cell">Category</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Price</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden sm:table-cell">Stock</th>
                    <th className="text-left p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground hidden lg:table-cell text-center">Rating</th>
                    <th className="text-right p-5 font-bold text-xs uppercase tracking-widest text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {filteredProducts.map((product) => (
                    <tr key={product.id} className="hover:bg-secondary/20 transition-colors group">
                      <td className="p-5">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-xl overflow-hidden relative shrink-0 border border-border/50 shadow-sm group-hover:scale-105 transition-transform">
                            <Image
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-sm line-clamp-1">{product.name}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-tight md:hidden">
                              {product.category}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="p-5 hidden md:table-cell">
                        <span className="px-3 py-1 rounded-lg bg-secondary/40 text-secondary-foreground text-[10px] font-bold uppercase border border-border/30">
                          {product.category}
                        </span>
                      </td>
                      <td className="p-5">
                        <div className="flex flex-col">
                          <span className="font-bold text-sm">${product.price.toFixed(2)}</span>
                          {product.originalPrice && (
                            <span className="text-[10px] text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-5 hidden sm:table-cell">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter shadow-sm ${
                            product.inStock ? "bg-chart-3/20 text-chart-3" : "bg-destructive/20 text-destructive"
                          }`}
                        >
                          {product.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                      </td>
                      <td className="p-5 hidden lg:table-cell">
                        <div className="flex items-center justify-center gap-1.5 bg-secondary/30 px-3 py-1.5 rounded-xl w-fit mx-auto">
                          <Star className="w-3.5 h-3.5 fill-chart-4 text-chart-4" />
                          <span className="text-xs font-bold">{product.rating}</span>
                          <span className="text-[10px] text-muted-foreground">({product.reviewCount})</span>
                        </div>
                      </td>
                      <td className="p-5 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full hover:bg-secondary/50">
                              <MoreHorizontal className="w-5 h-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="glass-card border-border/50 min-w-[120px]">
                            <DropdownMenuItem className="cursor-pointer font-medium focus:bg-primary/10">
                              <Pencil className="w-4 h-4 mr-2 text-primary" />
                              Edit Item
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDelete(product.id)} 
                              className="text-destructive cursor-pointer font-medium focus:bg-destructive/10"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete Item
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredProducts.length === 0 && (
              <div className="p-24 text-center">
                <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Package className="w-10 h-10 text-muted-foreground/50" />
                </div>
                <h3 className="text-xl font-bold mb-2">No products match your search</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">Try clearing your filters or searching for a different item name.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default function AdminProductsPage() {
  return (
    <Suspense fallback={null}>
      <AdminProductsContent />
    </Suspense>
  )
}