import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { CartProvider } from "@/context/cart-context"
import { AuthProvider } from "@/context/auth-context"

const inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "NexaShop - Premium E-Commerce",
  description: "Discover premium products across all categories with our unique shopping experience",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-sans antialiased min-h-screen bg-background`}>
        <AuthProvider>
          <CartProvider>
            {/* Background gradient orbs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]" />
              <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/20 blur-[120px]" />
              <div className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full bg-chart-3/10 blur-[100px]" />
            </div>
            <div className="relative z-10">{children}</div>
          </CartProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
