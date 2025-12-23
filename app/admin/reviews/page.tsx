"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/context/auth-context"
import { Search, Star, Check, X, MessageSquare } from "lucide-react"

interface Review {
  id: string
  productId: string
  productName: string
  customer: string
  rating: number
  comment: string
  date: string
  status: "Pending" | "Approved" | "Rejected"
}

const mockReviews: Review[] = [
  {
    id: "1",
    productId: "1",
    productName: "Pro Wireless Headphones",
    customer: "John Doe",
    rating: 5,
    comment: "Absolutely love these headphones! Amazing sound quality and battery life.",
    date: "2025-01-20",
    status: "Approved",
  },
  {
    id: "2",
    productId: "2",
    productName: "Smart Watch Ultra",
    customer: "Sarah Smith",
    rating: 4,
    comment: "Great watch, but wish it had more watch face options.",
    date: "2025-01-19",
    status: "Pending",
  },
  {
    id: "3",
    productId: "3",
    productName: "Mechanical Keyboard RGB",
    customer: "Mike Johnson",
    rating: 5,
    comment: "Best keyboard I've ever owned. The tactile feedback is incredible!",
    date: "2025-01-18",
    status: "Approved",
  },
  {
    id: "4",
    productId: "1",
    productName: "Pro Wireless Headphones",
    customer: "Emily Brown",
    rating: 2,
    comment: "Not as good as advertised. Sound quality is mediocre.",
    date: "2025-01-17",
    status: "Pending",
  },
]

function AdminReviewsContent() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [reviews, setReviews] = useState<Review[]>(mockReviews)
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState<Review["status"] | null>(null)

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const filteredReviews = reviews.filter((r) => {
    const matchesSearch =
      r.productName.toLowerCase().includes(search.toLowerCase()) ||
      r.customer.toLowerCase().includes(search.toLowerCase()) ||
      r.comment.toLowerCase().includes(search.toLowerCase())
    const matchesStatus = !statusFilter || r.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const updateStatus = (reviewId: string, newStatus: Review["status"]) => {
    setReviews(reviews.map((r) => (r.id === reviewId ? { ...r, status: newStatus } : r)))
  }

  if (isLoading || !user || user.role !== "admin") {
    return null
  }

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar />

      {/* FIX: Increased padding (p-8 lg:p-12) to create a buffer from screen edges */}
      <main className="flex-1 p-8 lg:p-12 ml-0 lg:ml-64 transition-all">
        {/* FIX: Changed max-width to 6xl for a more focused review list */}
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Customer Reviews</h1>
            <p className="text-muted-foreground text-lg">
              Manage and moderate product feedback ({filteredReviews.length} found)
            </p>
          </div>

          {/* Filters Bar */}
          <div className="glass-card rounded-2xl p-5 mb-8 border border-border/40 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by customer, product, or comment..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-secondary/30 border-border/50 focus:bg-secondary/50 h-11"
                />
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {(["All", "Pending", "Approved", "Rejected"] as const).map((status) => {
                  const isActive = (status === "All" && statusFilter === null) || statusFilter === status;
                  return (
                    <Button
                      key={status}
                      variant={isActive ? "default" : "outline"}
                      size="sm"
                      onClick={() => setStatusFilter(status === "All" ? null : (status as Review["status"]))}
                      className={`px-6 h-10 rounded-xl transition-all ${
                        isActive 
                          ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-primary/20" 
                          : "border-border/50 bg-transparent hover:bg-secondary/50"
                      }`}
                    >
                      {status}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-6">
            {filteredReviews.map((review) => (
              <div key={review.id} className="glass-card rounded-2xl p-6 border border-border/40 shadow-sm hover:border-primary/30 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md">
                        <span className="text-primary-foreground font-bold text-lg">{review.customer.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-bold text-lg">{review.customer}</p>
                        <p className="text-sm text-muted-foreground">
                          Reviewed <span className="text-foreground font-medium">{review.productName}</span>
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex bg-secondary/40 px-2 py-1 rounded-lg">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? "fill-chart-4 text-chart-4" : "text-muted-foreground/30"}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground font-medium">{review.date}</span>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed italic bg-secondary/10 p-4 rounded-xl border border-border/20">
                      "{review.comment}"
                    </p>
                  </div>

                  <div className="flex flex-row md:flex-col items-center gap-4 shrink-0">
                    <span
                      className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm ${
                        review.status === "Approved"
                          ? "bg-chart-3/20 text-chart-3"
                          : review.status === "Rejected"
                            ? "bg-destructive/20 text-destructive"
                            : "bg-chart-4/20 text-chart-4"
                      }`}
                    >
                      {review.status}
                    </span>
                    
                    {review.status === "Pending" && (
                      <div className="flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => updateStatus(review.id, "Approved")}
                          className="h-10 w-10 rounded-xl bg-chart-3/10 text-chart-3 hover:bg-chart-3 hover:text-white transition-all shadow-sm"
                          title="Approve Review"
                        >
                          <Check className="w-5 h-5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => updateStatus(review.id, "Rejected")}
                          className="h-10 w-10 rounded-xl bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-all shadow-sm"
                          title="Reject Review"
                        >
                          <X className="w-5 h-5" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {filteredReviews.length === 0 && (
              <div className="glass-card rounded-[2.5rem] p-20 text-center border border-dashed border-border/60">
                <div className="w-20 h-20 bg-secondary/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="w-10 h-10 text-muted-foreground/50" />
                </div>
                <h3 className="text-xl font-bold mb-2">No matching reviews</h3>
                <p className="text-muted-foreground max-w-xs mx-auto">
                  We couldn't find any reviews matching your current search or filter criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default function AdminReviewsPage() {
  return (
    <Suspense fallback={null}>
      <AdminReviewsContent />
    </Suspense>
  )
}