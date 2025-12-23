"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative py-12 md:py-20 overflow-hidden">
      {/* Container restricted to max-6xl to match your other pages */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">New Collection 2025</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
              Discover Your <br />
              <span className="gradient-text">Perfect Style</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Explore our curated collection of premium products. From futuristic electronics to high-end fashion, 
              find everything you need in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/products">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent text-primary-foreground glow-cyan w-full sm:w-auto h-14 px-8 text-lg font-bold"
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border/50 hover:bg-secondary/50 w-full sm:w-auto bg-transparent h-14 px-8 text-lg"
                >
                  Browse Categories
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border/30">
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">50K+</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Products</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">100K+</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Customers</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">4.9</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Rating</p>
              </div>
            </div>
          </div>

          {/* Right Side: Hero Image Container */}
          <div className="relative order-1 lg:order-2">
            {/* The outer decorative frame */}
            <div className="relative aspect-square max-w-lg mx-auto group">
              
              {/* Animated glow background */}
              <div className="absolute inset-2 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              
              {/* The Glass Card Wrapper */}
              <div className="absolute inset-0 glass-card rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden">
                {/* Main image using 'fill' to ensure it stays 'fixed' correctly inside the frame */}
                <Image
                  src="/e commerce.jpg"
                  alt="Premium Shopping Experience"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                />
                {/* Dark overlay for better text contrast of floating badges */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Floating badges with improved positioning */}
              <div className="absolute top-10 -left-6 glass-card px-5 py-3 rounded-2xl border border-white/20 shadow-xl animate-bounce duration-[3000ms]">
                <p className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-2 h-2 bg-chart-3 rounded-full animate-ping" />
                  Free Shipping
                </p>
              </div>
              
              <div className="absolute bottom-10 -right-6 glass-card px-5 py-3 rounded-2xl border border-white/20 shadow-xl animate-pulse">
                <p className="text-lg font-black gradient-text">30% OFF</p>
                <p className="text-[10px] text-white/70 uppercase tracking-tighter">Limited Offer</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}