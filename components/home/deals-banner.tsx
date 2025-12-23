import Link from "next/link"
import { Timer, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DealsBanner() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden gradient-border">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-[80px]" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary mb-4">
                <Timer className="w-4 h-4" />
                <span className="text-sm font-medium">Limited Time Offer</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                <span className="text-balance">Flash Sale Up To</span> <span className="gradient-text">50% Off</span>
              </h2>
              <p className="text-muted-foreground max-w-md">
                Don't miss out on our biggest sale of the season. Premium products at unbeatable prices.
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="flex items-center gap-4">
              <div className="glass-card px-4 py-3 rounded-xl text-center min-w-[70px]">
                <p className="text-2xl font-bold gradient-text">02</p>
                <p className="text-xs text-muted-foreground">Days</p>
              </div>
              <div className="glass-card px-4 py-3 rounded-xl text-center min-w-[70px]">
                <p className="text-2xl font-bold gradient-text">14</p>
                <p className="text-xs text-muted-foreground">Hours</p>
              </div>
              <div className="glass-card px-4 py-3 rounded-xl text-center min-w-[70px]">
                <p className="text-2xl font-bold gradient-text">35</p>
                <p className="text-xs text-muted-foreground">Mins</p>
              </div>
            </div>

            <Link href="/deals">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
                Shop Deals
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
