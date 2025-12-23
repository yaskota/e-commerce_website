"use client"

import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCart } from "@/context/cart-context"
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from "lucide-react"
import { useState } from "react"

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart()
  const [promoCode, setPromoCode] = useState("")
  const [discount, setDiscount] = useState(0)

  const shipping = totalPrice > 100 ? 0 : 9.99
  const tax = totalPrice * 0.08
  const finalTotal = totalPrice - discount + shipping + tax

  const applyPromo = () => {
    if (promoCode.toLowerCase() === "save10") {
      setDiscount(totalPrice * 0.1)
    } else if (promoCode.toLowerCase() === "save20") {
      setDiscount(totalPrice * 0.2)
    } else {
      setDiscount(0)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* FIX: Changed 'container' to 'max-w-6xl' and increased horizontal padding */}
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-10 tracking-tight">Shopping Cart</h1>

          {items.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Cart Items List */}
              <div className="lg:col-span-2 space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="glass-card rounded-2xl p-5 md:p-6 border border-border/40 shadow-sm transition-all hover:border-border/80">
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <Link href={`/products/${item.id}`} className="shrink-0">
                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden relative border border-border/50">
                          <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                        </div>
                      </Link>

                      {/* Item Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.id}`}
                              className="font-bold text-lg hover:text-primary transition-colors line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItem(item.id)}
                              className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 shrink-0 rounded-full"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground capitalize mt-1">{item.category}</p>
                        </div>

                        <div className="flex items-center justify-between mt-6">
                          {/* Quantity Controls */}
                          <div className="flex items-center glass-card border-border/50 rounded-xl p-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-lg"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-lg"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>

                          {/* Individual Total */}
                          <p className="text-xl font-bold gradient-text">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-1">
                <div className="glass-card rounded-2xl p-6 sticky top-24 border border-border/40 shadow-md">
                  <h2 className="text-xl font-bold mb-6">Order Summary</h2>

                  {/* Promo Code Input */}
                  <div className="flex gap-2 mb-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="pl-10 bg-secondary/30 border-border/50 focus:bg-secondary/50"
                      />
                    </div>
                    <Button variant="outline" onClick={applyPromo} className="border-border/50 bg-transparent px-6">
                      Apply
                    </Button>
                  </div>
                  <p className="text-[10px] text-muted-foreground mb-6 uppercase tracking-wider font-semibold">
                    Try "SAVE10" or "SAVE20"
                  </p>

                  {/* Price Breakdown */}
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                      <span className="font-medium">${totalPrice.toFixed(2)}</span>
                    </div>
                    
                    {discount > 0 && (
                      <div className="flex justify-between text-chart-3 font-medium">
                        <span>Discount</span>
                        <span>-${discount.toFixed(2)}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="font-medium">
                        {shipping === 0 ? <span className="text-chart-3">Free</span> : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Estimated Tax (8%)</span>
                      <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>

                    <div className="border-t border-border/30 pt-4 mt-2">
                      <div className="flex justify-between text-2xl font-bold">
                        <span>Total</span>
                        <span className="gradient-text">${finalTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Free Shipping Progress Indicator */}
                  {totalPrice < 100 && (
                    <div className="mt-8 p-4 bg-secondary/20 rounded-2xl border border-border/30">
                      <p className="text-xs font-medium mb-3">
                        Add <span className="text-primary">${(100 - totalPrice).toFixed(2)}</span> more for free shipping!
                      </p>
                      <div className="h-2 bg-secondary/50 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                          style={{ width: `${Math.min((totalPrice / 100) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="mt-8 space-y-4">
                    <Link href="/checkout" className="block">
                      <Button className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground h-12 text-lg font-bold shadow-lg glow-cyan">
                        Proceed to Checkout
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                    <Link href="/products" className="block">
                      <Button variant="outline" className="w-full border-border/50 bg-transparent h-12">
                        Continue Shopping
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Empty Cart State */
            <div className="text-center py-24 flex flex-col items-center justify-center">
              <div className="glass-card p-12 rounded-[2rem] border border-border/40 shadow-xl max-w-lg w-full">
                <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShoppingBag className="w-10 h-10 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-bold mb-3">Your cart is empty</h2>
                <p className="text-muted-foreground mb-10 text-balance">
                  Looks like you haven't added any products yet. Explore our latest collections and find something you love!
                </p>
                <Link href="/products">
                  <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-10 h-12 rounded-xl text-lg font-bold glow-cyan">
                    Start Shopping
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}