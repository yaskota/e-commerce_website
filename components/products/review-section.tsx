"use client"

import { useState } from "react"
import { Star, ThumbsUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/context/auth-context"

interface Review {
  id: string
  userId: string
  userName: string
  rating: number
  comment: string
  date: string
  helpful: number
}

// Mock reviews data
const mockReviews: Review[] = [
  {
    id: "1",
    userId: "u1",
    userName: "Alex Johnson",
    rating: 5,
    comment:
      "Absolutely love this product! The quality exceeded my expectations. The build quality is fantastic and it works exactly as advertised. Highly recommend to anyone considering this purchase.",
    date: "2025-01-15",
    helpful: 24,
  },
  {
    id: "2",
    userId: "u2",
    userName: "Sarah Miller",
    rating: 4,
    comment:
      "Great product overall. Minor issues with packaging but the item itself is excellent. Customer service was very responsive when I had questions.",
    date: "2025-01-10",
    helpful: 12,
  },
  {
    id: "3",
    userId: "u3",
    userName: "Mike Chen",
    rating: 5,
    comment:
      "Best purchase I've made this year! Fast shipping, beautiful design, and works perfectly. Will definitely buy from NexaShop again.",
    date: "2025-01-05",
    helpful: 18,
  },
]

interface ReviewSectionProps {
  productId: string
}

export function ReviewSection({ productId }: ReviewSectionProps) {
  const { user } = useAuth()
  const [reviews, setReviews] = useState<Review[]>(mockReviews)
  const [newRating, setNewRating] = useState(5)
  const [newComment, setNewComment] = useState("")
  const [showForm, setShowForm] = useState(false)

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: (reviews.filter((r) => r.rating === rating).length / reviews.length) * 100,
  }))

  const handleSubmitReview = () => {
    if (!user || !newComment.trim()) return

    const review: Review = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split("T")[0],
      helpful: 0,
    }

    setReviews([review, ...reviews])
    setNewComment("")
    setNewRating(5)
    setShowForm(false)
  }

  return (
    <section id="reviews" className="scroll-mt-24">
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>

        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Average Rating */}
          <div className="text-center md:text-left">
            <div className="text-5xl font-bold gradient-text mb-2">{averageRating.toFixed(1)}</div>
            <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(averageRating) ? "fill-chart-4 text-chart-4" : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            <p className="text-muted-foreground">Based on {reviews.length} reviews</p>
          </div>

          {/* Rating Distribution */}
          <div className="md:col-span-2 space-y-2">
            {ratingDistribution.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center gap-3">
                <span className="text-sm w-8">{rating} star</span>
                <div className="flex-1 h-2 bg-secondary/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-8">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Write Review */}
        {user ? (
          <div className="mb-8">
            {!showForm ? (
              <Button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-primary to-accent text-primary-foreground"
              >
                Write a Review
              </Button>
            ) : (
              <div className="glass rounded-xl p-6 space-y-4">
                <h3 className="font-semibold">Write Your Review</h3>

                {/* Star Rating Input */}
                <div className="flex items-center gap-2">
                  <span className="text-sm">Your Rating:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} onClick={() => setNewRating(star)}>
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            star <= newRating ? "fill-chart-4 text-chart-4" : "text-muted-foreground hover:text-chart-4"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <Textarea
                  placeholder="Share your thoughts about this product..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="bg-secondary/50 border-border/50 min-h-[100px]"
                />

                <div className="flex gap-2">
                  <Button
                    onClick={handleSubmitReview}
                    className="bg-gradient-to-r from-primary to-accent text-primary-foreground"
                    disabled={!newComment.trim()}
                  >
                    Submit Review
                  </Button>
                  <Button variant="outline" onClick={() => setShowForm(false)} className="border-border/50">
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mb-8 glass rounded-xl p-4 text-center">
            <p className="text-muted-foreground">
              <a href="/login" className="text-primary hover:underline">
                Sign in
              </a>{" "}
              to write a review
            </p>
          </div>
        )}

        {/* Reviews List */}
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="glass rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-primary-foreground text-sm font-medium">{review.userName.charAt(0)}</span>
                    </div>
                    <span className="font-medium">{review.userName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? "fill-chart-4 text-chart-4" : "text-muted-foreground"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground mb-4">{review.comment}</p>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <ThumbsUp className="w-4 h-4 mr-2" />
                Helpful ({review.helpful})
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
