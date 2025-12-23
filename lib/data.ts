export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviewCount: number
  inStock: boolean
  featured?: boolean
  badge?: string
}

export interface Category {
  id: string
  name: string
  icon: string
  productCount: number
  image: string
}

export const categories: Category[] = [
  { id: "electronics", name: "Electronics", icon: "💻", productCount: 1250, image: "/modern-electronics-gadgets.png" },
  { id: "fashion", name: "Fashion", icon: "👔", productCount: 3420, image: "/modern-fashion-clothing.png" },
  { id: "home", name: "Home & Living", icon: "🏠", productCount: 890, image: "/home-decor-modern-minimalist.jpg" },
  { id: "sports", name: "Sports", icon: "⚽", productCount: 650, image: "/modern-sports-equipment.png" },
  { id: "beauty", name: "Beauty", icon: "✨", productCount: 1100, image: "/beauty-cosmetics-luxury.jpg" },
  { id: "books", name: "Books", icon: "📚", productCount: 2300, image: "/books-library-aesthetic.jpg" },
]

export const products: Product[] = [
  // Electronics
  {
    id: "1",
    name: "Pro Wireless Headphones",
    description: "Premium noise-canceling headphones with 40hr battery life",
    price: 299,
    originalPrice: 399,
    image: "/premium-wireless-headphones-black-sleek.jpg",
    category: "electronics",
    rating: 4.8,
    reviewCount: 2341,
    inStock: true,
    featured: true,
    badge: "Best Seller",
  },
  {
    id: "2",
    name: "Smart Watch Ultra",
    description: "Advanced fitness tracking with AMOLED display",
    price: 449,
    image: "/smart-watch-ultra-modern-black.jpg",
    category: "electronics",
    rating: 4.7,
    reviewCount: 1823,
    inStock: true,
    featured: true,
  },
  {
    id: "3",
    name: "Mechanical Keyboard RGB",
    description: "Cherry MX switches with per-key RGB lighting",
    price: 159,
    originalPrice: 199,
    image: "/mechanical-keyboard-rgb-gaming.jpg",
    category: "electronics",
    rating: 4.6,
    reviewCount: 892,
    inStock: true,
    badge: "Sale",
  },
  {
    id: "4",
    name: "4K Webcam Pro",
    description: "Ultra HD streaming camera with auto-focus",
    price: 179,
    image: "/4k-webcam-professional-streaming.jpg",
    category: "electronics",
    rating: 4.5,
    reviewCount: 567,
    inStock: true,
  },
  {
    id: "5",
    name: "Wireless Earbuds Elite",
    description: "True wireless with active noise cancellation",
    price: 199,
    originalPrice: 249,
    image: "/wireless-earbuds-elite-premium.jpg",
    category: "electronics",
    rating: 4.9,
    reviewCount: 3421,
    inStock: true,
    featured: true,
    badge: "Top Rated",
  },

  // Fashion
  {
    id: "6",
    name: "Premium Leather Jacket",
    description: "Genuine leather with modern slim fit design",
    price: 389,
    image: "/premium-leather-jacket-black-modern.jpg",
    category: "fashion",
    rating: 4.7,
    reviewCount: 456,
    inStock: true,
    featured: true,
  },
  {
    id: "7",
    name: "Designer Sunglasses",
    description: "UV400 protection with titanium frame",
    price: 245,
    originalPrice: 320,
    image: "/designer-sunglasses-luxury-modern.jpg",
    category: "fashion",
    rating: 4.6,
    reviewCount: 789,
    inStock: true,
    badge: "New",
  },
  {
    id: "8",
    name: "Classic Sneakers",
    description: "Comfortable everyday wear with memory foam",
    price: 129,
    image: "/classic-white-sneakers-modern.jpg",
    category: "fashion",
    rating: 4.8,
    reviewCount: 2134,
    inStock: true,
  },

  // Home & Living
  {
    id: "9",
    name: "Smart LED Lamp",
    description: "Voice-controlled ambient lighting",
    price: 89,
    originalPrice: 119,
    image: "/smart-led-lamp-modern-minimalist.jpg",
    category: "home",
    rating: 4.5,
    reviewCount: 678,
    inStock: true,
    badge: "Sale",
  },
  {
    id: "10",
    name: "Ergonomic Office Chair",
    description: "Premium mesh with lumbar support",
    price: 549,
    image: "/ergonomic-office-chair-modern-black.jpg",
    category: "home",
    rating: 4.9,
    reviewCount: 1234,
    inStock: true,
    featured: true,
  },
  {
    id: "11",
    name: "Minimalist Desk",
    description: "Solid wood with cable management",
    price: 399,
    image: "/minimalist-wood-desk-modern.jpg",
    category: "home",
    rating: 4.7,
    reviewCount: 345,
    inStock: true,
  },

  // Sports
  {
    id: "12",
    name: "Yoga Mat Premium",
    description: "Non-slip eco-friendly material",
    price: 79,
    image: "/premium-yoga-mat-purple.jpg",
    category: "sports",
    rating: 4.8,
    reviewCount: 1567,
    inStock: true,
  },
  {
    id: "13",
    name: "Fitness Tracker Band",
    description: "Heart rate and sleep monitoring",
    price: 99,
    originalPrice: 149,
    image: "/fitness-tracker-band-modern.jpg",
    category: "sports",
    rating: 4.6,
    reviewCount: 2345,
    inStock: true,
    badge: "Popular",
  },

  // Beauty
  {
    id: "14",
    name: "Luxury Skincare Set",
    description: "Complete routine with vitamin C serum",
    price: 189,
    image: "/luxury skincare.jpg",
    category: "beauty",
    rating: 4.9,
    reviewCount: 876,
    inStock: true,
    featured: true,
  },
  {
    id: "15",
    name: "Professional Hair Dryer",
    description: "Ionic technology for smooth finish",
    price: 159,
    originalPrice: 199,
    image: "/hair dryer.webp",
    category: "beauty",
    rating: 4.7,
    reviewCount: 543,
    inStock: true,
  },

  // Books
  {
    id: "16",
    name: "Design Thinking Collection",
    description: "Bestselling books on creative design",
    price: 89,
    image: "/book.jpg",
    category: "books",
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
  },
]

export const featuredProducts = products.filter((p) => p.featured)
