"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products, categories } from "@/lib/data";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParam
  );
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.reverse();
        break;
    }

    return result;
  }, [search, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* FIX: Changed 'container' to 'max-w-6xl' and added responsive padding */}
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10 md:py-16">
          {/* Page Header */}
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
              {selectedCategory
                ? categories.find((c) => c.id === selectedCategory)?.name ||
                  "Products"
                : "All Products"}
            </h1>
            <p className="text-muted-foreground text-lg">
              Showing{" "}
              <span className="text-foreground font-semibold">
                {filteredProducts.length}
              </span>{" "}
              premium products
            </p>
          </div>

          {/* Controls Bar */}
          <div className="glass-card rounded-3xl p-5 mb-10 border border-border/40 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-5">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="What are you looking for?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-11 bg-secondary/30 border-border/50 h-12 rounded-2xl focus:bg-secondary/50 transition-all"
                />
              </div>

              <div className="flex gap-3">
                {/* Sort Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="h-12 bg-secondary/30 border-border/50 rounded-2xl justify-between px-6 min-w-[200px] hover:bg-secondary/50"
                    >
                      <span className="text-sm font-medium">
                        {sortOptions.find((o) => o.value === sortBy)?.label}
                      </span>
                      <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="glass-card min-w-[200px] mt-2">
                    {sortOptions.map((option) => (
                      <DropdownMenuItem
                        key={option.value}
                        onClick={() => setSortBy(option.value)}
                        className="cursor-pointer font-medium py-2"
                      >
                        {option.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Filter Toggle (Mobile) */}
                <Button
                  variant="outline"
                  className="h-12 bg-secondary/30 border-border/50 rounded-2xl md:hidden flex-1"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            {/* Category Filter Chips */}
            <div
              className={`mt-6 pt-6 border-t border-border/20 ${
                showFilters ? "block" : "hidden md:block"
              }`}
            >
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                  className={`rounded-xl h-9 px-5 transition-all ${
                    selectedCategory === null
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20"
                      : "bg-secondary/30 border-border/50 hover:bg-secondary/60"
                  }`}
                >
                  All Items
                </Button>
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={
                      selectedCategory === category.id ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`rounded-xl h-9 px-5 transition-all ${
                      selectedCategory === category.id
                        ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20"
                        : "bg-secondary/30 border-border/50 hover:bg-secondary/60"
                    }`}
                  >
                    <span className="mr-2 opacity-80">{category.icon}</span>
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(search || selectedCategory) && (
            <div className="flex flex-wrap items-center gap-3 mb-10 animate-in fade-in slide-in-from-left-2">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Filtering by:
              </span>
              {search && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSearch("")}
                  className="bg-primary/10 hover:bg-primary/20 text-primary border-none h-8 rounded-full px-4 text-xs font-bold"
                >
                  "{search}"
                  <X className="w-3 h-3 ml-2" />
                </Button>
              )}
              {selectedCategory && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                  className="bg-accent/10 hover:bg-accent/20 text-accent border-none h-8 rounded-full px-4 text-xs font-bold"
                >
                  {categories.find((c) => c.id === selectedCategory)?.name}
                  <X className="w-3 h-3 ml-2" />
                </Button>
              )}
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 flex flex-col items-center justify-center">
              <div className="glass-card p-12 rounded-[2.5rem] border border-dashed border-border/60 max-w-lg">
                <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-muted-foreground/40" />
                </div>
                <h3 className="text-2xl font-bold mb-3">No matches found</h3>
                <p className="text-muted-foreground mb-10 text-balance">
                  We couldn't find any products matching your current search.
                  Try removing filters or searching for something else.
                </p>
                <Button
                  onClick={() => {
                    setSearch("");
                    setSelectedCategory(null);
                  }}
                  className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-10 h-12 rounded-xl font-bold shadow-lg glow-cyan"
                >
                  Reset All Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
